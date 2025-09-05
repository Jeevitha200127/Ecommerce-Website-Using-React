import React from 'react'
import './App.css'
const Womencom = (props) => {
    const {title,image1,image2,image3} = props.ladies
  return (
    <div>
        <h2>{title}</h2>
        <div className='image-grid-container womencom-images'>
        <img src={image1} />
        <img src={image2} />
        <img src={image3}  />
      </div>
        </div>
  )
}

export default Womencom