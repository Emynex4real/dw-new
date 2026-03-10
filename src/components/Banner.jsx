// src/pages/Team.js
import React from 'react';
// import './banner.css'; // Import CSS
// import bannerImage from '../assets/images/student.png'; // Import the image
import spark from '../assets/images/white spark.png'; // Import the spark image

const Banner = ({startText, text, BannerImage}) => {
  return (
    <div className="banner ">
      <div className="overlay">
        <img src={BannerImage} alt={startText + " "+ text} className="banner-image" />
        <div className="banner-content">
          <h1 style={{ fontFamily: "'Inter', sans-serif" }}><span className='startText' style={{ fontFamily: "'Inter', sans-serif" }}>{startText}</span> {text}
            <img src={spark} alt="Spark" className="spark-banner" />
          </h1>
        </div>
      </div>
    </div>
  );
};

export default Banner;
