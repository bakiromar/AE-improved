import type { JSX } from "react"

type NewGameButtonProps = {
    isGameOver: boolean
    onClick: () => void
}

export default function NewGameButton({ isGameOver, onClick }: NewGameButtonProps): JSX.Element | null {
    if (!isGameOver) return null

    return (
        <button className="new-game" onClick={onClick}>
            New Game
        </button>
    )
}

