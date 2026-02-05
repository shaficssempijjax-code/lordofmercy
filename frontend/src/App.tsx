import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './stores/authStore';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import SchoolInfo from './pages/SchoolInfo';
import HeroSection from './pages/HeroSection';
import AboutSection from './pages/AboutSection';
import Features from './pages/Features';
import Programs from './pages/Programs';
import Gallery from './pages/Gallery';
import Testimonials from './pages/Testimonials';
import Admissions from './pages/Admissions';
import Applications from './pages/Applications';
import Messages from './pages/Messages';
import Newsletter from './pages/Newsletter';
import Users from './pages/Users';
import Settings from './pages/Settings';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="school-info" element={<SchoolInfo />} />
        <Route path="hero" element={<HeroSection />} />
        <Route path="about" element={<AboutSection />} />
        <Route path="features" element={<Features />} />
        <Route path="programs" element={<Programs />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="testimonials" element={<Testimonials />} />
        <Route path="admissions" element={<Admissions />} />
        <Route path="applications" element={<Applications />} />
        <Route path="messages" element={<Messages />} />
        <Route path="newsletter" element={<Newsletter />} />
        <Route path="users" element={<Users />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}

export default App;
