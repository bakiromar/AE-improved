import { clsx } from "clsx"
import type { JSX } from "react"

type KeyboardProps = {
    currentWord: string
    guessedLetters: string[]
    isGameOver: boolean
    onLetterClick: (letter: string) => void
}

export default function Keyboard({
    currentWord,
    guessedLetters,
    isGameOver,
    onLetterClick
}: KeyboardProps): JSX.Element {
    const alphabet = "abcdefghijklmnopqrstuvwxyz"

    const keyboardElements: JSX.Element[] = alphabet.split("").map((letter: string):JSX.Element => {
        const isGuessed: boolean = guessedLetters.includes(letter)
        const isCorrect: boolean = isGuessed && currentWord.includes(letter)
        const isWrong: boolean = isGuessed && !currentWord.includes(letter)

        const className: string = clsx({
            correct: isCorrect,
            wrong: isWrong
        })

        return (
            <button
                className={className}
                key={letter}
                disabled={isGameOver || isGuessed}
                aria-disabled={isGuessed}
                aria-label={`Letter ${letter}`}
                onClick={() => onLetterClick(letter)}
            >
                {letter.toUpperCase()}
            </button>
        )
    })

    return <section className="keyboard">{keyboardElements}</section>
}

