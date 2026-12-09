import {COLORS,CODE_LENGTH,MAX_ATTEMPTS,createGame} from "./game.js?v=13";

/**
 * API publique du jeu. L'interface et les appels externes pilotent exactement
 * la même instance de moteur. Le secret n'est jamais fourni par getState().
 */
export function createCodeSecretAPI({onChange=()=>{}}={}){
  let game=createGame();
  function startGame(){
    game=createGame();
    const state=getState();
    onChange({type:"newGame",state});
    return state;
  }
  function newGame(){return startGame();}
  function startTestGame(code){
    game=createGame(code);
    const state=getState();
    onChange({type:"newGame",state,testMode:true});
    return state;
  }
  function submitGuess(colors){
    const result=game.submit(colors);
    const state=getState();
    onChange({type:"guess",result,state});
    return {...result,state};
  }
  function getState(){return game.getState();}
  return Object.freeze({
    version:"0.2",
    colors:COLORS,
    codeLength:CODE_LENGTH,
    maxAttempts:MAX_ATTEMPTS,
    startGame,
    newGame,
    startTestGame,
    submitGuess,
    getState
  });
}
