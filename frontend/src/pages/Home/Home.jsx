import React from 'react'
import Hero from '../../components/Home/Hero'
import About from '../../components/Home/About'
import Community from '../../components/Home/Community'
import JoinUs from '../../components/Home/JoinUs'

const Home = () => {
  return (
    <div>
        <Hero/>
        <About/>
        <Community/>
        <JoinUs/>
    </div>
  )
}

export default Home