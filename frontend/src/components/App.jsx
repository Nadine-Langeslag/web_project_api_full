import { useState, useEffect } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";

import Header from "./Header/Header";
import Main from "./Main/Main";
import Footer from "./Footer/Footer";
import api from "../utils/api";
import { loginUser, registerUser, getCurrentUser } from "../utils/auth";
import CurrentUserContext from "../contexts/CurrentUserContext";
import Login from "./Login/Login";
import Register from "./Register/Register";
import InfoTooltip from "./InfoTooltip/InfoTooltip";
import { ProtectedRoute, PublicRoute } from "./ProtectedRoute/ProtectedRoute";

function App() {
  const [currentUser, setCurrentUser] = useState({}); //Set User & Update User --> useState
  const [cards, setCards] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [tooltip, setTooltip] = useState({
    isOpen: false,
    isSuccess: false,
    message: "",
  });

  const isAuthenticated = Boolean(currentUser.email);

  const navigate = useNavigate();
  // Combina datos de auth (email) con el perfil de Around (name, about, avatar)
  const loadUserWithProfile = async (authUser) => {
    const profile = await api.getUserInfo();
    return { ...profile, email: authUser.email };
  };

  //---Log in
  const handleLogin = async (email, password) => {
    try {
      const { token, user } = await loginUser(email, password);
      localStorage.setItem("token", token);
      setCurrentUser(user);
      navigate("/");
    } catch (error) {
      console.error(error);
      setTooltip({
        isOpen: true,
        isSuccess: false,
        message:
          error.message || "Uy, algo salió mal. Por favor, inténtalo de nuevo.",
      });
    }
  };

  //---Register
  const handleRegistration = async (email, password) => {
    try {
      await registerUser(email, password);
      setTooltip({
        isOpen: true,
        isSuccess: true,
        message: "¡Correcto! Ya estás registrado.",
      });
    } catch (error) {
      console.error(error);
      setTooltip({
        isOpen: true,
        isSuccess: false,
        message:
          error.message || "Uy, algo salió mal. Por favor, inténtalo de nuevo.",
      });
    }
  };
  // ---Close the tooltip
  const handleTooltipClose = () => {
    const wasSuccessful = tooltip.isSuccess;

    setTooltip({
      isOpen: false,
      isSuccess: false,
      message: "",
    });

    if (wasSuccessful) {
      navigate("/signin");
    }
  };

  // load user
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setIsLoading(false);
      return;
    }

    const checkToken = async () => {
      try {
        const user = await getCurrentUser(token);
        const userWithProfile = await loadUserWithProfile(user); //New
        setCurrentUser(userWithProfile); //New
      } catch (error) {
        console.error(error);
        localStorage.removeItem("token");
      } finally {
        setIsLoading(false);
      }
    };

    checkToken();
  }, []);

  //-------Cerrar secion(loogout)
  const handleLogout = () => {
    localStorage.removeItem("token");
    setCurrentUser({});
    navigate("/signin");
  };

  // Update/change user
  const handleUpdateUser = (data) => {
    return api
      .updateUserInfo(data.name, data.about)
      .then((newData) => {
        setCurrentUser((prev) => ({ ...prev, ...newData, email: prev.email }));
      })
      .catch((error) => {
        console.error(error);
        setTooltip({
          isOpen: true,
          isSuccess: false,
          message: "No se pudo guardar el perfil. Revisa los datos.",
        });
        return Promise.reject(error);
      });
  };

  const handleUpdateAvatar = (data) => {
    return api
      .updateProfilePicture(data)
      .then((newData) => {
        setCurrentUser((prev) => ({ ...prev, ...newData, email: prev.email }));
      })
      .catch((error) => {
        console.error(error);
        setTooltip({
          isOpen: true,
          isSuccess: false,
          message: "No se pudo actualizar la foto. Revisa el enlace.",
        });
        return Promise.reject(error);
      });
  };
  //--------------------

  // load cards from api

  useEffect(() => {
    if (!isAuthenticated) {
      //se agrego porque o si no se cargan las tarjetas tambien cuando uno no esta autenticado
      return;
    }

    const loadCards = async () => {
      try {
        const response = await api.getInitialCards();
        setCards(response);
      } catch (error) {
        console.log(error);
      }
    };

    loadCards();
  }, [isAuthenticated]);

  //Add a new card
  const handlePlaceSubmit = (card) => {
    return api
      .addCard(card.name, card.link)
      .then((newCard) => {
        setCards((state) => [newCard, ...state]);
      })
      .catch((error) => {
        console.error(error);
        setTooltip({
          isOpen: true,
          isSuccess: false,
          message: "No se pudo crear la tarjeta. Revisa el nombre y el enlace.",
        });
        return Promise.reject(error);
      });
  };
  /* async function handlePlaceSubmit(data) {
    await api
      .postNweCard(card)
      .then(() => {
        setCards((state) =>
          setCards([newCard, ...cards]);
        );
      })
      .catch((error) => console.error(error));
  } */

  //Likes & dislikes
  async function handleCardLike(card) {
    // La API guarda un array "likes" con ids. No envía un booleano isLiked.
    const isLiked = (card.likes || []).some(
      (id) => String(id) === String(currentUser._id),
    );
    // Envía una solicitud a la API y obtén los datos actualizados de la tarjeta
    await api
      .changeLikeCardStatus(card._id, isLiked)
      .then((newCard) => {
        setCards((state) =>
          state.map((currentCard) =>
            currentCard._id === card._id ? newCard : currentCard
          )
        );
      })
      .catch((error) => console.error(error));
  }
  //-------

  // ------------
  //Delete Card
  async function handleCardDelete(card) {
    await api
      .deleteCard(card._id)
      .then(() => {
        setCards((state) =>
          state.filter((currentCard) => currentCard._id !== card._id)
        );
      })
      .catch((error) => console.error(error));
  }
  //---------------------

  /*   const handleClosePopup = () => {
    setPopup(null);
  }; */

  return (
    <>
      <Header
        isAuthenticated={isAuthenticated}
        email={currentUser.email}
        onSignOut={handleLogout}
      />
      <Routes>
        <Route
          element={
            <ProtectedRoute
              isAuthenticated={isAuthenticated}
              isLoading={isLoading}
            />
          }
        >
          <Route
            path="/"
            element={
              <div className="page">
                <CurrentUserContext.Provider
                  value={{
                    currentUser,
                    handleUpdateUser,
                    handleUpdateAvatar,
                  }}
                >
                  <Main
                    cards={cards}
                    onCardLike={handleCardLike}
                    onCardDelete={handleCardDelete}
                    onAddPlaceSubmit={handlePlaceSubmit}
                  />
                  <Footer />
                </CurrentUserContext.Provider>
              </div>
            }
          />
        </Route>
        <Route
          element={
            <PublicRoute
              isAuthenticated={isAuthenticated}
              isLoading={isLoading}
            />
          }
        >
          <Route
            path="/signup"
            element={<Register onRegister={handleRegistration} />}
          />
          <Route path="/signin" element={<Login onLogin={handleLogin} />} />
        </Route>
      </Routes>
      <InfoTooltip
        isOpen={tooltip.isOpen}
        isSuccess={tooltip.isSuccess}
        message={tooltip.message}
        onClose={handleTooltipClose}
      />
    </>
  );
}

export default App;
