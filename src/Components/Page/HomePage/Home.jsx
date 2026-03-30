import UsersCounts from './ActiveUsers/UsersCounts';
import HeroSection from './Hero/HeroSection';
import Nav from './NavigationMenu/Nav';
import ReadyWorkflow from './ReadyWorkflow/ReadyWorkflow';
import Footer from './Footer/Footer';
import PremiumDigitalTools from './PremiumDigitalTools/PremiumDigitalTools';
import GetStartedInSteps from './GetStartedInSteps/GetStartedInSteps';
import SimpleTransparentPricing from './SimpleTransparentPricing/SimpleTransparentPricing';

const Home = () => {
  return (
    <>
      <Nav />
      <HeroSection />
      <UsersCounts />
      <PremiumDigitalTools />
      <GetStartedInSteps />
      <SimpleTransparentPricing />
      <ReadyWorkflow />
      <Footer />
    </>
  );
};

export default Home;
