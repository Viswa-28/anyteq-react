import React, { useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import mobile from "../assets/home/mobile.png"
// import cuberight from "../assets/home/cube-right.png"
// import cubeleft from "../assets/home/cube-left.png"
// import back from "../assets/home/banner-back.png"

gsap.registerPlugin(ScrollTrigger)

const Banner = () => {
 useEffect(() => {
  gsap.fromTo(
    ".mobile",
    { y: -10, x: 100, opacity: 1 },
    {
      y: 580,
      x: -750,
      opacity: 1,
      ease: "easeInOut",
      duration: 2, // smoother easing
      scrollTrigger: {
        trigger: ".banner-btn",
        start: "top 60%",
        end: "bottom 40%",
        scrub: 1.5, // smoother scrub
      },
    }
  )
}, [])


  return (
    <section className="banner container mt-5">
      <div className="row align-items-center">
        {/* Left Column: Text */}
        <div className="col-md-6 text-center text-md-start banner-content">
          <p className="para banner-para">Future belongs To You</p>
          <h1 className="heading">
            Technology belongs to <span className="back">everyone</span>
          </h1>
          <p className="para">
            Accelerate your business and jump into the new era with the help of a team of Anyteq.
          </p>
          <button className="btn primary banner-btn">Book a Call</button>
        </div>

        {/* Right Column: Image */}
        <div className="col-md-6 position-relative text-center">
          <img src={mobile} className="mobile img-fluid " alt="Mobile App" />
      
          {/* <img src={cuberight} className="cube-right cube position-absolute" alt="Cube Right" />
          <img src={cubeleft} className="cube-left cube position-absolute" alt="Cube Left" /> */}
        </div>
      </div>
    </section>
  )
}

export default Banner
