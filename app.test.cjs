const { strictEqual, deepStrictEqual } = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");
const { runInNewContext } = require("node:vm");

test("filtra por ingrediente aunque la búsqueda sea parcial y tenga espacios y mayúsculas", () => {
  const elements = {
    "#ingredient": {
      value: "",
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

  const input = elements["#ingredient"];
  input.value = "  ToM  ";
  input.input();

  const titles = elements["#recipe-list"].cards.map(
    (card) => card.children[0].textContent
  );
  deepStrictEqual(titles, ["Pasta con tomate", "Ensalada de tomate y queso"]);
  strictEqual(elements["#search-status"].textContent, "2 recetas disponibles.");
});
