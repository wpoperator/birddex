import { useState } from 'react'
import {
    useAddSightingMutation,
    useGetTokenQuery,
} from '../Components/api/birddexApi.js'

function SightingForm(birdInfo) {
    const { data: user } = useGetTokenQuery()

    const [addSighting] = useAddSightingMutation()
    //set state for form fields
    const [formData, setFormData] = useState({
        date: '',
        location: '',
        image: birdInfo.birdInfo.image,
    })

    // useEffect close the modal???
    //useEffect(() => {}, [addSighting])

    const formatDate = (date) => {
        const isoString = new Date(date).toISOString()
        return isoString.split('T')[0]
    }
    // login or signup according to the form used
    const handleSubmit = (e) => {
        e.preventDefault()
        addSighting({
            userId: user.user.id,
            info: {
                bird_id: birdInfo.birdInfo.id,
                date: formatDate(formData.date),
                location: formData.location,
                image: formData.image,
            },
        })
    }

    // update form data
    const handleChange = (e) => {
        const value = e.target.value
        const inputName = e.target.name
        setFormData({
            ...formData,
            [inputName]: value,
        })
    }

    return (
        <div className="row">
            <div className="offset-1 col-10">
                <div className="shadow p-4 mt-4 mb-4">
                    <form onSubmit={handleSubmit} id="create-sighting-form">
                        <div className="form-floating mb-3">
                            <input
                                onChange={handleChange}
                                value={formData.date}
                                placeholder="Date"
                                required
                                type="date"
                                name="date"
                                id="date"
                                className="form-control"
                            />
                            <label htmlFor="date">Date</label>
                        </div>
                        <div className="form-floating mb-3">
                            <input
                                onChange={handleChange}
                                value={formData.location}
                                placeholder="Location"
                                required
                                type="text"
                                name="location"
                                id="location"
                                className="form-control"
                            />
                            <label htmlFor="location">Location</label>
                        </div>
                        <div className="form-floating mb-3">
                            <input
                                onChange={handleChange}
                                value={formData.image}
                                placeholder="Image"
                                required
                                type="text"
                                name="image"
                                id="image"
                                className="form-control"
                            />
                            <label htmlFor="image">Image</label>
                        </div>
                        <div className="d-grid gap-2 col-12 mx-auto">
                            <button className="btn btn-success">
                                <b>+ Sighting</b>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default SightingForm
