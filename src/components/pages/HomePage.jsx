import HeroSection from '../Hero'
import CTASection from '../CallToAction'
import ProfileSection from '../CompanyProfile'
import About from '../About-us'
import Testimonial from '../Testimonial'
import FAQ from '../Faq'
import IntroductoryVideo from '../IntroductoryVidoe'
import Coursepage from './Coursepage'
import CourseSection from '../courseSection'

  

function HomePage() {
	return (
		<>
			<HeroSection  id="home-page" />
			<ProfileSection />
			<About />
			<CourseSection/>
			<IntroductoryVideo/>
			<CTASection />
			<FAQ />
			<Testimonial /> 
		</>
	)
}

export default HomePage
