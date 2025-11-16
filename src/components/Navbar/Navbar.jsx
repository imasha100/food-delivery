import React, { useState } from 'react'
import './Navbar.css'
import tomato from '../../assets/tomato.png'
import search from '../../assets/search.png'
import basket from '../../assets/basket.png'

const Navbar = () => {

  const [menu,setMenu] = useState("home");
  return (
    <div className='navbar'>
        <img src={tomato} alt="" className="logo" />
        <ul className="navbar-menu">
            <li onClick={()=>setMenu("home")} className={menu==="home"?"active":""}>home</li>
            <li onClick={()=>setMenu("menu")} className={menu==="menu"?"active":""}>mobile-app</li>
            <li onClick={()=>setMenu("mobile-app")} className={menu==="mobile-app"?"active":""}>menu</li>
            <li onClick={()=>setMenu("contact-us")} className={menu==="contact-us"?"active":""}>contact us</li>
        </ul>

        <div className="navbar-right">
          <img src={search} alt="" />
          <div className="navbar-search-icon">
            <img src={basket} alt="" />
            <div className="dot">

            </div>
          </div>
          <button>sign in</button>
          

        </div>
      
    </div>
  )
}

export default Navbar
