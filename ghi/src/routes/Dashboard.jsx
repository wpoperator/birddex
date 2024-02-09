import Accordion from '../Components/Accordion'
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

    // if the user is logged in and validated, render the Dashboard,
    // otherwise render a landing page directing them to '/'
    return (
        <>
            {!userLoading && user !== null ? (
                <>
                    <div id="title" className="d-flex">
                        <h1 className="py-3">
                            Welcome {user.user.first_name}!
                        </h1>
                    </div>
                    <div className="row dashrow mb-5">
                        <div className="col-md">
                            <h3 className="py-2">Birds Seen</h3>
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
                                    <RBCarousel info={sightings} />
                                ) : null
                            ) : null}
                        </div>
                        <div className="col-md">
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
                    <div className="mb-5">
                        <div className="d-flex justify-content-evenly">
                            <div className="col">
                                <h3 className="py-2">All Sightings:</h3>
                            </div>
                            <div className="col d-flex justify-content-end pb-2">
                                <button
                                    className="btn btn-success btn-lg px-3"
                                    onClick={() => navigate('/birds')}
                                >
                                    + Add Sighting
                                </button>
                            </div>
                        </div>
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
                                sightings.length > 0 ? (
                                    <Accordion info={sightings} />
                                ) : (
                                    <h4 className="m-3">
                                        You currently have no sightings. Get out
                                        there and see some birds!
                                    </h4>
                                )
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
