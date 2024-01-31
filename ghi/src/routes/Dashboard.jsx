import Carousel from "../Components/Carousel"


function Dashboard() {

    const birds = [
        {
            id: 1,
            common_name: 'Black-bellied Whistling-Duck',
            sci_name: 'Dendrocygna autumnalis',
            conservation_status: 'Low Concern',
            image: 'https://images.unsplash.com/photo-1643650997626-0124dbb98261',
        },
        {
            id: 2,
            common_name: 'Black-Duck',
            sci_name: 'Dendrocygna autumnalis',
            conservation_status: 'Low Concern',
            image: 'https://images.unsplash.com/photo-1643650997626-0124dbb98261',
        },
        {
            id: 3,
            common_name: 'Black-bellied-Duck',
            sci_name: 'Dendrocygna autumnalis',
            conservation_status: 'Low Concern',
            image: 'https://images.unsplash.com/photo-1643650997626-0124dbb98261',
        },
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
