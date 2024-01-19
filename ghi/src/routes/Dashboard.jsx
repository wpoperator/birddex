function Dashboard() {
    const logout = async () => {
        const url = 'http://localhost:8000/token'

        const fetchConfig = {
            method: 'delete',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
        }

        try {
            const response = await fetch(url, fetchConfig)

            if (response.ok) {
                // TODO switch to landing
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
            <button onClick={logout}>Logout</button>
        </div>
    )
}

export default Dashboard;
