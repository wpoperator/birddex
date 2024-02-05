import { useEffect } from 'react'
import { useState } from 'react'
import '../styles/CarouselCard.css'
import Card from './Card'

function Carousel(props) {
    const [current, setCurrent] = useState(0)
    const [autoPlay, setAutoPlay] = useState(true)
    let timeOut = null

    useEffect(() => {
        timeOut =
            autoPlay &&
            setTimeout(() => {
                slideRight()
            }, 5000)
    })

    const slideRight = () => {
        setCurrent(current === props.cards.length - 1 ? 0 : current + 1)
    }

    return (
        <div className="container" id='card_carousel'>
            <div
                className="carousel"
                onMouseEnter={() => {
                    setAutoPlay(false)
                    clearTimeout(timeOut)
                }}
                onMouseLeave={() => {
                    setAutoPlay(true)
                }}
            >
                <div className="carousel_wrapper">
                    {props.cards.map((card, index) => {
                        return (
                            <div
                                key={index}
                                className={
                                    index == current
                                        ? 'carousel-item active'
                                        : 'carousel-item'
                                }
                            >
                                <Card info={card} rowNum={-1} sighting={[]} />
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default Carousel
