import { useState } from "react";

const NewCard = ({ handleClosePopup, onAddPlaceSubmit }) => {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

  const handleTitleChange = (event) => {
    setTitle(event.target.value); // Actualiza title cuando cambie la entrada
  };
  const handleUrlChange = (event) => {
    setUrl(event.target.value); // Actualiza url cuando cambie la entrada
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await onAddPlaceSubmit({
        name: title,
        link: url,
      });
      handleClosePopup();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form className="popup__form popup__form_add-card" onSubmit={handleSubmit}>
      <h2 className="popup__title">Nuevo lugar</h2>
      <fieldset className="popup__content">
        <input
          type="text"
          className="popup__input popup__input_title"
          name="title"
          id="photo-title"
          placeholder="Titulo"
          minLength="2"
          maxLength="30"
          value={title}
          onChange={handleTitleChange}
          required
        />
        <span className="error error__title"></span>

        <input
          type="url"
          className="popup__input popup__input_url"
          name="url"
          id="link"
          placeholder="Enlace a la imagen"
          value={url}
          onChange={handleUrlChange}
          required
        />
        <span className="error error__url"></span>
        <button type="submit" className="popup__save-button">
          Crear
        </button>
      </fieldset>
    </form>
  );
};

export default NewCard;
