export default class Ship {
  constructor(length) {
    if (length <= 0 || !Number.isInteger(length)) {
      throw new TypeError("Expected length to be a postive integer");
    }
    this.length = length;
    this.hits = 0;
    this.sunk = false;
    this.coords = [];
    this.startCoord = null;
    this.endCoord = null;
  }

  hit() {
    this.hits += 1;
    this.sunk = this.isSunk();
  }

  isSunk() {
    if (this.hits >= this.length) {
      return true;
    }
    return false;
  }

  setDirection(direction) {
    this.direction = direction;
  }

  setCoords(coords) {
    this.coords = coords;
  }
}
