import { Die } from "./Die.jsx"
import { useState } from "react"
import { nanoid } from "nanoid"
import Confetti from "react-confetti"

export const Main = () => {

    const generateAllNewDices = () => {
        return new Array(10)
            .fill(0)
            .map(() => ({
                value: Math.ceil(Math.random() * 6),
                isHeld: false,
                id: nanoid()
            }))
    }

    const [dice, setDice] = useState(generateAllNewDices)

    const gameWon = dice.every(die => die.isHeld) &&
        dice.every(die => die.value === dice[0].value)


    const handleClick = (id) => {
    setDice(oldDice =>
        oldDice.map(diceObj =>
            diceObj.id === id
                ? { ...diceObj, isHeld: !diceObj.isHeld }
                : diceObj
        )
        )
    }

    const rollDice = () => {
        if (gameWon) {
           setDice(generateAllNewDices) 
        } else {
            setDice(oldDice =>
                oldDice.map(diceObj =>
                    diceObj.isHeld
                        ? diceObj
                        : { ...diceObj, value: Math.ceil(Math.random() * 6) }
                )
            )
        }
    }

    return (
        <main className="h-screen w-full bg-[#0B2434] flex p-8">
            {gameWon && <Confetti />}
            <div className="
                flex-1 flex flex-col items-center justify-center
                rounded-xl bg-[#f5f5f5] p-6 gap-8
                ">
                <h1 className="text-6xl font-bold">Tenzies</h1>
                <p>
                    Roll until all dice are the same. Click each die to freeze it at its current value between rolls.
                </p>

                <div className="
                    grid
                    grid-cols-[repeat(2,4rem)]
                    sm:grid-cols-[repeat(3,5rem)]
                    md:grid-cols-[repeat(5,6rem)]
                    justify-center content-center
                    gap-3 sm:gap-4
                ">
                    {dice.map(({value, id, isHeld}) => (
                        <Die handleClick={handleClick} isHeld={isHeld} key={id} id={id} value={value} />
                    ))}
                </div>

                <button
                    onClick={rollDice}
                    className="
                        text-white
                        rounded-lg bg-[#5035FF]
                        px-10 py-3
                        text-xl font-bold text-[#0B2434]
                        hover:bg-[#3415fd]
                        active:scale-95 cursor-pointer
                    "
                >
                    {gameWon ? "NEW GAME" : "ROLL"}
                </button>

            </div>
        </main>
    )
}