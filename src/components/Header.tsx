import { NavLink } from 'react-router-dom';

export default function Header() {
    return (
        <header>

            <h1>Sharon Heim</h1>

            <nav aria-label="Main navigation">
                <NavLink to="/about-me">About Me</NavLink>
                <NavLink to="/portfolio">Portfolio</NavLink>
                <NavLink to="/contact">Contact</NavLink>
                <NavLink to="/resume">Resume</NavLink>
            </nav>
        </header>
    );
}
