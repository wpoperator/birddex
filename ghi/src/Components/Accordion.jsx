import { useState } from 'react'
import { Modal } from 'react-bootstrap'
// import Button from 'react-bootstrap/Button'

import SightingForm from './SightingForm'

function Accordion(props) {
    // let sightings
    // if (typeof props.info === 'undefined') {
    //     sightings = [
    //         {
    //             id: 0,
    //             bird: {
    //                 common_name: 'No Sightings',
    //                 image: 'https://images.unsplash.com/photo-1643650997626-0124dbb98261',
    //             },
    //             date: '',
    //             location: '',
    //             lat: '',
    //             lng: '',
    //         },
    //     ]
    // } else {
    //     sightings = props.info

    // }
    const [sightingInfo, setSightingInfo] = useState(false)

    const toggleSighting = () => {
        setSightingInfo(!sightingInfo)
    }

    return (
        <>
            <div className="accordion" id="accordion">
                {props.info.map((sighting) => {
                    // console.log('sighting :>> ', sighting)
                    return (
                        <div className="accordion-item" key={sighting.id}>
                            <h2 className="accordion-header">
                                <button
                                    className="accordion-button collapsed"
                                    type="button"
                                    data-bs-toggle="collapse"
                                    data-bs-target={'#item' + sighting.id}
                                    aria-expanded="true"
                                    aria-controls={'item' + sighting.id}
                                >
                                    {sighting.id}: {sighting.bird.common_name},{' '}
                                    {sighting.date}
                                </button>
                            </h2>
                            <div
                                id={'item' + sighting.id}
                                className="accordion-collapse collapse"
                                data-bs-parent="#accordion"
                            >
                                <div className="accordion-body row">
                                    <div className="col --bs-body-bg">
                                        <img
                                            src={
                                                sighting.image &&
                                                sighting.image.length
                                                    ? sighting.image
                                                    : sighting.bird.image
                                            }
                                            className="card-img-top"
                                            loading="lazy"
                                            alt="..."
                                            style={{
                                                objectFit: 'contain',
                                                height: '10rem',
                                            }}
                                        />
                                    </div>
                                    <div className="col --bs-body-bg">
                                        <ul className="list-group">
                                            <li className="list-group-item">
                                                Location: {sighting.location}
                                            </li>
                                            <li className="list-group-item">
                                                Latitude: {sighting.lat}
                                            </li>
                                            <li className="list-group-item">
                                                Longitude: {sighting.lng}
                                            </li>
                                            <li className="list-group-item">
                                                Date: {sighting.date}
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="col --bs-body-bg">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setSightingInfo(sighting)
                                            }
                                        >
                                            Update Sighting
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setSightingInfo(sighting)
                                            }
                                        >
                                            Delete Sighting
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>
            <Modal
                size="md"
                show={sightingInfo}
                onHide={() => setSightingInfo(false)}
                backdrop="static"
                aria-labelledby="contained-modal-title-vcenter"
                centered
            >
                <Modal.Header closeButton>
                    <Modal.Title id="example-modal-sizes-title-sm">
                        Update{' '}
                        {sightingInfo.bird &&
                            (sightingInfo.bird.common_name || '')}{' '}
                        sighting
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <SightingForm
                        sightingInfo={sightingInfo}
                        birdInfo={sightingInfo.bird}
                    />
                </Modal.Body>
            </Modal>
            <Modal
                size="md"
                show={sightingInfo}
                onHide={() => setSightingInfo(false)}
                backdrop="static"
                aria-labelledby="contained-modal-title-vcenter"
                centered
            >
                <Modal.Header closeButton>
                    <Modal.Title id="example-modal-sizes-title-sm">
                        Delete{' '}
                        {sightingInfo.bird &&
                            (sightingInfo.bird.common_name || '')}{' '}
                        sighting
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <SightingForm
                        sightingInfo={sightingInfo}
                        birdInfo={sightingInfo.bird}
                    />
                </Modal.Body>
            </Modal>
        </>
    )
}

export default Accordion
