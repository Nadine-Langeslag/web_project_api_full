const ImagePopup = (promps) => {
  const { name, link } = promps.card;
  return (
    <div className="popup popup_image">
      <div className="popup__element">
        <img className="elements__image" src={link} alt="" />
        <h2 className="image-popup__title">{name}</h2>
      </div>
    </div>
  );
};

export default ImagePopup;
