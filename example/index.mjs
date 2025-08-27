import { sendResponse } from "./responses/index.mjs";

const pokemons = [
  { name: "Charmander", type: "Fire" },
  { name: "Bulbasaur", type: "grass" },
  { name: "Squirtle", type: "water" },
];

export const handler = async (event) => {
  console.log("EVENT:", event);

  //   const response = sendResponse(200, pokemons);
  //   return response;

  // Ovan kod är samma som nedan
  return sendResponse(200, pokemons);
};
