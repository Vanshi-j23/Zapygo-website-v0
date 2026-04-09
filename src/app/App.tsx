// import Desktop1Enhanced from './components/Desktop1Enhanced';
// import { useEffect } from 'react';

// export default function App() {
//   useEffect(() => {
//     const updateZoom = () => {
//       const scale = window.innerWidth / 1440;
//       document.body.style.zoom = String(scale);
//     };
//     updateZoom();
//     window.addEventListener('resize', updateZoom);
//     return () => window.removeEventListener('resize', updateZoom);
//   }, []);

//   return (
//     <div style={{ 
//   width: '1440px',
//   minHeight: '5400px',  // increased
//   position: 'relative',
// }}>
//       <Desktop1Enhanced />
//     </div>
//   );
// }


import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Desktop1Enhanced from './components/Desktop1Enhanced';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import { useEffect } from 'react';

function HomePage() {
  useEffect(() => {
    const updateZoom = () => {
      const scale = window.innerWidth / 1440;
      document.body.style.zoom = String(scale);
    };
    updateZoom();
    window.addEventListener('resize', updateZoom);
    return () => window.removeEventListener('resize', updateZoom);
  }, []);

  return (
    <div style={{ 
      width: '1440px',
      minHeight: '5400px',
      position: 'relative',
    }}>
      <Desktop1Enhanced />
    </div>
  );
}

function AboutPage() {
  useEffect(() => {
    const updateZoom = () => {
      const scale = window.innerWidth / 1440;
      document.body.style.zoom = String(scale);
    };
    updateZoom();
    window.addEventListener('resize', updateZoom);
    return () => window.removeEventListener('resize', updateZoom);
  }, []);

  return (
    <div style={{ 
      width: '1440px',
      minHeight: '100vh',
      position: 'relative',
    }}>
      <AboutUs />
    </div>
  );
}
function ContactPage() {
  useEffect(() => {
    const updateZoom = () => {
      const scale = window.innerWidth / 1440;
      document.body.style.zoom = String(scale);
    };
    updateZoom();
    window.addEventListener('resize', updateZoom);
    return () => window.removeEventListener('resize', updateZoom);
  }, []);

  return (
    <div style={{ width: '1440px', minHeight: '100vh', position: 'relative' }}>
      <ContactUs />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />

      </Routes>
    </BrowserRouter>
  );
}