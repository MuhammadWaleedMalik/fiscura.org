import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './views/Home';
import About from './views/About';
import Login from './views/Login';
import Signup from './views/Signup';
import Privacy from './views/Privacy';
import Services from './views/Services';
import Blog from './views/Blog';
import Contact from './views/Contact';
import Portfolio from './views/Portfolio';
import BlogPost from './views/BlogPost';
import Cookies from './views/Cookies';
import Terms from './views/Terms';
import Taxconsultations from './views/services/Taxconsultations';
import Technologysolutions from './views/services/Technologysolutions';
import Securityservices from './views/services/Securityservices';
import CustomSoftwareDevelopment from './views/services/CustomSoftwareDevelopment';
import PricingBasic from './views/PricingBasic';
import PricingPro from './views/PricingPro';
import PricingEnterprise from './views/PricingEnterprice';
import DashboardC from './views/DashboardC';
import Pricing from './views/Pricing';


function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                <Routes>
                <Route path ='/admin/*' element={<DashboardC />} />
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:id" element={<BlogPost />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/cookies" element={<Cookies />} />
                <Route path="pricing" element={<Pricing />} />
                <Route path="pricing/basic" element={<PricingBasic/>} />
                <Route path="pricing/pro" element={<PricingPro />} />
                <Route path="pricing/enterprise" element={<PricingEnterprise />} />

                <Route
                  path="/services/tax-consultation"
                  element={
                  <ProtectedRoute>
                    <Taxconsultations />
                  </ProtectedRoute>
                  }
                />
                <Route
                  path="/services/technology-solutions"
                  element={
                  <ProtectedRoute>
                    <Technologysolutions />
                  </ProtectedRoute>
                  }
                />
                <Route
                  path="/services/security-services"
                  element={
                  <ProtectedRoute>
                    <Securityservices />
                  </ProtectedRoute>
                  }
                />
                <Route
                  path="/services/custom-software-development"
                  element={
                  <ProtectedRoute>
                    <CustomSoftwareDevelopment />
                  </ProtectedRoute>
                  }
                />
                </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;