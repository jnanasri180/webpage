import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  let company="xyz"
  let position="dev"


  return (
    <>
    <section style={{textAlign:'center'}}>

   
    <header style={{display:'flex',justifyContent:'space-evenly'}}>
      <img height={(30)} width={(100)} src="https://zerodha.com/static/images/logo.svg" alt="logo"/>
      <nav style={{display: 'flex',gap:"50px",alignItems:'end'}}>
      <a href="">signup</a>
    <a href="">About</a>
    <a href="">Products</a>
    <a href="">Pricing</a>
    <a href="">Support</a>
    </nav>
    
    </header>
     </section>
    <img src="https://zerodha.com/static/images/landing.svg" alt=""/>
    
    <h2>Invest in everything</h2>
    <p>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
    <button id="btn">Sign up for free</button>
        
    </>
  )
}

export default App
