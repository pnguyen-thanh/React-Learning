import { useState } from "react"
import { IngredientsList } from "./IngredientsList.jsx"
import { getRecipeFromHuggingFace } from "../../ai.js"
import { HugRecipe } from "./HugRecipe.jsx"

export const Main = () => {

    const [ingredients, setIngredients] = useState([])
    const [recipe, setRecipe] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState("")
    
    const handleSubmit = (formData) => {
        const ingredient = formData.get('ingredient')
        if (!ingredient) return
        setIngredients(preData => [...preData, ingredient])
    }

    async function getRecipe () {
        setIsLoading(true)
        setError("")

        try {
            const recipeMarkdown = await getRecipeFromHuggingFace(ingredients)
            setRecipe(recipeMarkdown)
        } catch (err) {
            setError(err.message)
        } finally {
            setIsLoading(false)
        }
    }

    
return (
    <main className="flex flex-col items-center bg-[#FAFAF8] min-h-screen w-full px-4 py-10 sm:px-6 md:px-10 lg:px-16 xl:px-24">

        <form
        action={handleSubmit}
        className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full max-w-3xl"
        >
        <input
            className="border rounded-sm border-[#D1D5DB] px-3 py-3 bg-white w-full min-w-0 flex-1"
            type="text"
            placeholder="e.g. orange"
            aria-label="Add Ingredient"
            name="ingredient"
        />

        <button className="cursor-pointer bg-black text-[#FAFAF8] px-6 py-3 rounded-sm whitespace-nowrap hover:bg-[#3f3f3f] w-full sm:w-auto">
            + Add ingredient
        </button>
        </form>

        {ingredients.length > 0 && (
            <IngredientsList
                ingredients={ingredients}
                getRecipe={getRecipe}
                isLoading={isLoading}
            />
        )}

        {error && <p className="w-full max-w-3xl mt-6 text-red-600" role="alert">{error}</p>}
        {recipe && <HugRecipe recipe={recipe}/>}
    </main>
)}   