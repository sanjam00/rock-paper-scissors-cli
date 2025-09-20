#!/usr/bin/env node

//this will allow the CLI to display the main menu and handle user input
import {program} from "commander";
import gameState from "../src/lib/state.js";
import {showMainMenu} from "../src/lib/gameLogic.js";

showMainMenu(gameState);
program.parse(process.argv);