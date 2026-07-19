import React from 'react'
import { Outlet } from 'react-router-dom'
import Footer from '../Footer/Footer'
import { AppNav } from '../Navbar/AppNav'

export default function Layout() {
  return<>
  <AppNav/>

  <div className='bg-slate-600 min-h-screen'><Outlet/></div>  
  <Footer/>
  </>
}

    
