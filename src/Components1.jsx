import './App.css';
const Components1 = (props) => {
  const {title,image1,image2,image3} = props.gents
  return (
    <div>
      <h2>{title}</h2>
     <div className='image-grid-container'>
        <img src={image1} />
        <img src={image2} />
        <img src={image3}  />
      </div>
    </div>
  )
}

export default Components1