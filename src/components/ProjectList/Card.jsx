

const Card = ({ imgSrc }) => {
  return (
    <div className="item">
      <img className="img" src={imgSrc} alt='Картинка' />
    </div>
  )
}

export default Card
