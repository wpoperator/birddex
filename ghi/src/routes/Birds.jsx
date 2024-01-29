import Card from "../Components/Card"
// import List from "./List"
// import { Counter } from "../features/counter/Counter"
// import { Name } from "../features/name/Name"
// import { useState } from "react"
// import Carousel from "../Components/Carousel"
import { useSelector, useDispatch } from 'react-redux';
import { useGetBirdsQuery } from '../Components/birds/birds'
import {Provider} from 'react-redux';

function Board() {
    const birds = useGetBirdsQuery();
    const dispatch = useDispatch();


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



    // const cards = [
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
    //     },
    //     {
    //         id: 3,
    //         common_name: "Hawk",
    //         image: "",
    //         scientific_name: "",
    //         region: "",
    //         status: ""
    //     },
    //     {
    //         id: 4,
    //         common_name: "Parrot",
    //         image: "",
    //         scientific_name: "",
    //         region: "",
    //         status: ""
    //     },
    //     {
    //         id: 5,
    //         common_name: "Seagull",
    //         image: "",
    //         scientific_name: "",
    //         region: "",
    //         status: ""
    //     },
    //     {
    //         id: 6,
    //         common_name: "Owl",
    //         image: "",
    //         scientific_name: "",
    //         region: "",
    //         status: ""
    //     },
    //     {
    //         id: 7,
    //         common_name: "Goose",
    //         image: "",
    //         scientific_name: "",
    //         region: "",
    //         status: ""
    //     },
    //     {
    //         id: 8,
    //         common_name: "Canary",
    //         image: "",
    //         scientific_name: "",
    //         region: "",
    //         status: ""
    //     },
    //     {
    //         id: 9,
    //         common_name: "Finch",
    //         image: "",
    //         scientific_name: "",
    //         region: "",
    //         status: ""
    //     }

    // ]


    // const rowBuilder = (cards, i, row, listPos) => {
    //     const newRow = [];
    //     do {
    //         if (i<cards.length) {
    //             cards[i].row = row;
    //             newRow.push((<Card key={cards[i].id} rowNum={row} card={cards[i]} onClick={
    //                 (e, listPos) => {
    //                     e.preventDefault();
    //                     console.log(listPos)
    //                     console.log(row)
    //                     listPos ?
    //                         setListPosition(row) :
    //                         setListPosition(-1)
    //                     }}
    //                 />)
    //             );
    //         } else {
    //             newRow.push((<div key={row + '' + i} className="col"></div>));
    //         }
    //         i++;
    //     } while (i % 4 !== 0)
    //     return [i, (
    //       <div className="container" key={"row"+row}>
    //         <div className="row">
    //           {newRow}
    //         </div>
    //         {listPos !== row ? null : (
    //           <div>
    //             <List listItems={listItems}/>
    //           </div>)}
    //       </div>
    //     )]
    // }
    // let row = 0;
    // let rows = [];
    // let i = 0;
    // while (i < cards.length) {
    //     const [x, jsx] = rowBuilder(cards, i, row, listPos);
    //     rows.push(jsx);
    //     i = x;

    //     row++;
    // }
    return (
        <>
            <div className="container row">
                { console.log(birds) }
                {/* <Counter className="col" />
                <Name className="col"/> */}
            </div>
            {/* <button onClick={() => setListPosition(-1)}>Switch</button>
              {rows} */}
        </>
    )
}

export default Board;
