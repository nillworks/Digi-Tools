import UsersCounts from './ActiveUsers/UsersCounts';
import HeroSection from './Hero/HeroSection';
import Nav from './NavigationMenu/Nav';
import ReadyWorkflow from './ReadyWorkflow/ReadyWorkflow';
import Footer from './Footer/Footer';
import PremiumDigitalTools from './PremiumDigitalTools/PremiumDigitalTools';
import GetStartedInSteps from './GetStartedInSteps/GetStartedInSteps';

const Home = () => {
  return (
    <header>
      <Nav />
      <HeroSection />
      <UsersCounts />
      <PremiumDigitalTools />
      <GetStartedInSteps />
      <ReadyWorkflow />
      <Footer />
    </header>
  );
};

export default Home;
