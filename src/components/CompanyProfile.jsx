import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

function ProfileSection() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // optional animation duration in ms
      once: true, // whether animation should happen only once
    });
  }, []);
  return (
    <div data-aos="flip-left" className="company-profile">
      <div className="profile">
        <h1>10+</h1>
        <p>Tech courses available</p>
      </div>

      <div className="profile">
        <h1>91%</h1>
        <p>Satisfaction Rate from student</p>
      </div>

      <div className="profile">
        <h1>5000+</h1>
        <p>Students taught online and offline</p>
      </div>

      <div className="profile">
        <h1>93%</h1>
        <p>Course Completion Rate</p>
      </div>
    </div>
  );
}

export default ProfileSection;
