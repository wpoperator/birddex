import Carousel from "../Components/Carousel"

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

    const birds = [
        {
            id: 1,
            common_name: "Blue jay",
            image: "",
            scientific_name: "",
            region: "",
            status: ""
        },
        {
            id: 2,
            common_name: "Eagle",
            image: "",
            scientific_name: "",
            region: "",
            status: ""
        },
        {
            id: 3,
            common_name: "Hawk",
            image: "",
            scientific_name: "",
            region: "",
            status: ""
        }
    ]
    return (
        <div style={{ marginTop: '30px', marginBottom: '90px' }}>
            <Carousel cards={birds}/>
        </div>
    )
}

export default Dashboard;
