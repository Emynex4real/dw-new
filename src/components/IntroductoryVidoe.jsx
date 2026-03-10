import React, { useState } from "react";
import "./IntroductoryVideo.css"; // Import your CSS file for styling
// Aos Import
import { useEffect } from 'react';
import AOS from "aos"
import 'aos/dist/aos.css';

export default function IntroductoryVideo() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1000, // optional animation duration in ms
      once: true      // whether animation should happen only once
    });
  }, []);

  return (
    <div  className="video-page">
      <div className="video-header" data-aos="slide-left">
        <div className="title">
          <h2>
          Introductory <span>Video</span>
            <img src="./images/video left icon.png" alt="" />
          </h2>
          
        </div>
        <div className="plane"><img src="./images/onside arrow.png" alt="" /></div>
      </div>

      <div data-aos="slide-up" className="video-frame" onClick={() => setOpen(true)}>
        <div className="thumbnail">
            <img src="./images/main-img.png" alt="" />
        </div>
      </div>

      {open && (
        <div className="popup" onClick={() => setOpen(false)}>
          <div className="popup-inner" onClick={(e) => e.stopPropagation()}>
            <iframe
              src="https://www.youtube.com/embed/JxF-Fh_o06A?si=B5SM-kvCXQ374vmA"
              title="Intro Video"
              frameBorder="0"
              allow="autoplay; encrypted-media"
              allowFullScreen
            ></iframe>
            <button className="close-btn" onClick={() => setOpen(false)}>
              &times;
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
