import { NavLink } from 'react-router-dom'
import {useGetTokenQuery, useLogoutMutation} from './api/birddexApi'
import { useNavigate } from 'react-router-dom'
import { setSelectedCard } from './selectedCard/selectedCardSlice'
import { useDispatch } from 'react-redux'

function Nav() {
    const {data: user } = useGetTokenQuery()
    const [logout] = useLogoutMutation()
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const handleLogout = async () => {
        await logout()
        dispatch(setSelectedCard(-1))
        navigate('/')
    }

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
            <div className="container-fluid">
                <NavLink className="navbar-brand" to="/">
                    Birddex
                </NavLink>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent"
                    aria-controls="navbarSupportedContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div
                    className="collapse navbar-collapse"
                    id="navbarSupportedContent"
                >
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        {user && (
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/dashboard/">
                                    Dashboard
                                </NavLink>
                            </li>
                        )}
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/birds/">
                                Bird List
                            </NavLink>
                        </li>
                    </ul>
                    {user &&
                        <button
                            className="btn btn-outline-danger"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    }
                </div>
            </div>
        </nav>
    )
}

export default Nav
