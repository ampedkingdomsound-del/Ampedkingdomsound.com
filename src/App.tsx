import { Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import MinistryOverview from './pages/MinistryOverview';
import CreativeServices from './pages/CreativeServices';
import Donate from './pages/Donate';
import Contact from './pages/Contact';

function App() {
  return (
    <div className="min-h-screen bg-background text-white">
      <Navigation />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ministry" element={<MinistryOverview />} />
          <Route path="/services" element={<CreativeServices />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
