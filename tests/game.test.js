import test from "node:test";
import assert from "node:assert/strict";
import {COLORS,MAX_ATTEMPTS,createGame,scoreProposal,validateProposal} from "../game.js";
import {createCodeSecretAPI} from "../api.js";

test("palette exacte et ordonnée",()=>assert.deepEqual(COLORS,["rouge","bleu","vert","jaune","orange","violet"]));
test("refuse une proposition incomplète ou inconnue",()=>{assert.match(validateProposal(["rouge","bleu"]),/exactement quatre/);assert.match(validateProposal(["rouge","bleu","vert","noir"]),/non autorisée/);});
test("exemple : 1 bien placée et 2 mal placées",()=>assert.deepEqual(scoreProposal(["rouge","vert","bleu","orange"],["rouge","bleu","vert","jaune"]),{wellPlaced:1,misplaced:2}));
test("les répétitions ne sont comptées qu'une fois",()=>assert.deepEqual(scoreProposal(["rouge","rouge","rouge","rouge"],["rouge","rouge","bleu","vert"]),{wellPlaced:2,misplaced:0}));
test("une proposition invalide ne consomme pas d'essai",()=>{const g=createGame(["rouge","bleu","vert","jaune"]);assert.equal(g.submit(["rouge","bleu"]).ok,false);assert.equal(g.getState().attemptsUsed,0);assert.equal(g.getState().history.length,0);});
test("victoire au dixième essai",()=>{const g=createGame(["rouge","bleu","vert","jaune"]);for(let i=0;i<MAX_ATTEMPTS-1;i++)assert.equal(g.submit(["violet","violet","violet","violet"]).status,"playing");const r=g.submit(["rouge","bleu","vert","jaune"]);assert.equal(r.status,"won");assert.equal(r.attempt,10);});
test("défaite après dix essais valides révèle le code secret",()=>{const secret=["rouge","bleu","vert","jaune"];const g=createGame(secret);let last;for(let i=0;i<MAX_ATTEMPTS;i++){last=g.submit(["violet","violet","violet","violet"]);}assert.equal(last.status,"lost");assert.deepEqual(last.secret,secret);assert.equal(g.getState().attemptsUsed,10);assert.equal(g.getState().secret,undefined);});
test("la partie ne change plus après sa fin",()=>{const g=createGame(["rouge","bleu","vert","jaune"]);g.submit(["rouge","bleu","vert","jaune"]);const before=g.getState();assert.equal(g.submit(["violet","violet","violet","violet"]).ok,false);assert.deepEqual(g.getState(),before);});

test("API 0.2 expose ses capacités et démarre une partie",()=>{
  const api=createCodeSecretAPI();
  assert.equal(api.version,"0.2");
  assert.deepEqual(api.colors,COLORS);
  assert.equal(api.codeLength,4);
  assert.equal(api.maxAttempts,10);
  assert.equal(api.getState().status,"playing");
  assert.equal(api.getState().attemptsUsed,0);
});

test("API et interface partagent les mêmes événements et le même état",()=>{
  const events=[];
  const api=createCodeSecretAPI({onChange:event=>events.push(event)});
  api.startTestGame(["rouge","bleu","vert","jaune"]);
  const result=api.submitGuess(["rouge","vert","bleu","orange"]);
  assert.equal(result.ok,true);
  assert.equal(result.wellPlaced,1);
  assert.equal(result.misplaced,2);
  assert.equal(api.getState().attemptsUsed,1);
  assert.equal(events.at(-1).type,"guess");
  assert.equal(events.at(-1).state.history.length,1);
});

test("API refuse les propositions invalides sans modifier l'état",()=>{
  const api=createCodeSecretAPI();
  api.startTestGame(["rouge","bleu","vert","jaune"]);
  const result=api.submitGuess(["rouge","bleu"]);
  assert.equal(result.ok,false);
  assert.equal(api.getState().attemptsUsed,0);
  assert.deepEqual(api.getState().history,[]);
});

test("API ne révèle pas le secret dans getState et réinitialise tout",()=>{
  const api=createCodeSecretAPI();
  api.startTestGame(["rouge","bleu","vert","jaune"]);
  api.submitGuess(["violet","violet","violet","violet"]);
  assert.equal(api.getState().secret,undefined);
  const state=api.newGame();
  assert.equal(state.status,"playing");
  assert.equal(state.attemptsUsed,0);
  assert.deepEqual(state.history,[]);
});
