export const Die = ({ value }) => {
    return (
        <button className="
            aspect-square w-full
            flex items-center justify-center
            rounded-xl bg-white
            text-3xl font-bold text-[#0B2434]
            shadow-md cursor-pointer
        ">
            {value}
        </button>
    )
}