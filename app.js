const recipes = [
  {
    title: "Pasta con tomate",
    ingredients: ["Pasta", "Tomate", "Aceite de oliva"],
    steps: ["Cuece la pasta según las instrucciones del paquete.", "Calienta el tomate con un poco de aceite.", "Mezcla la salsa con la pasta."]
  },
  {
    title: "Tortilla de patata sencilla",
    ingredients: ["Patata", "Huevo", "Aceite de oliva"],
    steps: ["Corta la patata en láminas finas.", "Cocina la patata en una sartén hasta que esté tierna.", "Añade el huevo batido y cocina la tortilla por ambos lados."]
  },
  {
    title: "Ensalada de tomate y queso",
    ingredients: ["Tomate", "Queso", "Aceite de oliva"],
    steps: ["Corta el tomate y el queso.", "Colócalos en un plato.", "Aliña con aceite de oliva."]
  }
];

const recipeList = document.querySelector("#recipe-list");
const ingredientInput = document.querySelector("#ingredient");
const clearSearchButton = document.querySelector("#clear-search");
const searchStatus = document.querySelector("#search-status");

function renderRecipes(recipesToShow) {
  const resultCount = recipesToShow.length;
  const recipeLabel = resultCount === 1 ? "receta disponible" : "recetas disponibles";
  searchStatus.textContent = resultCount === 0
    ? "No se encontraron recetas para ese ingrediente."
    : `${resultCount} ${recipeLabel}.`;

  if (recipesToShow.length === 0) {
    recipeList.replaceChildren();
    return;
  }

  const recipeCards = recipesToShow.map((recipe) => {
    const card = document.createElement("article");
    const title = document.createElement("h3");
    title.textContent = recipe.title;

    const ingredientsHeading = document.createElement("h4");
    ingredientsHeading.textContent = "Ingredientes";
    const ingredientsList = document.createElement("ul");
    recipe.ingredients.forEach((ingredient) => {
      const item = document.createElement("li");
      item.textContent = ingredient;
      ingredientsList.append(item);
    });

    const stepsHeading = document.createElement("h4");
    stepsHeading.textContent = "Preparación";
    const stepsList = document.createElement("ol");
    recipe.steps.forEach((step) => {
      const item = document.createElement("li");
      item.textContent = step;
      stepsList.append(item);
    });

    card.append(title, ingredientsHeading, ingredientsList, stepsHeading, stepsList);
    return card;
  });

  recipeList.replaceChildren(...recipeCards);
}

function filterRecipes() {
  const queries = ingredientInput.value
    .toLocaleLowerCase("es")
    .split(",")
    .map((query) => query.trim())
    .filter(Boolean);

  const matchingRecipes = recipes.filter((recipe) =>
    queries.every((query) =>
      recipe.ingredients.some((ingredient) =>
        ingredient.toLocaleLowerCase("es").includes(query)
      )
    )
  );

  renderRecipes(matchingRecipes);
}

ingredientInput.addEventListener("input", filterRecipes);
clearSearchButton.addEventListener("click", () => {
  ingredientInput.value = "";
  filterRecipes();
  ingredientInput.focus();
});
renderRecipes(recipes);
