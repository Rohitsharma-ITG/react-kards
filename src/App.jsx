import { useState } from 'react'
import './App.css'
import Section_1 from './component/Section_1';
import Navbar from './component/Navbar';
import About from './About';
import ResumeUbdate from './component/ResumeUbdate';
import Portfolio from './component/Portfolio';
import MainRichtext from './component/MainRichtext';
// Import slick carousel styles

import Sliderr from './component/Slider';
import Footer from './Footer';
import Fixed from './component/Fixed';
import Counter from './component/Counter';


function App() {
 

  return (
    <>
       <Navbar />
      <Section_1 />
      <section className='section_2'>
         <About />
      </section>
      <ResumeUbdate />
      <Portfolio />
      <MainRichtext />
      <Sliderr />
      <Counter />
      <Footer />
      <Fixed />
    </>
  )
}

export default App













