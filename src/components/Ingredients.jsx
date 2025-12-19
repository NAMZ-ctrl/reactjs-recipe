function Ingredients() {
  const ingredients = {
    1: "2-3 large eggs",
    2: "Salt, to taste",
    3: "Pepper, to taste",
    4: "1 tablespoon of butter or oil",
    5: "Optional fillings: cheese, diced vegetables, cooked meats, herbs",
  };

  return (
    <>
      <div className="mt-4">
          <h2 className="text-brown-800 text-3xl font-bold">Ingredients</h2>
          <ul className="list-disc p-5">
            {Object.entries(ingredients).map(([key, value]) => {
              return (
                <li key={key} className="mb-4">
                  {value}
                </li>
              );
            })}
          </ul>
          <hr />
      </div>
    </>
  );
}

export default Ingredients;
