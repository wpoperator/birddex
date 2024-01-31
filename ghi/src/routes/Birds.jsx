import { useEffect } from 'react'
// import { useState } from "react"
import { Provider } from 'react-redux'
// import Carousel from "../Components/Carousel"
import Card from '../Components/Card'
import Accordion from '../Components/Accordion'
import useWindowDimensions from '../Components/windowDimensions/windowDimensions'
import { useSelector, useDispatch } from 'react-redux'
import {
    useGetBirdsQuery,
    useGetSightingsQuery,
} from '../Components/api/birddexApi' // useGetTokenQuery,
import { setSelectedCard } from '../Components/selectedCard/selectedCardSlice'

function BirdsPage() {
    // const {data: userAuth } = useGetTokenQuery()
    const {
        data: birds,
        error: birdsError,
        isLoading: birdsLoading,
    } = useGetBirdsQuery()
    const {
        data: sightings,
        error: sightingsError,
        isLoading: sightingsLoading,
    } = useGetSightingsQuery(1) // userAuth.user.id

    const listSet = useSelector((state) => state.listPosition.value)
    const selectedCard = useSelector((state) => state.selectedCard.value)

    const row_modulus = useWindowDimensions()

    const dispatch = useDispatch()

    useEffect(() => {
        console.log(selectedCard)
    }, [selectedCard])

    if (birdsLoading || sightingsLoading) {
        return <div>Data Loading...</div>
    }

    // console.log(row_modulus)

    const rowBuilder = (birds, i, row) => {
        const newRow = []
        do {
            if (i < birds.length) {
                // birds[i].row = row;
                let sightingData = sightings.filter(
                    (sighting) => sighting.bird.id === birds[i].id
                )
                // console.log(sightingData);
                // if (sightingData.length) console.log(sightingData[0])
                newRow.push(
                    <Card
                        key={birds[i].id}
                        rowNum={row}
                        info={birds[i]}
                        sighting={sightingData}
                    />
                )
            } else {
                newRow.push(<div key={row + '' + i} className="col"></div>)
            }
            i++
        } while (i % row_modulus !== 0)
        return [
            i,
            <div className="container" key={'row' + row}>
                <div className="row">{newRow}</div>
                <div>
                    {listSet.row !== row ? null : (
                        <>
                            <Accordion info={listSet.listItems} />
                        </>
                    )}
                </div>
            </div>,
        ]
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

    return <>{rows}</>
}

export default BirdsPage
