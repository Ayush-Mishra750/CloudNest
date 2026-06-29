import React from 'react'
import Navbar from '../../components/navbar'
import HeroPage from '../../components/hero'
import TermsOfService from '../../components/Footer'

const Home = () => {
  return (
    <div>
       {/* navbar */}
         <Navbar/>
         <HeroPage/>
       <TermsOfService/>
    </div>
  )
}

export default Home
