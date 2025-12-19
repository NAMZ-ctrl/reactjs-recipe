// the recipe components

function Recipe() {
  const moreinfo = {
    Total: "Approximately 10 minutes",
    Preparation: "5 minutes",
    Cooking: "5 minutes",
  };

  return (
    <>
      <div className="flex flex-col gap-4">
        <h1 className="text-5xl">Simple Omelette Recipe</h1>
        <p className="leading-7">
          An easy and quick dish, perfect for any meal. This classic omelette
          combines beaten eggs cooked to perfection, optionally filled with your
          choice of cheese, vegetables, or meats.
        </p>
        <div className="bg-rose-50 p-2.5">
          <h2 className="text-rose-800 font-bold text-2xl">Preparation time</h2>
          <ul className="list-disc p-5">
            {Object.entries(moreinfo).map(([key, value], i) => {
              return (
                <li key={i} className="mb-3">
                  <span className="font-bold">{key}</span>: {value}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}

export default Recipe;
