import { HoverColorLetter } from './hoverColorLetter';
import classes from './hoverColorLetters.module.css'

let indexColor = 0;

export const HoverColorLetters = (props) => {
    const { text, defaultColor, colors } = props

    const getLetterColor = () => {
        const color = colors[indexColor]
        indexColor = (indexColor + 1) % colors.length;
        return color
    }

    const words = text.split(' ');

    return (
        <div className={classes.container}>
            {words.map((word, wordIndex) => (
                <span key={wordIndex} className={classes.word}>
                    {word.split('').map((letter, letterIndex) => (
                        <HoverColorLetter
                            key={`${letter}-${letterIndex}`}
                            letter={letter}
                            getLetterColor={getLetterColor}
                            defaultColor={defaultColor}
                        />
                    ))}
                    {wordIndex < words.length - 1 && <span className={classes.spacer}>&nbsp;</span>}
                </span>
            ))}
        </div>
    );
}