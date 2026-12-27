export default class UI {
  createGameboard(player, playerNumber) {
    const playerArea = document.querySelector(`#player-${playerNumber}`);
    const name = playerArea.querySelector(".name");

    name.textContent = player.name;

    const gridContainer = document.createElement("div");
    gridContainer.classList.add("grid");
    gridContainer.id = `player${playerNumber}-grid`;

    for (let y = 9; y >= 0; y--) {
      for (let x = 0; x < 10; x++) {
        const cell = document.createElement("button");
        cell.classList.add("cell");

        cell.dataset.x = x;
        cell.dataset.y = y;

        gridContainer.appendChild(cell);
      }
    }

    playerArea.appendChild(gridContainer);
  }

  updateGameboard(gameboard, playerNumber) {
    const grid = document.querySelector(`#player${playerNumber}-grid`);

    for (const ship of gameboard.ships) {
      const [startX, startY] = ship.startCoord;
      const [endX, endY] = ship.endCoord;

      for (const [x, y] of ship.coords) {
        const cell = grid.querySelector(`[data-x="${x}"][data-y="${y}"]`);

        const infill = document.createElement("div");
        infill.classList.add("infill", `infill-${ship.direction}`);
        if (x === startX && y === startY) infill.classList.add("ship-start");
        if (x === endX && y === endY) infill.classList.add("ship-end");
        cell.appendChild(infill);
      }
    }
  }
}
