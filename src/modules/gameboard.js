export default class Gameboard {
  constructor() {
    this.grid = Array.from({ length: 10 }, (_, rowIndex) =>
      Array.from({ length: 10 }, (_, columnIndex) => ({
        row: rowIndex,
        column: columnIndex,
        ship: null,
        state: null,
      })),
    );
    this.ships = [];
  }

  placeShip(coords, ship, direction) {
    if (coords.some((cell) => !Number.isInteger(cell))) {
      throw new TypeError("coords must be an integer");
    }
    if (coords.some((cell) => cell < 0 || cell > 9)) {
      throw new Error("coords are out of bounds");
    }

    const startCoord = coords;
    let endCoord = null;

    if (direction === "horizontal") {
      endCoord = [startCoord[0] + ship.length - 1, startCoord[1]];
    } else if (direction === "vertical") {
      endCoord = [startCoord[0], startCoord[1] + ship.length - 1];
    } else {
      throw new Error(
        "invalid value for direction, must be either horizontal or vertical",
      );
    }

    if (endCoord.some((cell) => cell > 9)) {
      throw new Error("coords are out of bounds");
    }

    const getIntegersBetween = (startNumber, endNumber) => {
      const count = endNumber - startNumber + 1;

      return Array.from(
        { length: count },
        (_, stepIndex) => startNumber + stepIndex,
      );
    };

    const xRange = getIntegersBetween(startCoord[0], endCoord[0]);
    const yRange = getIntegersBetween(startCoord[1], endCoord[1]);

    let cellsOccupied = true;
    for (const x of xRange) {
      for (const y of yRange) {
        if (this.grid[y][x].ship == null) {
          cellsOccupied = false;
        } else {
          throw new Error("overlapping placement");
        }
      }
    }

    if (!cellsOccupied) {
      for (const x of xRange) {
        for (const y of yRange) {
          this.grid[y][x].ship = ship;
        }
      }
    }

    this.ships.push(ship);
  }

  receiveAttack(coords) {
    const cell = this.grid[coords[1]][coords[0]];
    if (cell.ship !== null) {
      cell.ship.hit();
      cell.state = "hit";
      cell.ship.isSunk();
    } else {
      cell.state = "miss";
    }
  }

  allShipsSunk() {
    return this.ships.every((ship) => ship.isSunk());
  }
}
