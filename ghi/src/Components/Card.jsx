import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setListPosition } from "./listPosition/listPositionSlice";

function Card(props) {
    // console.log(props.info.common_name + ': ' + props.sighting)

    const showSighting = (e) => {
        e.preventDefault()
        console.log(props.rowNum)
        console.log(listSet.row)
        listSet.row !== props.rowNum ?
            dispatch(setListPosition(props.rowNum)) :
            dispatch(setListPosition(-1))

        let sightingsRows = document.getElementsByName("sightingsRow")
        // console.log(sightingsRows.length);
        for (const sightingsRow of sightingsRows) {
            sightingsRow.className = "invisible"
        }
        let currentSightingsRow = document.getElementById('sightingsRow'+props.rowNum)
        currentSightingsRow.className = currentSightingsRow.className === "invisible" ? "visible" : "invisible"
    };

    return (
        <div className="card" style={{ width: '18rem' }}>
            <img src={props.info.image} className="card-img-top" loading="lazy" alt="..." />
            <div className="card-body" style={{'background-color': props.sighting}}>
                <h5 className="card-title">{props.info.common_name}</h5>
            </div>
            <ul className="list-group list-group-flush">
                <li className="list-group-item">{props.info.sci_name}</li>
                <li className="list-group-item">{props.info.conservation_status}</li>
            </ul>
            <div className="card-body">
                <a href="#!" className="card-link">
                    Add Sighting
                </a>
                <a href="#!" className="card-link" onClick={showSighting}>
                    Show Sighting
                </a>
            </div>
        </div>
    )
}

export default Card
