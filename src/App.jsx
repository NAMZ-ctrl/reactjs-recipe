import Recipe from "./components/Recipe";
import Ingredients from "./components/Ingredients";
import Instructions from "./components/Insrtuctions";
import Nutrition from "./components/Nutrition";
import logo from "./assets/omelette.jpeg";


function App(){


  return <>
    <div>
      <img src={logo} alt="omelette" className="rounded-2xl mb-8"/>
    </div>
    <Recipe />
    <Ingredients />
    <Instructions />
    <Nutrition />
  </>
}

export default App;