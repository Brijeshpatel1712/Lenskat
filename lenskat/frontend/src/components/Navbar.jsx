import React, { useState } from 'react';
import SignInModal from './SignInModal';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = ({ topBarStyle = {} }) => {
    const [isSignInOpen, setIsSignInOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const openSignIn = () => setIsSignInOpen(true);
    const closeSignIn = () => setIsSignInOpen(false);

    const isHome = location.pathname === '/';

    return (
        <div className="navbar-container">
            <div className="top-bar" style={topBarStyle}>
                <div className="left-links">
                    <span>Corporate</span> | <span>StoreLocator</span> | <span>Singapore</span> | <span>UAE</span> | <span>John Jacobs</span> | <span>Aqualens</span> | <span>Cobrowsing</span> | <span>Engineering Blog</span> | <span>Partner With Us</span>
                </div>
                <div className="right-links">
                    <span>Contact Us</span>
                </div>
            </div>
            <div className="main-nav">
                <div className="logo-section">
                    {!isHome && (
                        <span
                            className="back-arrow"
                            onClick={() => navigate(-1)}
                            style={{
                                cursor: 'pointer',
                                fontSize: '28px',
                                marginRight: '15px',
                                color: '#000042',
                                transition: 'color 0.2s'
                            }}
                            onMouseOver={(e) => e.target.style.color = '#329c92'}
                            onMouseOut={(e) => e.target.style.color = '#000042'}
                        >
                            &larr;
                        </span>
                    )}
                    <Link to="/">
                        <img src="https://static.lenskart.com/media/desktop/img/site-images/main_logo.svg" alt="Lenskart" className="logo" />
                    </Link>
                    <span className="phone">99998 99998</span>
                </div>
                <div className="search-bar">
                    <input type="text" placeholder="What are you looking for?" />
                </div>
                <div className="user-actions">
                    <span>Track Order</span>
                    <span onClick={openSignIn} style={{ cursor: 'pointer' }}>Sign In & Sign Up</span>
                    <span className="icon-link">♡ Wishlist</span>
                    <span className="icon-link">🛒 Cart</span>
                </div>
            </div>
            <SignInModal isOpen={isSignInOpen} onClose={closeSignIn} />
        </div>
    );
};

export default Navbar;
