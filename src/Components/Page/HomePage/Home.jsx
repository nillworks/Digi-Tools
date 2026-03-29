import UsersCounts from './ActiveUsers/UsersCounts';
import HeroSection from './Hero/HeroSection';
import Nav from './NavigationMenu/Nav';

const Home = () => {
  return (
    <header>
      <Nav />
      <HeroSection />
      <UsersCounts />
    </header>
  );
};

export default Home;
