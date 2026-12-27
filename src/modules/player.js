import Gameboard from "./gameboard";
import Ship from "./ship";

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
    this.carrier = new Ship(5);
    this.battleship = new Ship(4);
    this.cruiser = new Ship(3);
    this.submarine = new Ship(3);
    this.destroyer = new Ship(2);
  }

  #randomizeShipPlacement(ship) {
    const direction = Math.random() < 0.5 ? "horizontal" : "vertical";
    let coords = [];
    switch (direction) {
      case "horizontal":
        coords = [
          Math.floor(Math.random() * (11 - ship.length)),
          Math.floor(Math.random() * 10),
        ];
        break;
      case "vertical":
        coords = [
          Math.floor(Math.random() * 10),
          Math.floor(Math.random() * (11 - ship.length)),
        ];
        break;
    }
    try {
      this.gameboard.placeShip(coords, ship, direction);
    } catch {
      this.#randomizeShipPlacement(ship);
    }
  }

  randomizeShipPlacements() {
    this.#randomizeShipPlacement(this.carrier);
    this.#randomizeShipPlacement(this.battleship);
    this.#randomizeShipPlacement(this.cruiser);
    this.#randomizeShipPlacement(this.submarine);
    this.#randomizeShipPlacement(this.destroyer);
  }
}
