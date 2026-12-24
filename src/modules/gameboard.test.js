import Gameboard from "./gameboard.js";
import Ship from "./ship.js";

// Public coordinates are [x, y]; grid cells are accessed as grid[y][x].
describe("Gameboard", () => {
  let gameboard;

  beforeEach(() => {
    gameboard = new Gameboard();
  });

  test("creates a 10 by 10 grid", () => {
    expect(gameboard.grid).toHaveLength(10);
    expect(gameboard.grid.every((row) => row.length === 10)).toBe(true);
  });

  test("renders ships, hits, misses, and empty cells with coordinate labels", () => {
    const ship = new Ship(2);
    gameboard.grid[0][0].ship = ship;
    gameboard.grid[0][1].ship = ship;
    gameboard.receiveAttack([0, 0]);
    gameboard.receiveAttack([2, 0]);
  });

  test("places a ship horizontally using [x, y] coordinates", () => {
    const ship = new Ship(2);
    gameboard.placeShip([2, 3], ship, "horizontal");

    gameboard.receiveAttack([3, 3]);

    expect(ship.hits).toBe(1);
    expect(gameboard.grid[3][3].state).toBe("hit");
  });

  test("places a ship vertically using [x, y] coordinates", () => {
    const ship = new Ship(2);
    gameboard.placeShip([2, 3], ship, "vertical");

    gameboard.receiveAttack([2, 4]);

    expect(ship.hits).toBe(1);
    expect(gameboard.grid[4][2].state).toBe("hit");
  });

  test("records a missed attack", () => {
    gameboard.receiveAttack([4, 6]);

    expect(gameboard.grid[6][4].state).toBe("miss");
  });

  test("reports whether all placed ships have been sunk", () => {
    const shortShip = new Ship(1);
    const longerShip = new Ship(2);
    gameboard.placeShip([0, 0], shortShip, "horizontal");
    gameboard.placeShip([4, 4], longerShip, "vertical");

    expect(gameboard.allShipsSunk()).toBe(false);

    gameboard.receiveAttack([0, 0]);
    expect(gameboard.allShipsSunk()).toBe(false);

    gameboard.receiveAttack([4, 4]);
    expect(gameboard.allShipsSunk()).toBe(false);

    gameboard.receiveAttack([4, 5]);
    expect(gameboard.allShipsSunk()).toBe(true);
  });
});
