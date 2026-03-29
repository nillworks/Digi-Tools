import UsersCounts from './ActiveUsers/UsersCounts';
import HeroSection from './Hero/HeroSection';
import Nav from './NavigationMenu/Nav';
import ReadyWorkflow from './ReadyWorkflow/ReadyWorkflow';

const Home = () => {
  return (
    <header>
      <Nav />
      <HeroSection />
      <UsersCounts />
      <ReadyWorkflow />
    </header>
  );
};

export default Home;
