import { useState, useContext } from "react";
import CurrentUserContext from "../../../../../contexts/CurrentUserContext";

const EditProfile = ({ handleClosePopup }) => {
  const userContext = useContext(CurrentUserContext); // Obtiene el objeto currentUser
  const { currentUser, handleUpdateUser } = userContext;
  const [name, setName] = useState(currentUser.name); // Agrega la variable de estado para name
  const [description, setDescription] = useState(currentUser.about); // Agrega la variable de estado para description

  const handleNameChange = (event) => {
    setName(event.target.value); // Actualiza name cuando cambie la entrada
  };

  const handleDescriptionChange = (event) => {
    setDescription(event.target.value); // Actualiza description cuando cambie la entrada
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await handleUpdateUser({
        name,
        about: description,
      });
      handleClosePopup();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form className="popup__form popup__form_profile" onSubmit={handleSubmit}>
      <h2 className="popup__title">Editar perfil</h2>
      <fieldset className="popup__content">
        <input
          type="text"
          className="popup__input popup__input_name"
          name="name"
          id="name"
          placeholder="Nombre"
          minLength="2"
          maxLength="30"
          value={name}
          onChange={handleNameChange}
          required
        />
        <span className="error error__name"></span>

        <input
          type="text"
          className="popup__input popup__input_about"
          name="about"
          id="about"
          placeholder="Acerca de mí"
          minLength="2"
          maxLength="30"
          value={description}
          onChange={handleDescriptionChange}
          required
        />
        <span className="error error__about"></span>
        <button type="submit" className="popup__save-button">
          Guardar
        </button>
      </fieldset>
    </form>
  );
};

export default EditProfile;
