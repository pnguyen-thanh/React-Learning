export const IngredientsList = ({ingredients, getRecipe, isLoading}) => {
    
    return (
        <section className="w-full max-w-3xl mt-8">

            <h2 className="mb-4 text-left text-2xl sm:text-3xl font-bold">
                Ingredients on hand:
            </h2>

            <ul className="text-left w-full list-disc list-inside wrap-break-word">
            {ingredients.map((ingredient, index) => (
                <li key={index} className="my-3 text-gray-600">
                {ingredient}
                </li>
            ))}
            </ul>

            {ingredients.length > 3 && (
            <div className="flex flex-col sm:flex-row items-start sm:items-center bg-[#F0EFEB] w-full justify-between gap-5 p-5 sm:p-6 md:p-8 mt-6 rounded-md">

                <div className="w-full min-w-0">
                    <p className="text-lg sm:text-xl text-[#141413] font-semibold mb-2">
                        Ready for a recipe?
                    </p>

                    <p className="text-sm text-[#6B7280]">
                        Generate a recipe from your list of ingredients.
                    </p>
                </div>

                <button 
                    onClick={getRecipe} 
                    disabled={isLoading}
                    className="w-full sm:w-auto shrink-0 text-[#FAFAF8] bg-[#D17557] px-8 py-3 rounded-md cursor-pointer hover:bg-[#d1491c] transition-colors disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isLoading ? "Generating..." : "Get a recipe"}
                </button>

            </div>
            )}
        </section>
    )
}