import { Routes, Route } from 'react-router-dom';
import { Header, Footer, MobileBar, LeavePopup, Seo } from './components.jsx';
import { Home, ServicesIndex, ServicePage, About, Areas, Faq, Contact, NotFound } from './pages.jsx';

export default function App() {
  return (
    <>
      <Seo />
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<ServicesIndex />} />
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/service-areas" element={<Areas />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <MobileBar />
      <LeavePopup />
    </>
  );
}
