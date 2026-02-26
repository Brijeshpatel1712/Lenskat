import React from 'react';
import './SignInModal.css';
import bannerImg from '../assets/signin-model.png';

const SignInModal = ({ isOpen, onClose }) => {
    const [view, setView] = React.useState('signin'); // 'signin' or 'signup'

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className={`modal-content ${view === 'signup' ? 'signup-mode' : ''}`} onClick={(e) => e.stopPropagation()}>
                <button className="close-button" onClick={onClose}>×</button>

                <div className="modal-body">
                    {/* Banner only for Sign In */}
                    {view === 'signin' && (
                        <div className="banner-section">
                            <img src={bannerImg} alt="Sign In Banner" className="banner-image" />
                        </div>
                    )}

                    {/* Form Section */}
                    <div className="form-section">
                        <div className="form-container">
                            {view === 'signin' ? (
                                <>
                                    <h2>Sign In</h2>
                                    <div className="input-group">
                                        <input type="text" placeholder="Mobile / Email" className="input-field" />
                                    </div>
                                    <label className="checkbox-group">
                                        <input type="checkbox" defaultChecked />
                                        <span>Get updates on Whatsapp</span>
                                        <span className="whatsapp-icon">📱</span>
                                    </label>
                                    <button className="submit-button">Sign In</button>
                                    <div className="create-account">
                                        New member? <a href="#" onClick={(e) => { e.preventDefault(); setView('signup'); }}>Create an Account</a>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <h2>Create an Account</h2>
                                    <div className="input-group">
                                        <input type="text" placeholder="First Name*" className="input-field" style={{ marginBottom: '10px' }} />
                                        <input type="text" placeholder="Last Name" className="input-field" style={{ marginBottom: '10px' }} />
                                        <div className="mobile-group">
                                            <span className="prefix-box">+91</span>
                                            <input type="text" placeholder="Mobile*" className="input-field" style={{ flex: 1 }} />
                                        </div>
                                        <input type="email" placeholder="Email*" className="input-field" style={{ marginBottom: '10px' }} />
                                        <input type="password" placeholder="Password*" className="input-field" style={{ marginBottom: '10px' }} />
                                        <div className="referral-link" style={{ fontSize: '12px', color: '#000042', textDecoration: 'underline', marginBottom: '15px', cursor: 'pointer' }}>
                                            Got a Referral Code? (Optional)
                                        </div>
                                    </div>

                                    <label className="checkbox-group">
                                        <input type="checkbox" defaultChecked />
                                        <span>Get updates on Whatsapp</span>
                                        <span className="whatsapp-icon">📱</span>
                                    </label>

                                    <div className="privacy-policy" style={{ fontSize: '11px', color: '#666', marginBottom: '15px' }}>
                                        By creating this account, you agree to our <a href="#" style={{ textDecoration: 'underline' }}>Privacy Policy</a>
                                    </div>

                                    <button className="submit-button">Create an Account</button>
                                    <div className="create-account">
                                        Have an account? <a href="#" onClick={(e) => { e.preventDefault(); setView('signin'); }}>Sign In</a>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignInModal;
