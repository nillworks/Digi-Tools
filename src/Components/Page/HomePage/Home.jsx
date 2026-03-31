import UsersCounts from './ActiveUsers/UsersCounts';
import HeroSection from './Hero/HeroSection';
import Nav from './NavigationMenu/Nav';
import ReadyWorkflow from './ReadyWorkflow/ReadyWorkflow';
import Footer from './Footer/Footer';
import PremiumDigitalTools from './PremiumDigitalTools/PremiumDigitalTools';
import GetStartedInSteps from './GetStartedInSteps/GetStartedInSteps';
import SimpleTransparentPricing from './SimpleTransparentPricing/SimpleTransparentPricing';
import { useEffect, useState } from 'react';

const Home = () => {
  const [data, setData] = useState([]);

  // Data Fetch
  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch('/CardData.json');
      const json = await res.json();
      setData(json);
    };

    fetchData();
  }, []);

  // Store Card Click Data
  const [addToCard, setAddToCard] = useState([]);

  // Button Color Change
  const [activeCard, setActiveCard] = useState(null);
  const isAdded = id => activeCard === id;

  // Buy Now Button Click handle function
  const handleBuyNow = data => {
    setAddToCard(prev => [...prev, data]);
    setActiveCard(data.id);
  };

  console.log(addToCard);

  return (
    <>
      <Nav addToCardLengthCountData={addToCard} />
      <HeroSection />
      <UsersCounts />
      <PremiumDigitalTools
        cardData={data}
        onHandleClick={handleBuyNow}
        handleChangeButtonStyle={isAdded}
        activeCardStoreData={addToCard}
      />
      <GetStartedInSteps />
      <SimpleTransparentPricing />
      <ReadyWorkflow />
      <Footer />
    </>
  );
};

export default Home;
