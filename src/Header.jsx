import './App.css';

const Header = () => {
  return (
    <div className='header'>

        <div className='left'> 
            <img src='sanjay_pic.png' alt='logo' height={70} width={70}/>    
        </div>

        <div className='center'>
            <ul>
                <li>Home</li>
                <li>Products</li>
                <li>About</li>
                <li>Contact</li>
                <li>More</li>
            </ul>
        </div>

        <div className='search'>
            <input type="text" placeholder='search....'/>
            <button>Search</button>
        </div>
        <div className='right'>
            <div className='Signin'>SignIn/SignUp</div>
            <div className='Cart'>
                <button>Cart</button>
            </div>
        </div>
    </div>
  )
}

export default Header