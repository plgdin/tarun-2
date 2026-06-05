import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="navbar">
            <div className="nav-container">
                <a href="#" className="logo">
                    <div className="logo-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                            <polygon points="5 3 19 12 5 21 5 3"></polygon>
                        </svg>
                    </div>
                    CreatorCut
                </a>
                <nav className="nav-links">
                    <a href="#work">Work</a>
                    <a href="#services">Services</a>
                    <a href="#process">Process</a>
                    <a href="#about">About</a>
                </nav>
                <a href="#contact" className="btn-primary">Book Call</a>
            </div>
        </header>
    );
};

export default Header;
