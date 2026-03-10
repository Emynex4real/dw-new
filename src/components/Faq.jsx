// src/FAQ.jsx
import { Accordion } from './Accordion';
import spark from '../assets/images/spark.png';
import arrow from '../assets/images/arrow.png';
import React, { useEffect } from 'react';

import AOS from 'aos'
import 'aos/dist/aos.css';

const faqItems = [
  {
    title: "What courses do you offer at Digital World Tech Academy?",
    content: "We offer a wide range of courses including Web Development, Data Science, UX Design, Cybersecurity, Mobile Development, and Cloud Computing."
  },
  {
    title: "Can I learn online or do I have to attend physically?",
    content: "You can choose to learn online from anywhere in the world or attend onsite classes at any of our three branches in Ikorodu — Agric, Benson, and Garage. The choice is yours!",
  },
  {
    title: "Do I need a tech background to enroll?",
    content: "Not at all! Most of our courses are beginner-friendly, and our instructors provide step-by-step guidance to help you build confidence and skill from the ground up."
  },
  {
    title: "How long do the courses take to complete?",
    content: "Most courses run between 4 to 12, Max 24 weeks, depending on the course and whether you choose a weekday or weekend schedule."
  },
  {
    title: " Do you offer job support after training?",
    content: "Yes, we provide career support, including CV polishing, portfolio reviews, mentorship, and guidance on internship or job placement opportunities."
  },
  {
    title: " How many students are in a class?",
    content: "We keep our class sizes small, typically 5 to 15 students per batch, to ensure everyone gets personal attention and mentorship."
  },
  {
    title: " How can I enroll and what are the requirements?",
    content: "You can enroll online via our website or walk into any of our Ikorodu branches. All you need is basic computer knowledge, commitment to learning, and access to a laptop for most courses."
  }
  // ... (other FAQ items)
];

function FAQ() {
    useEffect(() => {
    AOS.init({
      duration: 1000, // optional animation duration in ms
      once: true,     // whether animation should happen only once
    });
  }, []); // empty dependency array ensures this runs only once
  return (
    <section data-aos="fade-up" className="faq-section">
      <h2 className="faq-title">
        Frequently Asked <span>Questions
          <img src={spark} alt="Spark" className="spark" />
        </span>
      </h2>

      <div className="faq-container">
        <Accordion items={faqItems} />
      </div>

      <div className="faq-decorations">
        <img src={arrow} alt="Arrow" className="arrow" />
      </div>
    </section>
  );
}

export default FAQ;