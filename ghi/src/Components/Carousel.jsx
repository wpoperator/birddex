import Card from "./Card"

function Carousel(props) {
console.log(props)
return (
    <div
        id="carouselExampleInterval"
        className="carousel slide"
        data-bs-ride="carousel"
    >
        <div className="carousel-inner">
            {const active=(props.cards.pop()) => {
                return (
                    <div
                        className="carousel-item active"
                        key={card.id}
                        data-bs-interval="10000"
                    >
                        <Card info={card} />
                    </div>
                )
            }}
            {props.cards.map((card) => {
                return (
                    <div
                        className="carousel-item"
                        key={card.id}
                        data-bs-interval="2000"
                    >
                        <Card info={card} />
                    </div>
                )
            })}
        </div>
        <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleInterval"
            data-bs-slide="prev"
        >
            <span
                className="carousel-control-prev-icon"
                aria-hidden="true"
            ></span>
            <span className="visually-hidden">Previous</span>
        </button>
        <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleInterval"
            data-bs-slide="next"
        >
            <span
                className="carousel-control-next-icon"
                aria-hidden="true"
            ></span>
            <span className="visually-hidden">Next</span>
        </button>
    </div>
)
}

export default Carousel
