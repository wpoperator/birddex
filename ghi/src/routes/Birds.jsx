import { useState, useEffect, useReducer, useCallback } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import ReactPaginate from 'react-paginate'
import Card from '../Components/Card'
import BirdsListAccordion from '../Components/BirdsListAccordion'
import {
    useGetBirdsQuery,
} from '../Components/api/birddexApi'
import useWindowDimensions from '../Components/windowDimensions/windowDimensions'
import { setListInitialState } from '../Components/listPosition/listPositionSlice'
import { setSelectedInitialState } from '../Components/selectedCard/selectedCardSlice'

function Rows({ currentRows }) {
    return <>{currentRows && currentRows.map((row) => row)}</>
}

function PaginatedRows({ rowsPerPage, rows, currentPage, setCurrentPage }) {
    // const [currentPage, setCurrentPage] = useState(0)
    const [rowOffset, setRowOffset] = useState(0)

    const endOffset = rowOffset + rowsPerPage
    const currentRows = rows.slice(rowOffset, endOffset)

    const dispatch = useDispatch()

    const handlePageChange = (event) => {
        const newOffset = (event.selected * rowsPerPage) % rows.length
        setRowOffset(newOffset)
        dispatch(setListInitialState())
        dispatch(setSelectedInitialState())
        setCurrentPage(event.selected)
    }

    return (
        <>
            <Rows currentRows={currentRows} />
            <div className={'d-flex justify-content-center py-5'}>
                <ReactPaginate
                    pageCount={Math.ceil(rows.length / rowsPerPage)}
                    pageRangeDisplayed={5}
                    marginPagesDisplayed={1}
                    onPageChange={handlePageChange}
                    forcePage={currentPage}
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
            </div>
        </>
    )
}

function BirdsPage() {
    // holds any active error message
    const [err, setErr] = useState(null)
    const [currentPage, setCurrentPage] = useState(0)
    // fetch Birds list
    const {
        data: birds,
        error: birdsError,
        isLoading: birdsLoading,
    } = useGetBirdsQuery()
    const listSet = useSelector((state) => state.listPosition.value)

    useEffect(()=> {
        if(!birdsLoading && birdsError) {
            setErr(birdsError)
        }
    }, [setErr, birdsError, birdsLoading])

    const rowModulus = useWindowDimensions()

    const [filterSightings, setFilterSightings] = useState(false)
    const [filterSearch, setFilterSearch] = useState('')

    if (birdsLoading) {
        return <div>Data Loading...</div>
    }

    const filterSightingsToggle = () => {
        setFilterSightings(!filterSightings)
        setCurrentPage(0)
    }
    function filterSearchChange(event) {
        setFilterSearch(event.target.value)
        setCurrentPage(0)
    }

    const rowBuilder = (birds, i, row) => {
        const newRow = []
        do {
            if (i < birds.length) {
                newRow.push(
                    <Card
                        key={birds[i].id}
                        rowNum={row}
                        info={birds[i]}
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
                            <BirdsListAccordion info={listSet.listItems} />
                        </>
                    )}
                </div>
            </div>,
        ]
    }
    let filteredBirds = [...birds]
    let c = 0
    if (filterSightings)
        filteredBirds.filter((bird) => bird.sightings.length > 0)
    while (c < filteredBirds.length) {
        let removedItem = false
            // sightingData = sightings.filter(
            //     (sighting) => sighting.bird.id === filteredBirds[c].id
            // )
            // if (sightingData.length === 0) {
            //     filteredBirds.splice(c, 1)
            //     removedItem = true
            // }
        // }
        if (
            !(
                filteredBirds[c].common_name
                    .toLowerCase()
                    .startsWith(filterSearch.toLowerCase()) ||
                filteredBirds[c].sci_name
                    .toLowerCase()
                    .startsWith(filterSearch.toLowerCase())
            )
        ) {
            filteredBirds.splice(c, 1)
            removedItem = true
        }

        if (!removedItem) {
            c++
        }
    }

    let row = 0
    let rows = []
    let cardIndex = 0
    while (cardIndex < filteredBirds.length) {
        const [endOfRow, jsx] = rowBuilder(filteredBirds, cardIndex, row)
        rows.push(jsx)
        cardIndex = endOfRow

        row++
    }
    return (
        <>
            <div id="title">
                <h1>Birddex</h1>
            </div>
            <button
                onClick={() => filterSightingsToggle()}
                className={
                    filterSightings ? 'btn btn-primary' : 'btn btn-secondary'
                }
            >
                With Sightings
            </button>
            <input
                type="text"
                onChange={filterSearchChange}
                className="search-bar"
            />
            <p>Results: {filteredBirds.length} birds</p>
            {err ? (
                <div
                    className={'alert alert-danger alert-dismissible'}
                    role="alert"
                >
                    {err}
                </div>
            ) : null}
            <PaginatedRows
                key={rows.length}
                rowsPerPage={3}
                rows={rows}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
            />
        </>
    )
}

export default BirdsPage
