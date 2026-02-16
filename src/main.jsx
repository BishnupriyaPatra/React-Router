import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { Route, RouterProvider, createBrowserRouter, createRoutesFromElements } from 'react-router-dom'
import Layout from './Layout.jsx'
import Home from './components/Home/Home.jsx'
import About from './components/About/About.jsx'
import Contact from './components/Contact/Contact.jsx'
import User from './components/User/User.jsx'
import Github, { githubInfoLoader } from './components/Github/Github.jsx'
import Services from './components/Services/Services.jsx'
import CaseStudy from './components/CaseStudy/CaseStudy.jsx'
import WebDev from './components/WebDev/WebDev.jsx'
import MobileApp from './components/MobileApp/MobileApp.jsx'
import Cloud from './components/Could/Cloud.jsx'
import Cyber from './components/Cyber/Cyber.jsx'
import DataA from './components/DataA/DataA.jsx'
import ITConsol from './components/ITConsol/ITConsol.jsx'





const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout />}>
      <Route path='' element={<Home />} />
      <Route path='about' element={<About />} />
      <Route path='contact' element={<Contact />} />
      <Route path='service' element={<Services/>} />
      <Route path='casestudy' element={<CaseStudy/>} />
      <Route path='user/:userid' element={<User />} />
      <Route 
      loader={githubInfoLoader}
      path='github' 
      element={<Github />}
       />
      <Route path='webdev' element={<WebDev/>} />
      <Route path='mobileapp' element={<MobileApp/>} />
      <Route path='cloud' element={<Cloud/>} />
      <Route path='cyber' element={<Cyber/>} />
      <Route path='dataa' element={<DataA/>} />
      <Route path='itconsol' element={<ITConsol/>} />
    </Route>
  )
)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode> 
    <RouterProvider router={router} />
  </React.StrictMode>,
)