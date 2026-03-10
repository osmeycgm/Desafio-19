import { useState } from 'react'
import './App.css'
import { Footer } from './Components/Footer/Footer'
import { Home } from './Components/Home/Home'
import { Navegacion } from './Components/Navegacion/Navegacion'
import {LoginPage} from './Components/Navegacion/Forms/LoginPage'
import { RegisterPage } from './Components/Navegacion/Forms/RegisterPage'
import { Header } from './Components/Home/Header/Header'
import Cart from './Components/Navegacion/Forms/Cart'
import { Pizza } from './Components/Pizza/Pizza'


function App() {
  return (
    <>
    <Navegacion/>
     {/*<Home/>*/}
    {/*<Header/>*/}
    {/* <LoginPage/> */}
    {/* <RegisterPage/> */}
    {/*<Cart />*/}
    <Pizza />
    <Footer />
    </>
  )
}

export default App
  