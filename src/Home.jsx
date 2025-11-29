import React from 'react'
import Navbar from './Navbar'
import './Home.css'
import Hero from './Hero'
import Special from './Special'
import screenshot from './ss.png'
import What from './What'
import TopBar from './TopBar'

const Home = () => {
  return (
    <>
    <TopBar/>
      <Navbar/>
      <div className="screenshot-container">
        <img src={screenshot} alt="uploaded" className="screenshot-img" />
      </div>

      <Hero />
      <Special />
      <What/>
    </>
  )
}

export default Home
