import { startREPL } from "./repl.js";
import { initState } from "./state.js";
import { baseexp_test } from "./baseexp_test.js";
const DEBUG = false;

async function main() {
  if(DEBUG){
    baseexp_test();
    return;
  }
  const state = initState();
  startREPL(state);
}

main();