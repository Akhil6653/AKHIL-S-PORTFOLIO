import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-logo">
                        <span className="text-gradient">Akhil.</span>S
                    </div>
                    <p className="copyright">
                        &copy; {new Date().getFullYear()} Akhil.S All rights reserved.
                    </p>
                    <div className="footer-links">
                        <a href="#home">Home</a>
                        <a href="#about">About</a>
                        <a href="#projects">Projects</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
