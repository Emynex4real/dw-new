import Banner from "../Banner"; // Import the Banner component
import CTASectionCourse from "../CallToActionCourse";
import "../course.css"; // Import the CSS file for styling
import BannerImg from '../../assets/images/couresbannerimg.jpg'
import CourseCardsForCourse from "../CourseForCoursePage";

function Coursepage() {
    return (
       <main className="bg-[#212121] min-h-screen flex flex-col">
          <Banner startText="Our" text="Courses" BannerImage={BannerImg}/>
          <CourseCardsForCourse/>
          <CTASectionCourse/>
       </main>
    );
}

export default Coursepage;