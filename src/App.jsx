import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import Experience from './pages/Experience';
import Courses from './pages/Courses';
import Projects from './pages/Projects';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import Books from './pages/Books';
import Blog from './pages/Blog';
import Philosophies from './pages/Philosophies';
import Contact from './pages/Contact';
import LawFirmAutomation from './pages/products/LawFirmAutomation';
import LearnToCode from './pages/products/LearnToCode';
import GetHired from './pages/products/GetHired';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-dark-bg-secondary">
        <Navigation />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/law-firm-automation" element={<LawFirmAutomation />} />
            <Route path="/courses/learn-to-code" element={<LearnToCode />} />
            <Route path="/courses/get-hired" element={<GetHired />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/services" element={<Services />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/books" element={<Books />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/philosophies" element={<Philosophies />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
