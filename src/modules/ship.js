export default class Ship {
  constructor(length) {
    this.length = length;
    this.hits = 0;
    this.sunk = false;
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
}
