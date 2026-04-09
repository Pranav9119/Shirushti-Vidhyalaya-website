import React, { Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { HelmetProvider } from 'react-helmet-async';

// Global Contexts
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { LanguageProvider } from './context/LanguageContext';
import ErrorBoundary from './components/common/ErrorBoundary';
import websiteData from './data/websiteData.json';

// Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import LoadingSpinner from './components/common/LoadingSpinner';
import ChatHub from './components/common/ChatHub';
import { ScrollProgress } from './components/common/ScrollProgress';
import { BackToTop } from './components/common/BackToTop';
import CustomCursor from './components/common/CustomCursor';
import FloatingApplyButton from './components/common/FloatingApplyButton';
import { PageTransition } from './components/layout/PageTransition';
import BottomNav from './components/layout/BottomNav';

// Lazy load pages for code splitting
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/SchoolAbout'));
const Academics = lazy(() => import('./pages/Academics'));
const Admissions = lazy(() => import('./pages/Admissions'));

const StudentLife = lazy(() => import('./pages/StudentLife'));
const Achievements = lazy(() => import('./pages/Results'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Contact = lazy(() => import('./pages/Contact'));
const Scholarship = lazy(() => import('./pages/Scholarship'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Route Config
const routes = [
  { path: '/', component: Home, name: 'Home' },
  { path: '/about', component: About, name: 'About' },
  { path: '/academics', component: Academics, name: 'Academics' },
  { path: '/admissions', component: Admissions, name: 'Admissions' },

  { path: '/student-life', component: StudentLife, name: 'Student Life' },
  { path: '/results', component: Achievements, name: 'Achievements' },
  { path: '/gallery', component: Gallery, name: 'Gallery' },
  { path: '/contact', component: Contact, name: 'Contact' },
  { path: '/scholarship', component: Scholarship, name: 'Scholarship' },
];

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}



function App() {
  const location = useLocation();

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <ToastProvider>
          <LanguageProvider>
            <HelmetProvider>
              <div className="flex flex-col min-h-screen bg-bg font-sans text-primary selection:bg-gold selection:text-primary transition-colors duration-300">
                <CustomCursor />
                <ScrollProgress />
                <ScrollToTop />
                <Navbar />
                
                <main className="flex-grow overflow-hidden pt-24 md:pt-36">
                  <AnimatePresence mode="wait">
                    <Suspense fallback={<LoadingSpinner />}>
                      <Routes location={location} key={location.pathname}>
                        {routes.map(({ path, component: Component }) => (
                          <Route 
                            key={path} 
                            path={path} 
                            element={
                              <PageTransition>
                                <Component />
                              </PageTransition>
                            } 
                          />
                        ))}
                        <Route 
                          path="*" 
                          element={
                            <PageTransition>
                              <NotFound />
                            </PageTransition>
                          } 
                        />
                      </Routes>
                    </Suspense>
                  </AnimatePresence>
                </main>
                
                <BackToTop />
                <div className="hidden xl:block">
                  {location.pathname !== '/' && <FloatingApplyButton />}
                </div>
                <ChatHub />
                <BottomNav />
                <Footer />
              </div>
            </HelmetProvider>
          </LanguageProvider>
        </ToastProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
