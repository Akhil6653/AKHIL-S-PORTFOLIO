import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero-section">
            <div className="container hero-container">
                <div className="hero-content">
                    <p className="greeting fade-in">Hello, I'm</p>
                    <h1 className="name fade-in" style={{ animationDelay: '0.1s' }}>
                        <span className="text-gradient">Akhil.</span>S
                    </h1>
                    <h2 className="role fade-in" style={{ animationDelay: '0.2s' }}>
                        Entry-Level Data Analyst
                    </h2>
                    <p className="description fade-in" style={{ animationDelay: '0.3s' }}>
                        I am passionate about transforming data into actionable insights to support data-driven decision-making. Skilled in Python, SQL, Power BI, and Machine Learning.
                    </p>
                    <div className="cta-buttons fade-in" style={{ animationDelay: '0.4s' }}>
                        <a href="#projects" className="btn btn-primary">View My Work</a>
                        <a href="#contact" className="btn btn-secondary">Contact Me</a>
                    </div>
                </div>

                <div className="hero-image-wrapper fade-in" style={{ animationDelay: '0.5s' }}>
                    <div className="hero-image">
                        <img src="/profile.jpg" alt="Akhil.S" className="profile-img fallback-image" />
                        <div className="glow-effect"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
