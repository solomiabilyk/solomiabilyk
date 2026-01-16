import { useRef, useState } from 'react'
import classes from './hoverColorLetter.module.css'

export const HoverColorLetter = (props) => {
    const { letter, getLetterColor, defaultColor } = props
    const spanRef = useRef()
    const [isAnimating, setIsAnimating] = useState(false)

    const hoverHandler = () => {

        const color = getLetterColor()
        spanRef.current.style.setProperty('--color', color)
        spanRef.current.style.setProperty('--default-color', defaultColor)
        
        setIsAnimating(true)
    }

    const onAnimationEnd = () => {
        setIsAnimating(false)
    }

    return (
        <span
            ref={spanRef}
            className={`${classes.letter} ${isAnimating ? classes.anim_color : ''}`}
            style={{ '--default-color': defaultColor}}
            onMouseEnter={hoverHandler}
            onAnimationEnd={onAnimationEnd}
        >
            {letter === " " ? "\u00A0" : letter}
        </span>
    )
}