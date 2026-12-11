export const Die = ({ value, handleClick, id, isHeld }) => {
    return (
        <button
            style={{
                backgroundColor: isHeld ? "#59E391" : "white"
            }}
            onClick={() => handleClick(id)}
            className="
                aspect-square w-full
                flex items-center justify-center
                rounded-xl
                text-3xl font-bold text-[#0B2434]
                shadow-md cursor-pointer
            "
        >
            {value}
        </button>
    )
}