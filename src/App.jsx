import { useEffect } from 'react';
import "aos/dist/aos.css"
import AOS from 'aos';
import Hero from './components/Hero';
import Header from './components/Header';
import Cards from './components/Cards';
import Footer from './components/Footer';

export const cardData = [
  {
    id: 1,
    title: "Main Home",
    img: "/card1.jpg",
    slide: "vertical"
  },
  {
    id: 2,
    title: "Floating Portfolio",
    img: "/card2.jpg",
    slide: "vertical"
  },
  {
    id: 3,
    title: "Portfolio Pintrest",
    img: "/card3.jpg",
    slide: "vertical"
  },
  {
    id: 4,
    title: "Animated Slider",
    img: "/card4.jpg",
    slide: "vertical"
  },
  {
    id: 5,
    title: "Portfolio Metro",
    img: "/card5.jpg",
    slide: "vertical"
  },
  {
    id: 6,
    title: "Portfolio Gallery",
    img: "/card6.jpg",
    slide: "vertical"
  },
  {
    id: 7,
    title: "Interactive Links",
    img: "/card7.jpg",
    slide: "horizontal"
  },
  {
    id: 8,
    title: "Split Slider Showcase",
    img: "/card8.jpg",
    slide: "vertical"
  },
  {
    id: 9,
    title: "Portfolio Carousel",
    img: "/card9.jpg",
    slide: "horizontal"
  },
];

function App() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div>
      <Header/>
      <Hero/>
      <div className="cards-grid">
      {cardData.map(card => (
        <Cards key={card.id} title={card.title} img={card.img} slide={card.slide}/>
      ))}
      <Footer/>
    </div>
    
    </div>
  );
}

export default App;