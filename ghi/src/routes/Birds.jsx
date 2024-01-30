// import { useState } from "react"
import { useSelector, useDispatch } from 'react-redux';
import { useGetBirdsQuery, useGetSightingsQuery } from '../Components/api/birddexApi'
import { setListPosition, setListItems } from "../Components/listPosition/listPositionSlice";
import {Provider} from 'react-redux';
// import Carousel from "../Components/Carousel"
import Card from "../Components/Card"
import Accordion from "../Components/Accordion"
import useWindowDimensions from "../Components/windowDimensions/windowDimensions"


function BirdsPage() {
    const {data:birds,error:birdsError,isLoading:birdsLoading} = useGetBirdsQuery()
    const {data:sightings,error:sightingsError,isLoading:sightingsLoading} = useGetSightingsQuery(1)
    const dispatch = useDispatch();

    const listSet = useSelector((state) => state.listPosition.value)

    if (birdsLoading || sightingsLoading) {
        return <div>Data Loading...</div>
    }
    const { height, width } = useWindowDimensions()
    console.log('h: ' + height + ', w: ' + width)

    const rowBuilder = (birds, i, row) => {
        const newRow = []
        do {
            if (i < birds.length) {
                // birds[i].row = row;
                let sightingData = sightings.filter((sighting) => sighting.bird.id === birds[i].id)
                // console.log(sightingData);
                // if (sightingData.length) console.log(sightingData[0])
                newRow.push((<Card key={birds[i].id} rowNum={row} info={birds[i]} sighting={sightingData}/>));
            } else {
                newRow.push(<div key={row + '' + i} className="col"></div>)
            }
            i++
        } while (i % 3 !== 0)
        return [i, (
            <div className="container" key={"row"+row}>
                <div className="row">
                    {newRow}
                </div>
                <div>
                    {listSet.row !== row ? null : (<><Accordion info={listSet.listItems}/></>)}
                </div>
            </div>
        )]
    }
    let row = 0
    let rows = []
    let i = 0
    while (i < birds.length) {
        const [x, jsx] = rowBuilder(birds, i, row)
        rows.push(jsx)
        i = x

        row++
    }

    return (
        <>
            {rows}
        </>
    )
}

export default BirdsPage
