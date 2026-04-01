import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import HistoryGrid from './components/HistoryGrid';
import Benefits from './components/Benefits';
import Training from './components/Training';
import VideoSection from './components/VideoSection';
import Highlights from './components/Highlights';
import Flooring from './components/Flooring';
import Booking from './components/Booking';
import News from './components/News';
import Franchise from './components/Franchise';
import Store from './components/Store';
import Location from './components/Location';
import VirtualTour from './components/VirtualTour';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  const [serverData, setServerData] = useState(null);

  useEffect(() => {
    // Basic API test to confirm backend connection
    fetch('/api/info')
      .then(res => res.json())
      .then(data => setServerData(data))
      .catch(err => console.log('Backend not connected yet.'));
  }, []);

  return (
    <div className="App">
      <Header />
      <main>
        <div id="home"><Hero /></div>
        <div id="about"><About /></div>
        <HistoryGrid />
        <Benefits />
        <VideoSection />
        <Highlights />
        <Flooring />
        <Testimonials />
        <div id="book"><Booking /></div>
        <div id="news"><News /></div>
        <div id="franchise"><Franchise /></div>
        <div id="shop"><Store /></div>
        <div id="virtual-tour"><VirtualTour /></div>
        <div id="location"><Location /></div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
