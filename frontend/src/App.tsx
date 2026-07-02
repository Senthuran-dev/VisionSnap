import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar }           from './components/Navbar';
import { Home }             from './pages/Home';
import { CatDogClassifier } from './pages/CatDogClassifier';
import { DigitRecognizer }  from './pages/DigitRecognizer';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className='pt-14 min-h-screen bg-slate-50'>
        <Routes>
          <Route path='/'       element={<Home />} />
          <Route path='/catdog' element={<CatDogClassifier />} />
          <Route path='/digit'  element={<DigitRecognizer />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
