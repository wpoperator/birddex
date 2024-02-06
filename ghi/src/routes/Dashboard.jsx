import Accordion from '../Components/Accordion'
import Carousel from '../Components/Carousel'
import RBCarousel from '../Components/RBCarousel'
import {
    useGetTokenQuery,
    useLazyGetSightingsQuery,
    useLazyGetObservationsQuery,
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

    // Query nearby observations API
    const [
        fetchObservations,
        {
            data: observations,
            error: observationsError,
            isLoading: observationsLoading,
        },
    ] = useLazyGetObservationsQuery()

    // if the user is logged in and validated, fetch their sightings,
    // if error, set the error message
    useEffect(() => {
        if (!userLoading && user !== null) {
            fetchSightings(user.user.id)
            fetchObservations()
        }
        if (userError) {
            setErr(userError)
        }
    }, [user, userError, userLoading, fetchSightings, fetchObservations])

    // dummy data REPLACE THIS
    const birds = [
        {
            id: 4,
            common_name: 'Cackling Goose',
            sci_name: 'Branta hutchinsii',
            conservation_status: 'Low Concern',
            image: 'https://images.unsplash.com/photo-1654981853680-2e7830d61cae',
        },
        {
            id: 5,
            common_name: 'Canada Goose',
            sci_name: 'Branta canadensis',
            conservation_status: 'Low Concern',
            image: 'https://images.unsplash.com/photo-1513209395699-7a1e7f745942',
        },
        {
            id: 6,
            common_name: 'Mute Swan',
            sci_name: 'Cygnus olor',
            conservation_status: 'Low Concern',
            image: 'https://images.unsplash.com/photo-1582730463790-3c3864de6cbf',
        },
    ]

    // if the user is logged in and validated, render the Dashboard,
    // otherwise render a landing page directing them to '/'
    return (
        <>
            {!userLoading && user !== null ? (
                <>
                    <div id="title">
                        <h1 className="py-3">Birddex</h1>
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
                        style={{ marginTop: '50px', marginBottom: '50px' }}
                    >
                        <div className="col">
                            <h3 className="py-2">Birds Seen</h3>
                            <Carousel cards={birds} />
                        </div>
                        <div className="col">
                            <h3 className="py-2">Nearby Observations</h3>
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
                            {typeof observationsLoading !== 'undefined' ? (
                                observationsLoading ? (
                                    <p>Loading...</p>
                                ) : observationsError ? (
                                    setErr(observationsError)
                                ) : observations ? (
                                    <RBCarousel info={observations} />
                                ) : null
                            ) : null}
                        </div>
                    </div>
                    <div className="pb-3">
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

export default Dashboard
