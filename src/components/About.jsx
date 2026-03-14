import './About.css';

const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="container">
                <h2 className="section-title fade-in">About <span className="text-gradient">Me</span></h2>

                <div className="about-content">
                    <div className="about-text glass-panel fade-in">
                        <h3>Profile Summary</h3>
                        <p>
                            Entry-Level Data Analyst with a Bachelor of Computer Applications (BCA) and professional training in Data Science. Hands-on experience in Python, SQL, Power BI, Excel, R, and Machine Learning, with strong skills in data cleaning, exploratory data analysis (EDA), data visualization, dashboard development, and predictive modeling. Passionate about transforming data into actionable insights to support data-driven decision-making.
                        </p>
                    </div>

                    <div className="about-details">
                        <div className="education-box glass-panel fade-in" style={{ animationDelay: '0.1s' }}>
                            <h3>Education</h3>
                            <div className="timeline-item">
                                <div className="timeline-dot"></div>
                                <h4>Bachelor of Computer Application <span className="highlight">(CCPA-5.68)</span></h4>
                                <p className="institution">MG University, ST. Thomas College Thavalappara, Konni, Pathanamthitta</p>
                                <span className="year">2022 &ndash; 2025</span>
                            </div>
                        </div>

                        <div className="certificates-box glass-panel fade-in" style={{ animationDelay: '0.2s' }}>
                            <h3>Certificates</h3>
                            <ul className="certificate-list">
                                <li>
                                    <span className="cert-icon">🏆</span>
                                    <div>
                                        <h4>Master in Data Science</h4>
                                        <p>Livewire, Pathanamthitta (2025)</p>
                                    </div>
                                </li>
                                <li>
                                    <span className="cert-icon">🎖️</span>
                                    <div>
                                        <h4>Diploma in Artificial Intelligence</h4>
                                        <p>(2025)</p>
                                    </div>
                                </li>
                                <li>
                                    <span className="cert-icon">🚀</span>
                                    <div>
                                        <h4>Digital productivity</h4>
                                        <p>NIIT Foundation (2024)</p>
                                    </div>
                                </li>
                                <li>
                                    <span className="cert-icon">📦</span>
                                    <div>
                                        <h4>Diploma in Logistics and Supply Chain Management</h4>
                                        <p>(2024)</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
