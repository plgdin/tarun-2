import React from 'react';
import Header from './components/Header';
import Hero from './pages/Hero';
import Services from './pages/Services';
import Work from './pages/Work';
import WhyMe from './pages/WhyMe';
import Process from './pages/Process';
import SocialProof from './pages/SocialProof';
import Contact from './pages/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
    return (
        <>
            <Header />
            <main>
                <Hero />
                <Services />
                <Work />
                <WhyMe />
                <Process />
                <SocialProof />
                <Contact />
            </main>
            <Footer />
        </>
    );
};

export default App;
