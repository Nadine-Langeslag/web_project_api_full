import { useRef, useContext } from "react";
import CurrentUserContext from "../../../../../contexts/CurrentUserContext";

const EditAvatar = ({ handleClosePopup }) => {
  const userContext = useContext(CurrentUserContext);
  const { handleUpdateAvatar } = userContext;
  // Change Avatar/profili picture --> useRef
  const updateAvatar = useRef(null);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!updateAvatar.current) {
      return;
    }

    try {
      await handleUpdateAvatar(updateAvatar.current.value);
      handleClosePopup();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form
      className="popup__form popup__form_profile-picture"
      onSubmit={handleSubmit}
    >
      <h2 className="popup__title">Cambiar foto de perfil</h2>
      <fieldset className="popup__content">
        <input
          type="url"
          className="popup__input popup__input_url-profile-picture"
          name="avatar"
          id="link-profile-picture"
          placeholder="Enlace a la imagen"
          ref={updateAvatar}
          required
        />
        <span className="error error__url-profile-picture"></span>
        <button type="submit" className="popup__save-button">
          Guardar
        </button>
      </fieldset>
    </form>
  );
};

export default EditAvatar;
