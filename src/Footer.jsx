import React from 'react'
import './App.css'

const Footer = () => {
  return (
    <footer className="footer-container">
      {/* Left Section */}
      <div className="footer-left">
        <h2>About us</h2>
        <h5>1st Cross, Verranapalya, Bangalore 560065</h5>
        <h5>www.supershop.com</h5>
        <h5>support@gmail.com</h5>
      </div>

      {/* Right Section */}
      <div className="footer-right">
        <h3>Subscribe to our newsletter</h3>
        <div className="right1">
          <input type="email" placeholder="Enter your email" />
          <button className="but">Subscribe</button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
