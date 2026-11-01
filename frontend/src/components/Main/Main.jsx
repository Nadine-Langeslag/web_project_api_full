/* import profilePicture from "../../images/profile-picture.jpg"; */
import { useState, useEffect, useContext } from "react";
import Popup from "./components/Popup/Popup";
import NewCard from "./components/form/NewCard/NewCard";
import EditAvatar from "./components/form/EditAvatar/EditAvatar";
import EditProfile from "./components/form/EditProfile/EditProfile";
import Card from "./components/Card/Card";
import ImagePopup from "./components/ImagePopup/ImagePopup";
import api from "../../utils/api";
import CurrentUserContext from "../../contexts/CurrentUserContext";

const Main = ({ cards, onCardLike, onCardDelete, onAddPlaceSubmit }) => {
  // useContext para el usuario de la pagina
  const { currentUser } = useContext(CurrentUserContext);

  const [popup, setPopup] = useState(null);
  const [ismageOpen, setIsImageOpen] = useState(false);
  const newCardPopup = {
    title: "Nuevo lugar",
    children: (
      <NewCard
        handleClosePopup={handleClosePopup}
        onAddPlaceSubmit={onAddPlaceSubmit}
      />
    ),
  };
  const newEditAvatarPopup = {
    title: "Cambiar foto de perfil",
    children: <EditAvatar handleClosePopup={handleClosePopup} />,
  };
  const newEditProfilePopup = {
    title: "Editar perfil",
    children: <EditProfile handleClosePopup={handleClosePopup} />,
  };

  function onImageClick(card) {
    handleOpenPopup({
      children: <ImagePopup card={card} />,
    });
  }

  function handleOpenPopup(popup) {
    setPopup(popup);
  }

  function handleClosePopup() {
    setPopup(null);
  }

  return (
    <main className="content">
      <section className="profile">
        <div className="profile__info">
          <div className="profile__picture-container">
            <img
              src={currentUser.avatar}
              alt="Profile picture"
              className="profile__picture"
            />
            <button
              className="profile-picture__edit-button"
              onClick={() => handleOpenPopup(newEditAvatarPopup)}
            ></button>
          </div>
          <h1 className="profile__name">{currentUser.name}</h1>
          <button
            className="profile__edit-button"
            onClick={() => handleOpenPopup(newEditProfilePopup)}
          ></button>
          <p className="profile__occupation">{currentUser.about}</p>
          <button
            className="profile__add-button"
            onClick={() => handleOpenPopup(newCardPopup)}
          >
            {" "}
            +{" "}
          </button>
        </div>
      </section>
      {popup && (
        <Popup onClose={handleClosePopup} title={popup.title}>
          {popup.children}
        </Popup>
      )}
      <div className="elements">
        {cards.map((card) => (
          <Card
            key={card._id}
            card={{
              ...card,
              isLiked: (card.likes || []).some(
                (id) => String(id) === String(currentUser._id)
              ),
            }}
            onImageClick={onImageClick}
            onCardLike={onCardLike}
            onCardDelete={onCardDelete}
          />
        ))}
      </div>
    </main>
  );
};

export default Main;
