import Card from "../Components/Card"
// import List from "./List"
// import { Counter } from "../features/counter/Counter"
// import { Name } from "../features/name/Name"
// import { useState } from "react"
import { useSelector, useDispatch } from 'react-redux';
import { useGetBirdsQuery } from '../Components/birds/birds'
import { useGetSightingsQuery } from '../Components/sightings/sightings'
import {Provider} from 'react-redux';
// import Carousel from "../Components/Carousel"
import Card from "../Components/Card"
import Accordion from "../Components/Accordion"

function Board() {
    const birdsResult = useGetBirdsQuery();
    const sightingsResult = useGetSightingsQuery(1);
    const dispatch = useDispatch();

    if (birdsResult.isLoading) {
        return <div>Data Loading...</div>
    }

    let birds = birdsResult.data
    let sightings = sightingsResult.data
    // console.log(sightings)

    // const listItems = [
    //     {
    //         id: 1,
    //         common_name: "Blue jay",
    //         image: "",
    //         scientific_name: "",
    //         region: "",
    //         status: ""
    //     },
    //     {
    //         id: 2,
    //         common_name: "Eagle",
    //         image: "",
    //         scientific_name: "",
    //         region: "",
    //         status: ""
    //     }
    // ]
    // const [listPos, setListPosition] = useState(-1)

    const rowBuilder = (birds, i, row) => {
        const newRow = []
        do {
            if (i < birds.length) {
                // birds[i].row = row;
                let sightingData = sightings.filter((sighting) => sighting.bird.id === birds[i].id)
                // if (sightingData.length) console.log(sightingData[0])
                newRow.push((<Card key={birds[i].id} rowNum={row} info={birds[i]} sighting={sightingData[0] ? "tan" : "white"}/>));
            } else {
                newRow.push(<div key={row + '' + i} className="col"></div>)
            }
            i++
        } while (i % 4 !== 0)
        return [i, (
            <div className="container" key={"row"+row}>
                <div className="row">
                    {newRow}
                </div>
                <div className="invisible" id={"sightingsRow"+row} name="sightingsRow" key={"sightingsRow"+row}>
                    <p>test</p>
                    {/* <Accordion info={{}} /> */}
                </div>
            </div>
        )]
    }
    // let listPos = -1;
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
            {/* <div className="container row">
                { console.log(birds.data[101]) }
                <Counter className="col" />
                <Name className="col"/>
            </div> */}
            {rows}
        </>
    )
}

export default Board
