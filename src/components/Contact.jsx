import './Contact.css';

const Contact = () => {
    return (
        <section id="contact" className="contact-section">
            <div className="container">
                <div className="contact-container">
                    <div className="contact-info fade-in">
                        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
                            Let's <span className="text-gradient">Connect</span>
                        </h2>
                        <p className="contact-desc">
                            I am always open to discussing new projects, creative ideas, or opportunities to be part of your visions. Feel free to reach out to me!
                        </p>

                        <div className="contact-methods">
                            <a href="mailto:akhilsanthosh6653@gmail.com" className="contact-method-card glass-panel">
                                <div className="method-icon">✉️</div>
                                <div className="method-details">
                                    <h3>Email</h3>
                                    <p>akhilsanthosh6653@gmail.com</p>
                                </div>
                            </a>

                            <a href="tel:7907890134" className="contact-method-card glass-panel">
                                <div className="method-icon">📱</div>
                                <div className="method-details">
                                    <h3>Phone</h3>
                                    <p>+91 7907890134</p>
                                </div>
                            </a>
                        </div>

                        <div className="social-links">
                            <a href="https://linkedin.com/in/akhil-s-659a23315" target="_blank" rel="noreferrer" className="social-link" aria-label="LinkedIn">
                                🔗 LinkedIn
                            </a>
                            <a href="https://github.com/Akhil6653" target="_blank" rel="noreferrer" className="social-link" aria-label="GitHub">
                                💻 GitHub
                            </a>
                            <a href="https://www.instagram.com/a.akhill_?igsh=bW1jOGJ6YXIwMWF4&utm_source=qr" target="_blank" rel="noreferrer" className="social-link" aria-label="Instagram">
                                📸 Instagram
                            </a>
                        </div>
                    </div>

                    <div className="contact-form-wrapper glass-panel fade-in" style={{ animationDelay: '0.2s' }}>
                        <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert("Thanks for your message! This is a demo form."); }}>
                            <div className="form-group">
                                <label htmlFor="name">Name</label>
                                <input type="text" id="name" placeholder="John Doe" required />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Email</label>
                                <input type="email" id="email" placeholder="john@example.com" required />
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea id="message" rows="5" placeholder="How can I help you?" required></textarea>
                            </div>

                            <button type="submit" className="submit-btn btn-primary btn">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
