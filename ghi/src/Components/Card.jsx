import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { setListPosition, setListItems } from './listPosition/listPositionSlice'
import { setSelectedCard } from './selectedCard/selectedCardSlice'

import { useState } from 'react'
import { Modal } from 'react-bootstrap'
import Button from 'react-bootstrap/Button'
import './Card.css'
import SightingForm from './SightingForm'

function Card(props) {
    //console.log(props)
    const [addSighting, setAddSighting] = useState(false)
    // console.log(props.info.common_name + ': ' + props.sighting)
    const selectedCard = useSelector((state) => state.selectedCard.value)
    const listSet = useSelector((state) => state.listPosition.value)
    const dispatch = useDispatch()

    const showSighting = (e) => {
        e.preventDefault()
        // console.log(props);
        dispatch(setSelectedCard(props.info.id))
        // console.log(selectedCard);
        if (listSet.row !== props.rowNum) {
            dispatch(setListPosition(props.rowNum))
            dispatch(setListItems(props.sighting))
        } else {
            dispatch(setListPosition(-1))
        }
    }
    // {props.sighting.map((sighting) => sighting.id)}
    const toggle = () => {
        setAddSighting(!addSighting)
    }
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
                                onClick={showSighting}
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
                aria-labelledby="contained-modal-title-vcenter"
                centered
            >
                <Modal.Header closeButton>
                    <Modal.Title id="example-modal-sizes-title-sm">
                        New {props.info.common_name} sighting
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <SightingForm birdInfo={props.info} toggle={toggle} />
                </Modal.Body>
            </Modal>
            {/* <Modal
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
            </Modal> */}
        </>
    )
}

export default Card
