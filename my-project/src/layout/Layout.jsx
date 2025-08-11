import React from 'react'
import {Route, Routes} from 'react-router-dom'
import Home from '../pages/Home'
import ScrollToTop from './ScrollToTop'
import Footer from '../components/Footer/Footer'
import Services from '../pages/Services'
import Studio from '../pages/Studio'
import Projects from '../pages/Projects'
import ProjectSingle from '../pages/ProjectSingle'
import Journal from '../pages/Journal'
import JournalSingle from '../pages/JournalSingle'
import Contact from '../pages/Contact'

const Layout = () => {
  return (
    <div>
        <ScrollToTop/>     
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/services' element={<Services/>}/>
            <Route path='/studio' element={<Studio/>}/>
            <Route path='/projects' element ={<Projects/>}/>
            <Route path='/projects/:id' element ={<ProjectSingle/>}/>
            <Route path='/journal' element={<Journal/>}/>
            <Route path='/journal/:id' element={<JournalSingle/>}/>
            <Route path='/contact' element={<Contact/>}/>
        </Routes> 
        <Footer/>
    </div>
  )
}

export default Layout