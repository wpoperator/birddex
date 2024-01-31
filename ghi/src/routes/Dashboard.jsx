import Accordion from "../Components/Accordion";
import Carousel from "../Components/Carousel"
import { useGetTokenQuery, useLazyGetSightingsQuery } from "../Components/api/birddexApi";
import { useState, useEffect } from 'react'
import { useNavigate } from "react-router-dom";


function Dashboard() {
    const [err, setErr] = useState(null)
    const { data: user, isLoading: userLoading } = useGetTokenQuery()
    const [fetchSightings,{
        data: sightings,
        error: sightingsError,
        isLoading: sightingsLoading
    }] = useLazyGetSightingsQuery()
    const navigate = useNavigate()

    useEffect(() => {
        if (!userLoading && user !== null) {
            fetchSightings(user.user.id)
        }
    }, [user, userLoading, fetchSightings])
    
    useEffect(()=> {
        if (!userLoading && !user) {
            navigate('/')
        }
    }, [user, userLoading, navigate])

    const birds = [
        {
            id: 1,
            common_name: 'Black-bellied Whistling-Duck',
            sci_name: 'Dendrocygna autumnalis',
            conservation_status: 'Low Concern',
            image: 'https://images.unsplash.com/photo-1643650997626-0124dbb98261',
        },
        {
            id: 2,
            common_name: 'Black-Duck',
            sci_name: 'Dendrocygna autumnalis',
            conservation_status: 'Low Concern',
            image: 'https://images.unsplash.com/photo-1643650997626-0124dbb98261',
        },
        {
            id: 3,
            common_name: 'Black-bellied-Duck',
            sci_name: 'Dendrocygna autumnalis',
            conservation_status: 'Low Concern',
            image: 'https://images.unsplash.com/photo-1643650997626-0124dbb98261',
        },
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
                {typeof sightingsLoading !== 'undefined' ?
                        sightingsLoading ? (
                        <p>Loading...</p>
                    ) : sightingsError ? (
                        console.log("Error loading sightings")
                    ) : sightings ? (
                        <Accordion info={sightings} />
                    ) : null : (
                        null
                    )
                }
            </div>
        </main>
    )
}

export default Dashboard;
