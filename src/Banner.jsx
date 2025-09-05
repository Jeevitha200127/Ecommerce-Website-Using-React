
import React from 'react';
import './App.css'; // Make sure this is imported!
import { useState } from 'react';
const Banner = () => {
  const [ban, setBan] = useState(false);

  setTimeout(() => {
    setBan(!ban);
  }, 3000);
  return (
    <div className='banner'>
    
      {ban ?  <img src='banner.png' alt='banner' /> : <img src='banner4.png' alt='banner2' />}
     
    </div>
  )
}

export default Banner;