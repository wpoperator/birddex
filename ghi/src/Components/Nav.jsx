import { NavLink } from 'react-router-dom';

function Nav() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-success">
            <NavLink className="navbar-brand" to="/dashboard">
                Dashboard
            </NavLink>
            <NavLink className="navbar-brand" to="/birds">
                Birds
            </NavLink>
        </nav>
    )
}

export default Nav;
