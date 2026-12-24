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
    const axisIndex = direction === "horizontal" ? 0 : 1;
    const startCoord = coords;
    const endCoord = startCoord[axisIndex] + ship.length - 1;

    if (startCoord[0] < 0 || startCoord[1] < 0) {
      throw new Error("start coordinates out of bounds");
    }
    if (endCoord[0] > 9 || endCoord[1] > 9) {
      throw new Error("end coordinates out of bounds");
    }

    const getIntegersBetween = (startNumber, endNumber) => {
      const count = endNumber - startNumber + 1;

      return Array.from(
        { length: count },
        (_, stepIndex) => startNumber + stepIndex,
      );
    };

    const rowRange = getIntegersBetween(startCoord[0], endCoord[1]);
    const columnRange = getIntegersBetween(startCoord[1], endCoord[1]);

    let cellsOccupied = true;
    for (const row of rowRange) {
      for (const column of columnRange) {
        if (this.grid[column][row].ship == null) {
          cellsOccupied = false;
          break;
        }
      }
    }

    if (cellsOccupied) {
      for (const row of rowRange) {
        for (const column of columnRange) {
          this.grid[column][row].ship = ship;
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
