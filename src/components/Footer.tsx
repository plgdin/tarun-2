import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer>
            <div className="footer-content">
                <a href="#" className="logo footer-brand">
                    <div className="logo-icon">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                            <polygon points="5 3 19 12 5 21 5 3"></polygon>
                        </svg>
                    </div>
                    CreatorCut
                </a>
                <div className="footer-links">
                    <a href="mailto:edit@yourbrand.com">hello@creatorcut.com</a>
                    <a href="#">Twitter</a>
                    <a href="#">Instagram</a>
                    <a href="#">YouTube</a>
                </div>
                <span className="footer-copy">&copy; 2026 CreatorCut. All rights reserved.</span>
            </div>
        </footer>
    );
};

export default Footer;
