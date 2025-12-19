function Nutrition() {
  const nutri = {
    Calories: "277kcal",
    Carbs: "0g",
    Protein: "20g",
    Fat: "22g",
  };

  return (
    <>
      <div className="flex flex-col gap-3 mt-6">
          <h2 className="font-bold text-brown-800 text-3xl">Nutrition</h2>
          <p>
            The table below shows nutritional values per serving without the
            additional fillings.
          </p>
          <table className="border-collapse border-b-2 w-full border-stone-150">
            {Object.entries(nutri).map(([key, value]) => {
              return (
                <tr>
                  <td className="border-collapse border-b-2 border-stone-150">{key}</td>
                  <td className="border-collapse border-b-2 border-stone-150 text-brown-800 font-bold">{value}</td>
                </tr>
              );
            })}
          </table>
      </div>
    </>
  );
}

export default Nutrition;
