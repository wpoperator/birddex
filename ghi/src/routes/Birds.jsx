import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
// import ReactDOM from 'react-dom'
// import { Provider } from 'react-redux'
import ReactPaginate from 'react-paginate'
// import Carousel from "../Components/Carousel"
import Card from '../Components/Card'
import Accordion from '../Components/Accordion'
import {
    useGetBirdsQuery,
    useGetSightingsQuery,
} from '../Components/api/birddexApi' // useGetTokenQuery,
import useWindowDimensions from '../Components/windowDimensions/windowDimensions'
// import { setSelectedCard } from '../Components/selectedCard/selectedCardSlice'
import { setListInitialState } from '../Components/listPosition/listPositionSlice'
import { setSelectedInitialState } from '../Components/selectedCard/selectedCardSlice'

function Rows({ currentRows }) {
    return <>{currentRows && currentRows.map((row) => row)}</>
}

function PaginatedRows({ rowsPerPage, rows }) {
    const [rowOffset, setRowOffset] = useState(0)

    const endOffset = rowOffset + rowsPerPage
    const currentRows = rows.slice(rowOffset, endOffset)
    // const pageCount = Math.ceil(rows.length / rowsPerPage)

    // const offset = currentPage * rowsPerPage
    // const paginatedRows = rows?.slice(offset, offset + rowsPerPage) || []

    // const handlePageChange = ({ selected }) => {
    //     setCurrentPage(selected)
    // }
    const dispatch = useDispatch()

    const handlePageChange = (event) => {
        const newOffset = (event.selected * rowsPerPage) % rows.length
        setRowOffset(newOffset)
        dispatch(setListInitialState())
        dispatch(setSelectedInitialState())
    }
    // const [currentPage, setCurrentPage] = useState(0)

    return (
        <>
            <button onClick={() => setSightingsFilter(!sightingsFilter)}>
                With Sightings
            </button>
            <Rows currentRows={currentRows} />
            <ReactPaginate
                pageCount={Math.ceil(rows.length / rowsPerPage)}
                pageRangeDisplayed={5}
                marginPagesDisplayed={1}
                onPageChange={handlePageChange}
                // forcePage={currentPage}
                containerClassName={'pagination'}
                activeClassName={'active'}
                pageClassName={'page-item'}
                pageLinkClassName={'page-link'}
                previousClassName={'page-item'}
                previousLinkClassName={'page-link'}
                nextClassName={'page-item'}
                nextLinkClassName={'page-link'}
                breakClassName={'page-item'}
                breakLinkClassName={'page-link'}
            />
        </>
    )
}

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
    } = useGetSightingsQuery(1) // userAuth.user.id   #######
    const [sightingsFilter, setSightingsFilter] = useState(false)

    const listSet = useSelector((state) => state.listPosition.value)
    // const selectedCard = useSelector((state) => state.selectedCard.value)
    const rowModulus = useWindowDimensions()

    if (birdsLoading || sightingsLoading) {
        return <div>Data Loading...</div>
    }
    // if (birdsError || sightingsError) {
    //     return <div>Data Error...</div>
    // }

    const rowBuilder = (birds, i, row) => {
        const newRow = []
        do {
            if (i < birds.length) {
                // birds[i].row = row;
                let sightingData = sightings.filter(
                    (sighting) => sighting.bird.id === birds[i].id
                )
                // if (sightingData.length) console.log(sightingData)
                newRow.push(
                    <Card
                        key={birds[i].id}
                        rowNum={row}
                        info={birds[i]}
                        sighting={sightingData}
                    />
                )
            } else {
                newRow.push(
                    <div
                        key={row + '' + i}
                        className="mx-auto my-2"
                        style={{ width: '17.5rem', height: '20.625rem' }}
                    ></div>
                )
            }
            i++
        } while (i % rowModulus !== 0)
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
    let filteredBirds = []
    if (sightingsFilter) {
        for (let c = 0; c < birds.length; c++) {
            // birds[i].row = row;
            let sightingData = sightings.filter(
                (sighting) => sighting.bird.id === birds[c].id
            )
            if (sightingData.length) {
                filteredBirds.push(birds[c])
            }
        }
    } else {
        filteredBirds = birds
    }
    let row = 0
    let rows = []
    let i = 0
    while (i < filteredBirds.length) {
        const [x, jsx] = rowBuilder(filteredBirds, i, row)
        rows.push(jsx)
        i = x

        row++
    }

    return <PaginatedRows rowsPerPage={3} rows={rows} />
}

export default BirdsPage
