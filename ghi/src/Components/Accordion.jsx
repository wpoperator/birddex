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
    const [sightingInfoUpdate, setSightingInfoUpdate] = useState(false)
    const [sightingInfoDelete, setSightingInfoDelete] = useState(false)

    const toggleSighting = () => {
        sightingInfoUpdate ? setSightingInfoUpdate(false) : 0
        sightingInfoDelete ? setSightingInfoDelete(false) : 0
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
                                    <div className="col --bs-body-bg py-2">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setSightingInfoUpdate(sighting)
                                            }
                                            className="btb px-1 py-1 rounded btn-primary"
                                        >
                                            Update Sighting
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setSightingInfoDelete(sighting)
                                            }
                                            className="btb btn-danger rounded px-1 py-1 mx-2"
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
                show={sightingInfoUpdate}
                onHide={() => toggleSighting()}
                backdrop="static"
                aria-labelledby="contained-modal-title-vcenter"
                centered
            >
                <Modal.Header closeButton>
                    <Modal.Title id="example-modal-sizes-title-sm">
                        Update{' '}
                        {sightingInfoUpdate.bird &&
                            (sightingInfoUpdate.bird.common_name || '')}{' '}
                        sighting
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <SightingForm
                        action="update"
                        sightingInfo={sightingInfoUpdate}
                        birdInfo={sightingInfoUpdate.bird}
                        toggle={toggleSighting}
                    />
                </Modal.Body>
            </Modal>
            <Modal
                size="md"
                show={sightingInfoDelete}
                onHide={() => toggleSighting()}
                backdrop="static"
                aria-labelledby="contained-modal-title-vcenter"
                centered
            >
                <Modal.Header closeButton>
                    <Modal.Title id="example-modal-sizes-title-sm">
                        Delete{' '}
                        {sightingInfoDelete.bird &&
                            (sightingInfoDelete.bird.common_name || '')}{' '}
                        sighting
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <SightingForm
                        action="delete"
                        sightingInfo={sightingInfoDelete}
                        birdInfo={sightingInfoDelete.bird}
                        toggle={toggleSighting}
                    />
                </Modal.Body>
            </Modal>
        </>
    )
}

export default Accordion
