import { clsx } from "clsx"
import type { JSX } from "react"
import { getFarewellText } from "../utils"

type GameStatusProps = {
    isGameWon: boolean
    isGameLost: boolean
    isGameOver: boolean
    isLastGuessIncorrect: boolean
    wrongGuessCount: number
    languages: Array<{ name: string }>
}

export default function GameStatus({
    isGameWon,
    isGameLost,
    isGameOver,
    isLastGuessIncorrect,
    wrongGuessCount,
    languages
}: GameStatusProps): JSX.Element {
    const gameStatusClass: string = clsx("game-status", {
        won: isGameWon,
        lost: isGameLost,
        farewell: !isGameOver && isLastGuessIncorrect
    })

    function renderGameStatus() {
        if (!isGameOver && isLastGuessIncorrect) {
            const lostLanguage = languages[wrongGuessCount - 1]?.name
            return (
                <p className="farewell-message">{lostLanguage ? getFarewellText(lostLanguage) : null}</p>
            )
        }

        if (isGameWon) {
            return (
                <>
                    <h2>You win!</h2>
                    <p>Well done! 🎉</p>
                </>
            )
        }

        if (isGameLost) {
            return (
                <>
                    <h2>Game over!</h2>
                    <p>You lose! Better start learning Assembly 😭</p>
                </>
            )
        }

        return null
    }

    return (
        <section aria-live="polite" role="status" className={gameStatusClass}>
            {renderGameStatus()}
        </section>
    )
}

