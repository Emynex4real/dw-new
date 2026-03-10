import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCards, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-cards';
import 'swiper/css/navigation';


import studentImg from '../assets/images/student.png'; // Replace with actual image
import flowerRight from '../assets/images/flower-right.png'; // Replace with actual image
import flowerLeft from '../assets/images/flower-left.png'; // Replace with actual image
import arrow from '../assets/images/arrow.png'; // Replace with actual image
import spark from '../assets/images/spark.png'; // Replace with actual image
import quoteRight from "../assets/images/Vector.svg"
import quoteLeft from "../assets/images/Vector2.svg"

// UseFetch import
import useFetch from './useFetch';





function Testimonial() {
  const { data: testimonials, isPending, isError } = useFetch(`https://api.digitalworldtech.academy/fetchtestimony.php`);

  if (isPending) return <p>Loading testimonials...</p>;
  if (isError || !testimonials) return <p>Failed to load testimonials.</p>;

  const testimonialLength = testimonials.length;
  const testimonialCenter = Math.floor(testimonialLength / 2);

  return (
    <section className="testimonial-section">
      <h2 className="testimonial-title">
        Testimonials from <span>Student 
          <img src={spark} alt="Spark" className="spark" />
        </span>
      </h2>

      <Swiper
        effect={'cards'}
        grabCursor={true}
        navigation
        initialSlide={testimonialCenter}
        centeredSlides={true}
        modules={[EffectCards, Navigation]}
        className="testimonial-slider"
      >
        {testimonials.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="testimonial-card-main">
              <img src={'https://admin.digitalworldtech.academy/uploads/testimonials/' + encodeURIComponent(item.image) } alt={item.name} className="student-img" />
              <div className="testimonial-info">
                <div className="student-meta">
                  <p><strong>Name:</strong> {item.name}</p>
                  <p><strong>Course of Study:</strong> {item.course}</p>
                </div>
                <p className="testimonial-message">
                  <img src={quoteLeft} alt="" />
                  {item.comment}
                  <img src={quoteRight} alt="" />
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="testimonial-decorations">
        <img src={flowerRight} alt="Flower Right" className="flower-right" />
        <img src={flowerLeft} alt="Flower Left" className="flower-left" />
        <img src={arrow} alt="Arrow" className="arrow" />
      </div>
    </section>
  );
}
export default Testimonial;