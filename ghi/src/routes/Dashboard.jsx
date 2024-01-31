import Accordion from "../Components/Accordion";
import Carousel from "../Components/Carousel"
import { useGetTokenQuery, useGetSightingsQuery } from "../Components/api/birddexApi";
import { useState, useEffect } from 'react'
import { useNavigate } from "react-router-dom";


function Dashboard() {
    const [err, setErr] = useState(null)
    const { data: user, isLoading: userLoading } = useGetTokenQuery()
    const {
        data: sightings,
        error: sightingsError,
        isLoading: sightingsLoading
    } = useGetSightingsQuery()
    const navigate = useNavigate()

    // useEffect(()=> {
    //     if (!userLoading && !user) {
    //         navigate('/')
    //     }
    // }, [user, userLoading, navigate])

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
        <main>
            <h1>Birddex</h1>
            <div className="row">
                <img
                    className="col"
                    src="..\..\public\flock-of-flying-birds-vector.jpg"
                    alt="Flock of flying birds"
                    style={{ width: 'auto', height: '50vh' }}
                />
            </div>
            <div
                className="row"
                style={{ marginTop: '30px', marginBottom: '90px' }}
            >
                <div className="col">
                    <Carousel cards={birds} />
                </div>
                <div className="col">
                    <Carousel cards={birds} />
                </div>
            </div>
            <div>
                {err ? (
                    <div
                        className={
                            'alert alert-danger alert-dismissible'
                        }
                        role="alert"
                    >
                        {err}
                    </div>
                ) : null}
                {sightingsLoading ? (
                    <p>Loading...</p>
                ) : sightingsError ? (
                    console.log("Error loading sightings")
                ) : sightings ? (
                    <Accordion info={sightings} />
                ) : null}
            </div>
        </main>
    )
}

export default Dashboard;
