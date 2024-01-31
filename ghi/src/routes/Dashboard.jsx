import Carousel from "../Components/Carousel"


function Dashboard() {

    const birds = [
        {
            id: 1,
            common_name: "Blue jay",
            image: "",
            scientific_name: "",
            region: "",
            status: ""
        },
        {
            id: 2,
            common_name: "Eagle",
            image: "",
            scientific_name: "",
            region: "",
            status: ""
        },
        {
            id: 3,
            common_name: "Hawk",
            image: "",
            scientific_name: "",
            region: "",
            status: ""
        }
    ]
    return (
        <>

        <div style={{ marginTop: '30px', marginBottom: '90px' }}>
            <Carousel cards={birds}/>
        </div>
        </>
    )
}

export default Dashboard;
