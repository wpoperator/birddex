import Accordion from '../Components/Accordion'
import Carousel from '../Components/Carousel'
import RBCarousel from '../Components/RBCarousel'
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
            common_name: 'Snow Goose',
            sci_name: 'Anser caerulescens',
            conservation_status: 'Low Concern',
            image: 'https://images.unsplash.com/photo-1542252223-c7f5b1142f93',
        },
        {
            id: 3,
            common_name: "Ross's Goose",
            sci_name: 'Anser rossii',
            conservation_status: 'Low Concern',
            image: 'https://images.unsplash.com/photo-1634506264722-0d6e457efc16',
        },
    ]

    // if the user is logged in and validated, render the Dashboard,
    // otherwise render a landing page directing them to '/'
    return (
        <main>
            {!userLoading && user !== null ? (
                <>
                    <h1 className="py-3">Birddex</h1>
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
                        style={{ marginTop: '50px', marginBottom: '50px' }}
                    >
                        <div className="col">
                            <Carousel cards={birds} />
                        </div>
                        <div className="col">
                            <RBCarousel info={birds} />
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
                    <div className="row">
                        <img
                            className="col"
                            src="..\..\public\flock-of-flying-birds-vector.jpg"
                            alt="Flock of flying birds"
                            style={{ width: 'auto', height: '50vh' }}
                        />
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
        </main>
    )
}

export default Dashboard
