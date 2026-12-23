//game on main screen
import { newGame } from "./model/state.js";
import { typeText } from "./view/typewriter.js"; //type effect
import { GameWindow } from "./view/window.js"; //game window

const game = newGame();

const status = document.getElementById("status");
const story = `Day ${game.day}. 
Joe is a college student, working odd jobs to pay his loans.
Sometimes he makes burgers, sometimes pizza, and sometimes he pumps gas.
He needs to find a real job before he loses his sanity and goes broke.
Currently, Joe only has $${game.cash}.
`;
typeText(status, story);

new GameWindow(
  "1 new email",
  "Unfortunately, we went with someone who has 10 years of experience (You suck!). It was an internship. ",
);
new GameWindow("Mom", "Did you get a job yet?");
