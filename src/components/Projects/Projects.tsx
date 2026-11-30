import './Projects.css';

type Project = {
    title: string;
    tech: string[];
    description: string;
    link: string;
};

interface ProjectProps {
    project: Project;
}

const projects: Project[] = [
    {
        title: 'BillBook',
        tech: ['TypeScript', 'React', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Docker'],
        description:
            'A full-stack app for splitting group expenses and seeing who owes whom in each ' +
            'currency. I built the Express API, the React client, and a shared package of zod ' +
            'schemas that both sides validate against, with rotating refresh tokens, argon2 ' +
            'password hashing, and a CI pipeline that tests and builds every push.',
        link: 'https://github.com/OrenOngil1/BillBook',
    },
    {
        title: 'Atlas Unveiled - Backend',
        tech: ['TypeScript', 'Node.js', 'Express', 'PostgreSQL/PostGIS', 'Drizzle ORM'],
        description:
            'A REST API for a fog-of-war exploration app, split into routes, controllers, ' +
            'services, and database access. Covers JWT login with refresh tokens, a ' +
            'hand-designed Postgres schema, and PostGIS queries for tracking which areas a ' +
            'player has uncovered.',
        link: 'https://github.com/OrenOngil1/AtlasUnveiled',
    },
    {
        title: 'VisualSLAMMER',
        tech: ['C++', 'OpenGL', 'OpenCV', 'GLM', 'CMake'],
        description:
            'A 3D application that works out where a camera is standing by matching points in ' +
            'its view against known positions on height-mapped terrain. I built the rendering ' +
            'side - the terrain and the two linked viewports - and connected it to the OpenCV ' +
            'code that solves for the camera position.',
        link: 'https://github.com/OrenOngil1/VisualSLAMMER',
    },
    {
        title: 'Linux Command-Line Shell',
        tech: ['C', 'Linux', 'POSIX'],
        description:
            'A Unix shell written in C. It creates and tracks processes, runs jobs in the ' +
            'foreground or background with signal handling, and parses pipes, I/O redirection, ' +
            'command history, and boolean operators.',
        link: 'https://github.com/OrenOngil1/Linux-shell',
    },
];

const Project = ( { project }: Readonly<ProjectProps>) => {
    return <article key={project.title} className="project-card">
                <h3 className="project-title">{project.title}</h3>
                <ul className="project-tech">
                    {project.tech.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
                <p className="project-description">{project.description}</p>
                {project.link && (
                    <a className="project-link" href={project.link}>
                        View on GitHub
                    </a>
                )}
        </article>;
}

const Projects = () => {
    return (
        <section id="projects" className="projects">
            <div className="section-inner">
                <h2 className="section-title">Projects</h2>
                <div className="projects-grid">
                    {projects.map((project) => (
                        <Project project={project} key={project.title} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
