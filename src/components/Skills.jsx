import './Skills.css';

const Skills = () => {
    const skillCategories = [
        {
            title: 'Programming Languages',
            icon: '💻',
            skills: ['Python', 'SQL', 'R', 'C', 'C++']
        },
        {
            title: 'Tools',
            icon: '🛠️',
            skills: ['Excel', 'Power BI', 'Jupyter Notebook', 'RStudio', 'MySQL', 'Google Sheet']
        },
        {
            title: 'Libraries & Frameworks',
            icon: '📚',
            skills: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'tidyr', 'ggplot2', 'OpenCV']
        },
        {
            title: 'Core Data Skills',
            icon: '📊',
            skills: ['Data Cleaning', 'Data Visualization', 'Exploratory Data Analysis (EDA)', 'Dashboard Development', 'SQL Queries', 'Statistical Analysis', 'Machine Learning Basics']
        },
        {
            title: 'Soft Skills',
            icon: '🤝',
            skills: ['Communication', 'Presentation', 'Leadership', 'Time Management', 'Adaptability']
        }
    ];

    return (
        <section id="skills" className="skills-section">
            <div className="container">
                <h2 className="section-title fade-in">Skills & <span className="text-gradient">Expertise</span></h2>

                <div className="skills-grid">
                    {skillCategories.map((category, index) => (
                        <div
                            key={index}
                            className="skill-card glass-panel fade-in"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="card-header">
                                <span className="skill-icon">{category.icon}</span>
                                <h3>{category.title}</h3>
                            </div>
                            <div className="skill-tags">
                                {category.skills.map((skill, idx) => (
                                    <span key={idx} className="skill-tag">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
