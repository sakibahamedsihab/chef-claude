import { useState } from "react";

function Main() {
  const [ingredients, setIngredients] = useState([]);
  const liItems = ingredients.map((ingredient) => {
    return (
      <li className="text-2xl" key={ingredient}>
        {ingredient}
      </li>
    );
  });
  function handleSubmit(formData) {
    const newIngredient = formData.get("ingredient");
    console.log(newIngredient);
    setIngredients((prev) => [...prev, newIngredient]);
  }

  return (
    <main className="py-8 px-12">
      <div className="py-8 px-12 space-y-5">
        <form action={handleSubmit} className="flex gap-3 justify-center grow">
          <input
            className="border border-[#D1D5DB] rounded-sm py-4 px-5 grow min-w-38 max-w-100"
            type="text"
            placeholder="e.g oregano"
            aria-label="Add ingredient"
            name="ingredient"
          />
          <button className="py-2 px-4 bg-black text-white font-semibold rounded-sm">
            Add ingredient
          </button>
        </form>
        {ingredients.length > 0 && (
          <div className="flex flex-col gap-5">
            <h1 className="text-4xl font-semibold">Ingredients on hand:</h1>
            <ul className="list-disc pl-12 marker:text-gray-400">{liItems}</ul>
            {ingredients.length >= 3 && (
              <div className="bg-[#F0EFEB] py-7 px-10 flex justify-between items-center rounded-lg">
                <div className="space-y-3">
                  <h1 className="text-2xl">Ready for a recipe?</h1>
                  <p>Generate a recipe from your list of ingredients.</p>
                </div>
                <div>
                  <button className="py-2 px-4 bg-[#D17557] text-[#FAFAF8]">
                    Get a recipe
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

export default Main;
