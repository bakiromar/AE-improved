import type { JSX } from "react"

type AriaLiveStatusProps = {
    currentWord: string
    guessedLetters: string[]
    lastGuessedLetter?: string
    attemptsLeft: number
}

export default function AriaLiveStatus({
    currentWord,
    guessedLetters,
    lastGuessedLetter,
    attemptsLeft
}: AriaLiveStatusProps): JSX.Element {
    const hasGuess = typeof lastGuessedLetter === "string" && lastGuessedLetter.length > 0
    const isCorrect = hasGuess ? currentWord.includes(lastGuessedLetter) : false

    return (
        <section className="sr-only" aria-live="polite" role="status">
            {hasGuess && (
                <p>
                    {isCorrect
                        ? `Correct! The letter ${lastGuessedLetter} is in the word.`
                        : `Sorry, the letter ${lastGuessedLetter} is not in the word.`}{" "}
                    You have {attemptsLeft} attempts left.
                </p>
            )}
            <p>
                Current word:{" "}
                {currentWord
                    .split("")
                    .map((letter) => (guessedLetters.includes(letter) ? letter + "." : "blank."))
                    .join(" ")}
            </p>
        </section>
    )
}

