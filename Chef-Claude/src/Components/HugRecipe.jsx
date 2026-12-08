import ReactMarkdown from 'react-markdown'

export const HugRecipe = ({recipe}) => {
    return (
        <section className="w-full max-w-3xl mt-10 sm:mt-14">

            <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-[#141413]">
                Suggested Recipe:
            </h2>

            <ReactMarkdown>{recipe}</ReactMarkdown>
        </section>
    )
}