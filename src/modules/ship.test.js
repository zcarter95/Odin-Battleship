import Ship from "./ship.js";

describe("Ship", () => {
  let ship;

  beforeEach(() => {
    ship = new Ship(3);
  });

  test("stores its length and starts with zero hits", () => {
    expect(ship.length).toBe(3);
    expect(ship.hits).toBe(0);
  });

  test("hit increments the hit count", () => {
    ship.hit();
    ship.hit();

    expect(ship.hits).toBe(2);
  });

  test("is not sunk before receiving enough hits", () => {
    ship.hit();
    ship.hit();

    expect(ship.isSunk()).toBe(false);
  });

  test("is sunk when its hits reach its length", () => {
    ship.hit();
    ship.hit();
    ship.hit();

    expect(ship.isSunk()).toBe(true);
  });

  test("a length-one ship sinks after one hit", () => {
    const shortShip = new Ship(1);

    shortShip.hit();

    expect(shortShip.isSunk()).toBe(true);
  });
});
