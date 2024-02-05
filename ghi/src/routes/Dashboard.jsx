import Accordion from '../Components/Accordion'
import Carousel from '../Components/Carousel'
import {
    useGetTokenQuery,
    useLazyGetSightingsQuery,
} from '../Components/api/birddexApi'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Dashboard() {
    const navigate = useNavigate()
    // holds any active error message
    const [err, setErr] = useState(null)
    // loads the active user's credentials
    const {
        data: user,
        error: userError,
        isLoading: userLoading,
    } = useGetTokenQuery()
    // fetch function for user's sightings
    const [
        fetchSightings,
        { data: sightings, error: sightingsError, isLoading: sightingsLoading },
    ] = useLazyGetSightingsQuery()

    // if the user is logged in and validated, fetch their sightings,
    // if error, set the error message
    useEffect(() => {
        if (!userLoading && user !== null) {
            fetchSightings(user.user.id)
        }
        if (userError) {
            setErr(userError)
        }
    }, [user, userError, userLoading, fetchSightings])

    // dummy data REPLACE THIS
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

    // if the user is logged in and validated, render the Dashboard,
    // otherwise render a landing page directing them to '/'
    return (
        <>
            {!userLoading && user !== null ? (
                <>
                    <div id="title">
                        <h1>Birddex</h1>
                    </div>
                    <div className="row justify-content-center">
                        <div className="col text-center">
                            <img
                                className="hero-image"
                                id="hero"
                                src="\flock-of-flying-birds-vector.png"
                                alt="Flock of flying birds"
                            />
                        </div>
                    </div>
                    <div
                        className="row dashrow"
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
                        {typeof sightingsLoading !== 'undefined' ? (
                            sightingsLoading ? (
                                <p>Loading...</p>
                            ) : sightingsError ? (
                                setErr(sightingsError)
                            ) : sightings ? (
                                <Accordion info={sightings} />
                            ) : null
                        ) : null}
                    </div>
                </>
            ) : (
                <>
                    <h1>Birddex</h1>
                    <div className="row justify-content-center">
                        <div className="col text-center">
                            <img
                                className="hero-image"
                                id="hero"
                                src="\flock-of-flying-birds-vector.png"
                                alt="Flock of flying birds"
                            />
                        </div>
                    </div>
                    {err ? (
                        <div
                            className={'alert alert-danger alert-dismissible'}
                            role="alert"
                        >
                            {err}
                        </div>
                    ) : null}
                    <div>
                        <button
                            className="btn btn-primary"
                            onClick={() => navigate('/')}
                        >
                            Sign In
                        </button>
                    </div>
                </>
            )}
        </>
    )
}

export default Dashboard;
