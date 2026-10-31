import React from 'react'
import PublicNavbar from '../components/PublicNavbar'
import Contact from '../components/Contact';
import CatogriesForMainPage from '../components/CatogriesForMainPage';
import MainPageBannerImg from '../components/MainPageBannerImg';


const MainPage = () => {
  return (
  <>
  <PublicNavbar />
 <MainPageBannerImg />
  <CatogriesForMainPage />
  <Contact/>
  </>
  )
}

export default MainPage
