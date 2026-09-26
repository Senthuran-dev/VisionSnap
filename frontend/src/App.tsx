import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import Home from './pages/Home';
import { ImageClassifier } from './pages/ImageClassifier';
import { DigitRecognizer } from './pages/DigitRecognizer';
import { Cifar10 } from './pages/Cifar10';
import { About } from './pages/About';
import { pingServer } from './services/api';

function App() {
  // Ping the backend on load to wake up the Render free tier
  useEffect(() => {
    pingServer();
  }, []);

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/image' element={<ImageClassifier />} />
        <Route path='/digit' element={<DigitRecognizer />} />
        <Route path='/cifar' element={<Cifar10 />} />
        <Route path='/about' element={<About />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
