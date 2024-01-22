import { useEffect } from 'react'
import { useState } from 'react'
import './CarouselCard.css'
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

    const slideLeft = () => {
        setCurrent(current === 0 ? props.cards.length - 1 : current - 1)
    }
    console.log(current)

    return (
        <div className="container">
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
                            /* (condition) ? true : false */
                            <div
                                key={index}
                                className={
                                    index == current
                                        ? 'carousel-item active'
                                        : 'carousel-item'
                                }
                            >
                                <Card info={card} />
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default Carousel
