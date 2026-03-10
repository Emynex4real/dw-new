import Banner from "../Banner"; // Import the Banner component
import AboutpageSection from "./AboutpageSection"; // Import the AboutpageSection component
import WhySection from "./WhySection";
import CTASectionAbout from "../CallToActionAbout"; // Import the CTASection component
import BannerImg from '../../assets/images/aboutusbanner.jpg'

function Aboutpage() {
    return (
       <div id="aboutPageContainer">
        <Banner startText="About" text="Us" BannerImage={BannerImg}/>
        <AboutpageSection />
        <WhySection />
        <CTASectionAbout />
       </div>
    );
}

export default Aboutpage;