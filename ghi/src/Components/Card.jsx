
function Card(props) {
console.log(props)
    return (
        <div className="card" style={{ width: '18rem' }}>
            <img src={props.info.image} className="card-img-top" alt="..." />
            <div className="card-body">
                <h5 className="card-title">{props.info.common_name}</h5>
                <p className="card-text">{props.info.description}</p>
            </div>
            <ul className="list-group list-group-flush">
                <li className="list-group-item">{props.info.scientific_name}</li>
                <li className="list-group-item">{props.info.region}</li>
                <li className="list-group-item">{props.info.status}</li>
            </ul>
            <div className="card-body">
                <a href="#" className="card-link">
                    Add Sighting
                </a>
                <a href="#" className="card-link">
                    Show Sighting
                </a>
            </div>
        </div>
    )


}

export default Card
