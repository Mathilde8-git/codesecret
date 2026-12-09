import {COLORS,MAX_ATTEMPTS,createGame,validateProposal} from "./game.js?v=12";
const INFO={rouge:["Rouge","#ef4444"],bleu:["Bleu","#3b82f6"],vert:["Vert","#22c55e"],jaune:["Jaune","#facc15"],orange:["Orange","#f97316"],violet:["Violet","#a855f7"]};
let game,draft=["","","",""],selected=0;
const $=id=>document.getElementById(id);
function message(text,kind=""){$("message").className="message"+(kind?" "+kind:"");$("message").textContent=text;}
function pin(id){const e=document.createElement("span");e.className="pin";e.style.background=id?INFO[id][1]:"#26364d";e.title=id?INFO[id][0]:"Vide";return e;}
function showEndScene(outcome,secret=null){
 const won=outcome==="won";
 const panel=$("solution");panel.replaceChildren();panel.hidden=false;
 panel.className="solution-panel end-scene "+(won?"victory-scene":"defeat-scene");
 panel.setAttribute("aria-label",won?"Ra vous félicite pour votre victoire":"Seth annonce votre défaite");
 const glyphs=document.createElement("div");glyphs.className="hieroglyphs";glyphs.setAttribute("aria-hidden","true");glyphs.textContent="𓂀 𓇳 𓆣 𓊖 𓋹 𓃭 𓅓";panel.append(glyphs);
 const landscape=document.createElement("div");landscape.className="egypt-landscape";landscape.setAttribute("aria-hidden","true");
 for(let i=0;i<3;i++){const pyramid=document.createElement("span");pyramid.className="egypt-pyramid pyramid-"+(i+1);landscape.append(pyramid);}panel.append(landscape);
 const deity=document.createElement("div");deity.className="deity-portrait "+(won?"ra-portrait":"seth-portrait");
 if(won){
  const halo=document.createElement("span");halo.className="deity-halo";halo.textContent="☀";
  const raImage=document.createElement("img");raImage.className="ra-image";
  raImage.src="https://upload.wikimedia.org/wikipedia/commons/8/8f/Ra_as_falcon.svg";
  raImage.alt="Râ, dieu égyptien du Soleil, représenté avec une tête de faucon et un disque solaire";
  raImage.loading="eager";raImage.decoding="async";raImage.referrerPolicy="strict-origin-when-cross-origin";
  const raCaption=document.createElement("span");raCaption.className="ra-caption";raCaption.textContent="RÂ · DIEU DU SOLEIL";
  const raCredit=document.createElement("small");raCredit.className="ra-credit";
  raCredit.innerHTML='Illustration : PharaohCrab · <a href="https://commons.wikimedia.org/wiki/File:Ra_as_falcon.svg" target="_blank" rel="noopener">CC0 — domaine public</a>';
  deity.append(halo,raImage,raCaption,raCredit);
 }else{
  const sethImage=document.createElement("img");sethImage.className="seth-image";
  sethImage.src="https://upload.wikimedia.org/wikipedia/commons/8/88/Seth.JPG";
  sethImage.alt="Représentation du dieu égyptien Seth avec sa tête animale caractéristique, son corps humain et ses attributs divins";
  sethImage.loading="eager";sethImage.decoding="async";sethImage.referrerPolicy="strict-origin-when-cross-origin";
  sethImage.addEventListener("error",()=>{if(sethImage.dataset.fallbackTried==="1")return;sethImage.dataset.fallbackTried="1";sethImage.src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Seth.JPG/500px-Seth.JPG";});
  const sethCaption=document.createElement("span");sethCaption.className="seth-caption";sethCaption.textContent="SETH";
  deity.append(sethImage,sethCaption);
  const sethCredit=document.createElement("small");sethCredit.className="seth-credit";
  sethCredit.innerHTML='Illustration : Medicalmycologist · <a href="https://commons.wikimedia.org/wiki/File:Seth.JPG" target="_blank" rel="noopener">Domaine public</a>';
  deity.append(sethCredit);
 }
 panel.append(deity);
 if(won){
  const adventurer=document.createElement("figure");adventurer.className="brendan-appearance";
  const portrait=document.createElement("img");portrait.src="https://upload.wikimedia.org/wikipedia/commons/e/ef/Brendan_Fraser_MFF_2025.jpg";portrait.alt="Photographie de Brendan Fraser";portrait.loading="lazy";
  const caption=document.createElement("figcaption");caption.textContent="Brendan Fraser célèbre votre victoire !";
  const credit=document.createElement("small");credit.className="photo-credit";credit.append("Photo : Montclair Film · ",Object.assign(document.createElement("a"),{href:"https://commons.wikimedia.org/wiki/File:Brendan_Fraser_MFF_2025.jpg",textContent:"CC BY 4.0",target:"_blank",rel:"noopener"}));
  adventurer.append(portrait,caption,credit);panel.append(adventurer);
 }
 if(!won){
  const mummy=document.createElement("figure");mummy.className="mummy-figure";
  const portrait=document.createElement("img");
  portrait.alt="Momie égyptienne entière dans son sarcophage, avec son masque funéraire doré, exposée au musée de Swansea";
  portrait.loading="eager";portrait.decoding="async";portrait.referrerPolicy="no-referrer";
  portrait.src="https://upload.wikimedia.org/wikipedia/commons/e/ee/Egyptian_Mummy.jpg";
  portrait.addEventListener("error",()=>{
   if(portrait.dataset.fallbackTried==="1")return;
   portrait.dataset.fallbackTried="1";
   portrait.src="https://commons.wikimedia.org/wiki/Special:FilePath/Egyptian_Mummy.jpg";
  });
  const caption=document.createElement("figcaption");caption.textContent="La momie révèle le secret…";
  const credit=document.createElement("small");credit.className="mummy-credit";credit.append("Photo : Tiia Monto · Swansea Museum · ",Object.assign(document.createElement("a"),{href:"https://commons.wikimedia.org/wiki/File:Egyptian_Mummy.jpg",textContent:"CC BY-SA 3.0",target:"_blank",rel:"noopener"}));
  mummy.append(portrait,caption,credit);panel.append(mummy);
 }
 const title=document.createElement("strong");title.className="solution-label";title.textContent=won?"Ra, dieu du Soleil, vous félicite !":"Dommage… tu as perdu !";panel.append(title);
 const speech=document.createElement("p");speech.className="deity-message";speech.textContent=won?"« Bravo, voyageur ! Ta perspicacité a percé le secret des pyramides. Le Soleil éclaire ta victoire ! »":"« Tu as échoué, voyageur… Le secret demeure inviolé. Le désert a eu raison de toi ! »";panel.append(speech);
 if(secret){const answer=document.createElement("div");answer.className="solution-answer";const caption=document.createElement("span");caption.className="answer-caption";caption.textContent="La combinaison secrète était :";answer.append(caption);const row=document.createElement("div");row.className="solution-pins";secret.forEach(c=>{const item=document.createElement("div");item.className="solution-item";item.append(pin(c));const name=document.createElement("span");name.textContent=INFO[c][0];item.append(name);row.append(item);});answer.append(row);panel.append(answer);}
}
function render(){
 const state=game.getState();$("attempt-count").textContent=state.status==="playing"?`Essai ${state.attemptsUsed+1} sur ${MAX_ATTEMPTS}`:`${state.attemptsUsed} / ${MAX_ATTEMPTS} essais utilisés`;
 const hist=$("history");hist.replaceChildren();
 if(!state.history.length){const e=document.createElement("div");e.className="empty";e.textContent="Vos essais validés apparaîtront ici.";hist.append(e);}
 state.history.forEach((entry,i)=>{const row=document.createElement("div");row.className="guess";row.setAttribute("aria-label",`Essai ${i+1}`);const pins=document.createElement("div");pins.className="pins";entry.proposal.forEach(c=>pins.append(pin(c)));const fb=document.createElement("div");fb.className="feedback";fb.setAttribute("aria-label",`${entry.wellPlaced} bien placée(s), ${entry.misplaced} mal placée(s)`);for(let n=0;n<entry.wellPlaced;n++){const d=document.createElement("span");d.className="dot exact";fb.append(d);}for(let n=0;n<entry.misplaced;n++){const d=document.createElement("span");d.className="dot misplaced";fb.append(d);}const count=document.createElement("span");count.className="feedback-count";count.textContent=`${entry.wellPlaced} / ${entry.misplaced}`;fb.append(count);row.append(pins,fb);hist.append(row);});
 const slots=$("slots");slots.replaceChildren();draft.forEach((c,i)=>{const b=document.createElement("button");b.type="button";b.className="slot"+(i===selected?" selected":"");b.disabled=state.status!=="playing";b.setAttribute("aria-label",`Emplacement ${i+1}${c?" : "+INFO[c][0]:" vide"}`);b.setAttribute("aria-pressed",String(i===selected));if(c)b.append(pin(c));else{const s=document.createElement("span");s.textContent=`Pion ${i+1}`;b.append(s);}b.addEventListener("click",()=>{selected=i;render();});slots.append(b);});
 $("slot-instruction").textContent=`Emplacement ${selected+1} sélectionné`;
 const palette=$("palette");palette.replaceChildren();COLORS.forEach(c=>{const b=document.createElement("button");b.type="button";b.className="color-choice";b.disabled=state.status!=="playing";b.setAttribute("aria-pressed",String(draft[selected]===c));b.setAttribute("aria-label",`Choisir ${INFO[c][0]} pour l'emplacement ${selected+1}`);const sw=document.createElement("span");sw.className="swatch";sw.style.background=INFO[c][1];const label=document.createElement("span");label.textContent=INFO[c][0];b.append(sw,label);b.addEventListener("click",()=>{draft[selected]=c;const next=draft.findIndex((v,i)=>i>selected&&!v);if(next!==-1)selected=next;else if(draft.every(Boolean))selected=(selected+1)%4;render();message(`${INFO[c][0]} choisi. Vous pouvez modifier la proposition avant validation.`);});palette.append(b);});
 $("submit").disabled=state.status!=="playing";$("clear").disabled=state.status!=="playing";
}
function newGame(fixedCode){game=createGame(fixedCode);draft=["","","",""];selected=0;$("solution").className="solution-panel";$("solution").setAttribute("aria-label","Emplacement de la solution secrète");$("solution").hidden=false;$("solution").replaceChildren();const placeholder=document.createElement("p");placeholder.className="solution-placeholder";placeholder.textContent="La solution secrète apparaîtra ici si vous perdez la partie.";$("solution").append(placeholder);message("Nouvelle partie ! Composez une proposition de quatre couleurs.");render();}
function submit(){const error=validateProposal(draft);if(error){message(error,"error");return;}const result=game.submit(draft);if(!result.ok){message(result.error,"error");return;}draft=["","","",""];selected=0;if(result.status==="won"){message(`Bravo ! Code trouvé en ${result.attempt} essai(s).`,"win");showEndScene("won");}else if(result.status==="lost"){message("Partie perdue après vos dix essais.","lose");showEndScene("lost",result.secret);}else message(`Indices : ${result.wellPlaced} bien placée(s) et ${result.misplaced} mal placée(s).`);render();}
$("submit").addEventListener("click",submit);$("clear").addEventListener("click",()=>{if(game.getState().status!=="playing")return;draft=["","","",""];selected=0;message("Proposition effacée. Aucun essai consommé.");render();});$("new-game").addEventListener("click",()=>newGame());

// API commune de test, version provisoire : elle utilise la même partie que l'interface.
const api=Object.freeze({version:"0.2-provisional",startGame:()=>{newGame();return api.getState();},newGame:()=>{newGame();return api.getState();},startTestGame:code=>{newGame(code);return api.getState();},submitGuess:colors=>{const result=game.submit(colors);if(result.ok){draft=["","","",""];selected=0;if(result.status==="won"){message(`Victoire en ${result.attempt} essai(s).`,"win");showEndScene("won");}else if(result.status==="lost"){message("Partie perdue après vos dix essais.","lose");showEndScene("lost",result.secret);}else message(`Indices : ${result.wellPlaced} bien placée(s), ${result.misplaced} mal placée(s).`);}else message(result.error,"error");render();return {...result,state:api.getState()};},getState:()=>game.getState()});
Object.defineProperty(window,"CodeSecretAPI",{value:api,writable:false,configurable:false});
newGame();

// Partage : QR code et actions utilisant l'adresse publique de l'application.
const shareUrl=window.location.href.split("#")[0];
$("share-url").textContent=shareUrl;
$("share-qr").src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data="+encodeURIComponent(shareUrl);
$("share-native").addEventListener("click",async()=>{const data={title:"Mastermind — Code secret",text:"Joue à Mastermind !",url:shareUrl};if(navigator.share){try{await navigator.share(data);}catch(err){if(err.name!=="AbortError")message("Partage indisponible. Vous pouvez copier le lien.","error");}}else{try{await navigator.clipboard.writeText(shareUrl);message("Lien copié ! Vous pouvez le partager.");}catch{message("Copiez le lien affiché pour partager le jeu.","error");}}});
$("copy-link").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(shareUrl);message("Lien copié ! Vous pouvez le partager.");}catch{message("Copie impossible dans ce navigateur. Sélectionnez le lien affiché.","error");}});

// Enregistre le cache hors ligne pour rendre l’application installable.
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).catch(err=>console.warn("Service worker non disponible",err)));}
