import "./styles.css";
import Gameboard from "./modules/gameboard";
import Player from "./modules/player";
import Ship from "./modules/ship";
import UI from "./modules/ui";

const ui = new UI();
const player1 = new Player("human", "Player 1");
player1.randomizeShipPlacements();

const player2 = new Player();

ui.createGameboard(player1, 1);
ui.createGameboard(player2, 2);
ui.updateGameboard(player1.gameboard, 1);
ui.updateGameboard(player2.gameboard, 2);
