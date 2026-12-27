import Gameboard from "./gameboard.js";
import Ship from "./ship.js";

// Public coordinates are [x, y]; grid cells are accessed as grid[y][x].
describe("Gameboard", () => {
  let gameboard;
  const cellAt = ([x, y]) => gameboard.grid[y][x];

  beforeEach(() => {
    gameboard = new Gameboard();
  });

  test("creates a 10 by 10 grid", () => {
    expect(gameboard.grid).toHaveLength(10);
    expect(gameboard.grid.every((row) => row.length === 10)).toBe(true);
  });

  test("records hit and miss states", () => {
    const ship = new Ship(2);
    gameboard.grid[0][0].ship = ship;
    gameboard.receiveAttack([0, 0]);
    gameboard.receiveAttack([2, 0]);

    expect(cellAt([0, 0]).state).toBe("hit");
    expect(cellAt([2, 0]).state).toBe("miss");
  });

  test("places a ship horizontally using [x, y] coordinates", () => {
    const ship = new Ship(2);
    gameboard.placeShip([2, 3], ship, "horizontal");

    gameboard.receiveAttack([3, 3]);

    expect(ship.coords).toEqual([
      [2, 3],
      [3, 3],
    ]);
    expect(ship.startCoord).toEqual([2, 3]);
    expect(ship.endCoord).toEqual([3, 3]);
    expect(ship.hits).toBe(1);
    expect(cellAt([2, 3]).ship).toBe(ship);
    expect(cellAt([3, 3]).state).toBe("hit");
    expect(cellAt([4, 3]).ship).toBeNull();
  });

  test("places a ship vertically using [x, y] coordinates", () => {
    const ship = new Ship(2);
    gameboard.placeShip([2, 3], ship, "vertical");

    expect(ship.coords).toEqual([
      [2, 3],
      [2, 4],
    ]);
    expect(ship.startCoord).toEqual([2, 3]);
    expect(ship.endCoord).toEqual([2, 4]);
    expect(cellAt([2, 3]).ship).toBe(ship);
    expect(cellAt([2, 4]).ship).toBe(ship);
    expect(cellAt([3, 3]).ship).toBeNull();
    expect(cellAt([3, 4]).ship).toBeNull();

    gameboard.receiveAttack([2, 4]);

    expect(ship.hits).toBe(1);
    expect(cellAt([2, 4]).state).toBe("hit");
  });

  test("rejects a placement that overlaps an existing ship", () => {
    const existingShip = new Ship(2);
    const overlappingShip = new Ship(3);
    gameboard.placeShip([2, 3], existingShip, "horizontal");

    expect(() =>
      gameboard.placeShip([2, 2], overlappingShip, "vertical"),
    ).toThrow();
    expect(cellAt([2, 3]).ship).toBe(existingShip);
    expect(cellAt([2, 2]).ship).toBeNull();
    expect(cellAt([2, 4]).ship).toBeNull();
    expect(overlappingShip.coords).toEqual([]);
    expect(overlappingShip.startCoord).toBeNull();
    expect(overlappingShip.endCoord).toBeNull();
  });

  test("records a missed attack", () => {
    gameboard.receiveAttack([4, 6]);

    expect(cellAt([4, 6]).state).toBe("miss");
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
