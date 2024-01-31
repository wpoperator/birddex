import { useState } from 'react';
import { Modal } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import "./Card.css"

function Card(props) {

    const [addSighting, setAddSighting] = useState(false)
    const [showSighting, setShowSighting] = useState(false)

    return (
        <>
            <div
                className="card-container mx-auto my-2"
                style={{ width: '280px', height: '330px' }}
            >
                <div className="card">
                    <div className="card-background">
                        <div className="image-container">
                            <img
                                src={props.info.image}
                                className="card-img-top"
                                loading="lazy"
                                alt="..."
                                style={{
                                    objectFit: 'cover',
                                    objectPosition: '50% 25%',
                                    height: '10rem',
                                }}
                            />
                        </div>
                        <div className="card-body">
                            <h5 className="card-title">
                                {props.info.common_name}
                            </h5>
                        </div>
                        <div>
                            <ul className="list-group list-group-flush">
                                <li className="list-group-item">
                                    {props.info.sci_name}
                                </li>
                                <li className="list-group-item">
                                    {props.info.conservation_status}
                                </li>
                            </ul>
                        </div>
                        <div className="buttons">
                            <Button
                                type="button"
                                className="addButton"
                                onClick={() => setAddSighting(true)}
                            >
                                Add Sighting
                            </Button>
                            <Button
                                type="button"
                                className="showButton"
                                onClick={() => setShowSighting(true)}
                            >
                                Show Sighting
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
            <Modal
                size="md"
                show={addSighting}
                onHide={() => setAddSighting(false)}
                backdrop="static"
                aria-labelledby="example-modal-sizes-title-sm"
            >
                <Modal.Header closeButton>
                    <Modal.Title id="example-modal-sizes-title-sm">
                        Small Modal
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>...</Modal.Body>
            </Modal>
            <Modal
                size="lg"
                show={showSighting}
                onHide={() => setShowSighting(false)}
                aria-labelledby="example-modal-sizes-title-lg"
            >
                <Modal.Header closeButton>
                    <Modal.Title id="example-modal-sizes-title-lg">
                        Large Modal
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>...</Modal.Body>
            </Modal>
        </>
    )
}

export default Card
