import './Projects.css';

const Projects = () => {
    const projectsData = [
        {
            title: 'Sleep Quality Analysis',
            description: 'Built a Machine Learning model to analyze sleep quality. Identified key factors affecting sleep patterns using EDA and applied classification algorithms. Designed an interactive dashboard for visualizing trends and predictions.',
            tags: ['Python', 'Machine Learning', 'EDA', 'Dashboard', 'Scikit-Learn'],
            featured: true
        },
        {
            title: 'Road Lane Line Detection',
            description: 'Used OpenCV to detect lane lines from road videos using edge detection, Gaussian blur, Canny edge detection, and Hough Transform. Built a real-time working model to support safe driving applications.',
            tags: ['Python', 'OpenCV', 'Image Processing', 'Computer Vision'],
            featured: true
        },
        {
            title: 'Sales Analysis',
            description: 'Analyzed CSV-based sales data to track revenue, product trends, and customer behavior. Built interactive dashboards in Power BI and Excel to support sales forecasting and decision-making.',
            tags: ['Power BI', 'Excel', 'Data Analysis', 'Dashboards'],
            featured: false
        },
        {
            title: 'Return Analysis',
            description: 'Examined product return data to identify key reasons and patterns. Created dashboards to monitor return rates, helping improve overall customer satisfaction.',
            tags: ['Power BI', 'Excel', 'Data Cleaning', 'Dashboards'],
            featured: false
        }
    ];

    return (
        <section id="projects" className="projects-section">
            <div className="container">
                <h2 className="section-title fade-in">Featured <span className="text-gradient">Projects</span></h2>

                <div className="projects-grid">
                    {projectsData.map((project, index) => (
                        <div
                            key={index}
                            className={`project-card glass-panel fade-in ${project.featured ? 'featured' : ''}`}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="project-content">
                                <div className="project-header">
                                    <div className="folder-icon">📁</div>
                                    <div className="project-links">
                                        <a href="#" className="icon-link" aria-label="GitHub Link">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                                        </a>
                                    </div>
                                </div>
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-desc">{project.description}</p>
                            </div>
                            <div className="project-tags">
                                {project.tags.map((tag, idx) => (
                                    <span key={idx}>{tag}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
