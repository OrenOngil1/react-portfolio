import './Navbar.css';
import ThemeToggle from '../ThemeToggle/ThemeToggle';

const sections = ['Projects', 'Skills', 'Education', 'Contact'];

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-inner section-inner">
                <span className="navbar-name">Oren Ongil</span>
                <ul className="navbar-links">
                    {sections.map((section) => (
                        <li key={section}>
                            <a href={`#${section.toLowerCase()}`}>{section}</a>
                        </li>
                    ))}
                </ul>
                <ThemeToggle />
            </div>
        </nav>
    );
};

export default Navbar;
