import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import Home from './pages/Home';
import { CatDogClassifier } from './pages/CatDogClassifier';
import { DigitRecognizer } from './pages/DigitRecognizer';
import { About } from './pages/About';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/catdog' element={<CatDogClassifier />} />
        <Route path='/digit' element={<DigitRecognizer />} />
        <Route path='/about' element={<About />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
