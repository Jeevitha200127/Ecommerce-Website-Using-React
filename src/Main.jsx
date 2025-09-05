
import Header from './Header.jsx';
import Banner from './Banner.jsx';
import Footer from './Footer.jsx';
import './App.css';
import {useState } from 'react';
import {Men, Women} from './Object.js';
import Components1 from './Components1.jsx';
import Womencom from './Womencom.jsx';


const Main = () => {
const [men,setMen] = useState(Men);
const [women,setWomen] = useState(Women);

  return (
    <div>
     <Header/>
     <Banner/>
        <Components1 gents = {men}/>
        <Womencom ladies = {women}/>
        <Footer/>

    </div>
  )
}

export default Main;