//make new game each time someone plays
import {RULES} from '../data/rules.js';

export function newGame() {
    return{
        day: 1,
        cash: RULES.startCash,
    };
}