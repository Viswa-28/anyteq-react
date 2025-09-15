import './App.css'
import Home from './pages/Home'
import { gsap } from "gsap";
    import React, { useEffect } from 'react';
    import AOS from 'aos';
    import { ScrollTrigger } from "gsap/ScrollTrigger";
    import 'aos/dist/aos.css';
    import { ScrollSmoother } from "gsap/ScrollSmoother";
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

function App() {
   useEffect(() => {
        AOS.init({
          // Optional configuration options
          duration: 2000, // Animation duration
          once: false,    // Only animate once
          disable: 'phone', // Disable on phone devices
        });
      }, []);

    
// ScrollSmoother requires ScrollTrigger

  return (
    <>
     <Home />
    </>
  )
}

export default App
