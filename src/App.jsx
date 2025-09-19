import React from 'react'
import Navbar from './Components/Navbar'
import Main from './Components/Main'
import Category from './Components/Category'
import Type from './Components/Type'
import Item from './Components/Item'
import Contact from './Components/Contact'
import Section from './Components/Section'
import Footer from './Components/Footer'

function App() {
  return (
    <div className='w-[1120px] h-[5500px]'>
        <Navbar/>
        <Main/>
        <Category/>
        <Type/>
        <Item/>
        <Contact/>
        <Section/>
        <Footer/>
      </div>
  )
}

export default App