import { useSelector, useDispatch } from 'react-redux'
import { setSelectedCard } from './selectedCard/selectedCardSlice'
import { setListPosition, setListItems } from './listPosition/listPositionSlice'

import { useState } from 'react'
import { Modal } from 'react-bootstrap'
import Button from 'react-bootstrap/Button'
import '../styles/Dashboard.css'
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
        if (selectedCard.id !== props.info.id) {
            dispatch(setSelectedCard(props.info.id))
        } else {
            dispatch(setSelectedCard(-1))
        }
        if (listSet.row !== props.rowNum) {
            // console.log(props.sighting)
            dispatch(setListPosition(props.rowNum))
            dispatch(setListItems(props.sighting))
        } else {
            if (selectedCard.id !== props.info.id) {
                dispatch(setListPosition(props.rowNum))
                dispatch(setListItems(props.sighting))
            } else {
                dispatch(setListPosition(-1))
            }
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
                style={{ width: '17.5rem', height: '20.625rem' }}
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
                        <div
                            className="card-body"
                            style={{
                                backgroundColor:
                                    selectedCard.id === props.info.id
                                        ? 'white'
                                        : '',
                            }}
                        >
                            <h5 className="card-title">
                                {props.info.common_name}
                            </h5>
                            <div>
                                <ul className="list-group list-group-flush">
                                    <li className="list-group-item">
                                        <strong>Latin: </strong>
                                        {props.info.sci_name}
                                    </li>
                                    <li className="list-group-item">
                                        <strong>Status: </strong>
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
                                    style={{
                                        color:
                                            props.sighting &&
                                            props.sighting.length
                                                ? 'tan'
                                                : '',
                                    }}
                                    onClick={showSighting}
                                >
                                    Show Sighting
                                </Button>
                            </div>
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
        </>
    )
}

export default Card
