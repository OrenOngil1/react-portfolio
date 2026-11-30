import './Skills.css';

type Skill = {
    category: string;
    items: string[];
};

const skillGroups: Skill[] = [
    {
        category: 'Programming',
        items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'C++', 'C', 'C#'],
    },
    {
        category: 'Backend & Data',
        items: ['Node.js', 'Express', 'REST APIs', 'SQL', 'PostgreSQL/PostGIS', 'Prisma', 'Zod', 'Drizzle ORM'],
    },
    {
        category: 'Frotnend',
        items: ['React', 'React Router', 'TanStack Query', 'Redux Toolkit']
    },
    {
        category: 'Systems',
        items: ['Linux', 'Processes', 'Signals', 'Pipes', 'I/O redirection', 'CLI tooling'],
    },
    {
        category: 'Tools & Fundamentals',
        items: ['Git/GitHub', 'Docker', 'Github Actions', 'Vitest', 'Postman', 'CMake', 'Claude Code', 'Data structures', 'Algorithms', 'OOP'],
    },
];

const Skills = () => {
    return (
        <section id="skills" className="skills">
            <div className="section-inner">
                <h2 className="section-title">Technical Knowledge</h2>
                <div className="skills-grid">
                    {skillGroups.map((group) => (
                        <div key={group.category} className="skill-group">
                            <h3 className="skill-category">{group.category}</h3>
                            <ul className="skill-list">
                                {group.items.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
