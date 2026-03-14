import './Services.css';

const Services = () => {
    const servicesData = [
        {
            title: 'Data Cleaning & Prep',
            description: 'Transforming raw, messy data into clean, structured formats ready for analysis using Python and SQL.',
            icon: '🧹'
        },
        {
            title: 'Exploratory Data Analysis',
            description: 'Uncovering hidden patterns, anomalies, and insights from datasets using statistical methods and EDA techniques.',
            icon: '🔍'
        },
        {
            title: 'Dashboards & Visualization',
            description: 'Creating interactive, easy-to-understand dashboards in Power BI and Excel to track KPIs and performance metrics.',
            icon: '📈'
        },
        {
            title: 'Predictive Modeling',
            description: 'Building fundamental Machine Learning models to forecast trends and support data-driven decision making.',
            icon: '🤖'
        }
    ];

    return (
        <section id="services" className="services-section">
            <div className="container">
                <h2 className="section-title fade-in">My <span className="text-gradient">Services</span></h2>

                <div className="services-grid">
                    {servicesData.map((service, index) => (
                        <div
                            key={index}
                            className="service-card glass-panel fade-in"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="service-icon-wrapper">
                                <span className="service-icon">{service.icon}</span>
                            </div>
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-desc">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
