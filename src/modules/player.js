import Gameboard from "./gameboard";

export default class Player {
  constructor(
    type = "computer",
    name = type === "computer" ? "Computer" : undefined,
  ) {
    if (type === "player && !name") {
      throw new TypeError("A name is required for a human player");
    }

    this.type = type;
    this.gameboard = new Gameboard();
    this.name = name;
  }
}
