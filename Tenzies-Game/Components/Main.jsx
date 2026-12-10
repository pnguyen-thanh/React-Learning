import { Die } from "./Die.jsx"
import { useState } from "react"

export const Main = () => {

    const generateAllNewDices = () => {
        return new Array(10)
            .fill(0)
            .map(() => Math.ceil(Math.random() * 6))
    }

    const [dice, setDice] = useState(generateAllNewDices)

    const rollDice = () => {
        setDice(generateAllNewDices())
    }

    return (
        <main className="h-screen w-full bg-[#0B2434] flex p-8">
            <div className="
                flex-1 flex flex-col items-center justify-center
                rounded-xl bg-[#f5f5f5] p-6 gap-8
            ">

                <div className="
                    grid
                    grid-cols-[repeat(2,4rem)]
                    sm:grid-cols-[repeat(3,5rem)]
                    md:grid-cols-[repeat(5,6rem)]
                    justify-center content-center
                    gap-3 sm:gap-4
                ">
                    {dice.map((value, i) => (
                        <Die key={i} value={value} />
                    ))}
                </div>

                <button
                    onClick={rollDice}
                    className="
                        rounded-lg bg-[#59E391]
                        px-10 py-3
                        text-xl font-bold text-[#0B2434]
                        hover:bg-[#42d77e]
                        active:scale-95 cursor-pointer
                    "
                >
                    ROLL
                </button>

            </div>
        </main>
    )
}