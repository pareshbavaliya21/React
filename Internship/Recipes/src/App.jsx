import "./App.css";
import AllRecipesPage from "./Componets/AllRecipesPage";
import SearchBar from "./Componets/SearchBar";
import SingleRecipePage from "./Componets/SingleRecipesPage";

function App() {
  return (
    <div>
      <h1>Recipe App</h1>
      {/* <AllRecipesPage /> */}
      <SearchBar />
      <SingleRecipePage />
    </div>
  );
}
export default App;
