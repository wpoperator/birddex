import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setListPosition, setListItems } from "./listPosition/listPositionSlice";
import { setSelectedCard } from "./selectedCard/selectedCardSlice";

function Card(props) {
    // console.log(props.info.common_name + ': ' + props.sighting)
    const selectedCard = useSelector((state) => state.selectedCard.value)
    const listSet = useSelector((state) => state.listPosition.value)
    const dispatch = useDispatch();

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
    };
// {props.sighting.map((sighting) => sighting.id)}
    return (
        <div className="card" style={{ width: '18rem' }}>
            <img src={props.info.image} className="card-img-top" loading="lazy" alt="..." />
            <div className="card-body" style={{'backgroundColor': props.sighting.length > 0 ? "tan" : "white"}}>
                <h5 className="card-title">{props.info.common_name}</h5>
            </div>
            <ul className="list-group list-group-flush">
                <li className="list-group-item">{props.info.sci_name}</li>
                <li className="list-group-item">{props.info.conservation_status}</li>
            </ul>
            <div className="card-body">
                <a href="#" className="card-link">
                    Add Sighting
                </a>
                <a href="#" className="card-link" onClick={showSighting}>
                    Show Sighting
                </a>
            </div>
        </div>
    )
}

export default Card
