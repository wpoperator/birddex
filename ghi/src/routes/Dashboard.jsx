import {useState, useEffect} from "react";
import { Navigate } from "react-router-dom";

function Dashboard() {
    const [authUser, setAuthUser] = useState(true);
    // GET /token, respond accordingly.
    const getToken = async () => {
        const url = 'http://localhost:8000/token'

        const fetchConfig = {
            method: 'get',
            credentials: 'include',
        }

        try {
            const response = await fetch(url, fetchConfig)

            if (response.ok) {
                const data = await response.json()
                if (data === null) {
                    setAuthUser(false)
                }
            } else {
                // TODO handle unauthorized error
                // setErr(
                //     <div className={"alert alert-warning alert-dismissible"} role="alert">{"Invalid request at GET/token API"}</div>
                // );
            }
        } catch (e) {
            // TODO handle fetch error
            // setErr(
            //     <div className={"alert alert-danger alert-dismissible"} role="alert">{"Failed to fetch at Manufacturers API: " + e}</div>
            // );
            console.log('Failed to fetch at Get Token API: ' + e)
        }
    }

    useEffect(() => {
        getToken()
    }, [])

    const logout = async () => {
        const url = 'http://localhost:8000/token'

        const fetchConfig = {
            method: 'delete',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
        }

        try {
            const response = await fetch(url, fetchConfig)

            if (response.ok) {
                setAuthUser(false)
            } else {
                // TODO handle unauthorized error
                // setErr(
                //     <div className={"alert alert-warning alert-dismissible"} role="alert">{"Invalid request at Manufacturers API"}</div>
                // );
            }
        } catch (e) {
            // TODO handle fetch error
            // setErr(
            //     <div className={"alert alert-danger alert-dismissible"} role="alert">{"Failed to fetch at Manufacturers API: " + e}</div>
            // );
            console.log('Failed to fetch at Users API: ' + e)
        }
    }

    return (
        <div>
            {authUser ? null : <Navigate to="/" />}
            <button onClick={logout}>Logout</button>
        </div>
    )
}

export default Dashboard;
