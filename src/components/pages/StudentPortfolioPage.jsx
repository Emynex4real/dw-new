import React from "react";
import CTASectionPortfolio from "../CallToActionPortfolio";
import studentImage from '../../assets/images/StudentPortFolio.png'
// import "./StudentPortfolio.css";
import Banner from "../Banner";
import StudentProjects from "./StudentPortfolio.jsx";



const StudentPortfolioPage = () => {
    return ( 
        <div id="student-portfolio-page">
            <Banner startText="Student" text="Portfolio" BannerImage={studentImage}/>
            <StudentProjects/>
            <CTASectionPortfolio/>
        </div>
     );
}
 
export default StudentPortfolioPage;