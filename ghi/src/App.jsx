// This makes VSCode check types as if you are using TypeScript
//@ts-check
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import ErrorNotification from './Components/ErrorNotification'
import Construct from './Components/Construct'
import './App.css'
import Nav from './Components/Nav.jsx'
import Landing from './routes/Landing.jsx'
import Dashboard from './routes/Dashboard.jsx'
import Birds from './routes/Birds.jsx'
import Accordion from './Components/Accordion'

// All your environment variables in vite are in this object
console.table(import.meta.env)

// When using environment variables, you should do a check to see if
// they are defined or not and throw an appropriate error message
const API_HOST = import.meta.env.VITE_API_HOST

if (!API_HOST) {
    throw new Error('VITE_API_HOST is not defined')
}

let sightings = [
    {
        id: 1,
        date: '2024-01-22',
        location: 'Alice Wainwright Park',
        lat: 25.7483317,
        lng: -80.2064008,
        image: 'https://images.unsplash.com/photo-1677088441517-4ee9e91d84a2',
        user: {
            id: 1,
            email: 'user1@example.com',
            first_name: 'Emily',
            last_name: 'Johnson',
            location: 'Miami, FL',
            lat: 25.7616798,
            lng: -80.1917902,
        },
        bird: {
            id: 141,
            common_name: 'White Ibis',
            sci_name: 'Eudocimus albus',
            conservation_status: 'Low Concern',
            image: 'https://images.unsplash.com/photo-1502202758319-377d4fe4b6fa',
        },
    },
    {
        id: 2,
        date: '2024-01-24',
        location: 'Maurice A. Ferré Park',
        lat: 25.7843583,
        lng: -80.1871918,
        image: 'https://images.unsplash.com/photo-1679092026845-56313d1ba0d5',
        user: {
            id: 1,
            email: 'user1@example.com',
            first_name: 'Emily',
            last_name: 'Johnson',
            location: 'Miami, FL',
            lat: 25.7616798,
            lng: -80.1917902,
        },
        bird: {
            id: 131,
            common_name: 'Brown Pelican',
            sci_name: 'Pelecanus occidentalis',
            conservation_status: 'Low Concern',
            image: 'https://images.unsplash.com/photo-1517516745392-000dfd0d26c1',
        },
    },
]

/**
 * This is an example of using JSDOC to define types for your component
 * @typedef {{module: number, week: number, day: number, min: number, hour: number}} LaunchInfo
 * @typedef {{launch_details: LaunchInfo, message?: string}} LaunchData
 *
 * @returns {React.ReactNode}
 */
function App() {
    return (
        <BrowserRouter>
            <Nav />
            <div className="container">
                <Routes>
                    <Route path="/" element={<Landing />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/birds" element={<Birds />} />
                    <Route
                        path="/testing"
                        element={<Accordion info={sightings} />}
                    />
                </Routes>
            </div>
        </BrowserRouter>
    )
}

export default App
