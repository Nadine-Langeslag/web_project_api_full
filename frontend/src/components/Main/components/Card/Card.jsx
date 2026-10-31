const Card = (props) => {
  const { name, link, isLiked } = props.card;
  const { onImageClick } = props;
  const imageComponent = { name, link };
  const cardLikeButtonClassName = `elements__like-button ${isLiked ? "elements__like-button_active" : ""}`;

  const { onCardLike } = props;
  const handleLikeClick = (event) => {
    event.preventDefault();

    onCardLike(props.card);
  };
  const { onCardDelete } = props;
  const handleDeleteClick = () => {
    onCardDelete(props.card);
  };

  return (
    <div className="elements__card">
      <img
        className="elements__image"
        src={link}
        alt={name}
        onClick={() => onImageClick(imageComponent)}
      />
      <button
        className="elements__delete-button"
        aria-label="Delete card"
        type="button"
        onClick={handleDeleteClick}
      ></button>
      <div className="elements__info">
        <h2 className="elements__title">{name}</h2>
        <button
          className={cardLikeButtonClassName}
          aria-label="Like card"
          type="button"
          onClick={handleLikeClick}
        ></button>
      </div>
    </div>
  );
};

export default Card;
