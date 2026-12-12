const { strictEqual, deepStrictEqual } = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");
const { runInNewContext } = require("node:vm");

function loadApp() {
  const elements = {
    "#ingredient": {
      value: "",
      focused: false,
      addEventListener(event, listener) {
        this[event] = listener;
      },
      focus() {
        this.focused = true;
      }
    },
    "#clear-search": {
      addEventListener(event, listener) {
        this[event] = listener;
      }
    },
    "#recipe-list": {
      replaceChildren(...cards) {
        this.cards = cards;
      }
    },
    "#search-status": {}
  };

  const document = {
    querySelector(selector) {
      return elements[selector];
    },
    createElement() {
      return {
        children: [],
        append(...children) {
          this.children.push(...children);
        }
      };
    }
  };

  const source = readFileSync(join(__dirname, "app.js"), "utf8");
  runInNewContext(source, { document }, { filename: "app.js" });
  return elements;
}

test("filtra por ingrediente aunque la búsqueda sea parcial y tenga espacios y mayúsculas", () => {
  const elements = loadApp();
  const input = elements["#ingredient"];
  input.value = "  ToM  ";
  input.input();

  const titles = elements["#recipe-list"].cards.map(
    (card) => card.children[0].textContent
  );
  deepStrictEqual(titles, ["Pasta con tomate", "Ensalada de tomate y queso"]);
  strictEqual(elements["#search-status"].textContent, "2 recetas disponibles.");
});

test("muestra un mensaje cuando ningún ingrediente coincide", () => {
  const elements = loadApp();
  const input = elements["#ingredient"];
  input.value = "chocolate";
  input.input();

  strictEqual(elements["#recipe-list"].cards.length, 0);
  strictEqual(
    elements["#search-status"].textContent,
    "No se encontraron recetas para ese ingrediente."
  );
});

test("vuelve a mostrar todas las recetas al borrar la búsqueda", () => {
  const elements = loadApp();
  const input = elements["#ingredient"];
  const recipeList = elements["#recipe-list"];

  input.value = "chocolate";
  input.input();
  strictEqual(recipeList.cards.length, 0);

  input.value = "";
  input.input();
  strictEqual(recipeList.cards.length, 3);
  strictEqual(elements["#search-status"].textContent, "3 recetas disponibles.");
});

test("muestra solo las recetas que contienen todos los ingredientes buscados", () => {
  const elements = loadApp();
  const input = elements["#ingredient"];
  input.value = "tomate, queso";
  input.input();

  const titles = elements["#recipe-list"].cards.map(
    (card) => card.children[0].textContent
  );
  deepStrictEqual(titles, ["Ensalada de tomate y queso"]);
  strictEqual(elements["#search-status"].textContent, "1 receta disponible.");
});

test("el botón limpia la búsqueda, restaura las recetas y devuelve el foco", () => {
  const elements = loadApp();
  const input = elements["#ingredient"];
  const button = elements["#clear-search"];
  const recipeList = elements["#recipe-list"];

  input.value = "tomate, queso";
  input.input();
  strictEqual(recipeList.cards.length, 1);

  button.click();

  strictEqual(input.value, "");
  strictEqual(recipeList.cards.length, 3);
  strictEqual(elements["#search-status"].textContent, "3 recetas disponibles.");
  strictEqual(input.focused, true);
});
