// QUEUE CLASS 
class Queue {
    constructor() {
        this.customers = [];
    }
    enqueue(customer) {
        this.customers.push(customer);
    }
    dequeue() {
       if (this.isEmpty()) return null;
       return this.customers.shift();
    }
    peek() {
      if (this.isEmpty()) return null;
      return this.customers[0]; 
    }
    isEmpty() {
      return this.customers.length === 0;
    }
    size() {
     return this.customers.length;
    }
}
/* //Class QUEUE TESTING
const testing1 = new Queue();
testing1.enqueue("Customer1")
testing1.enqueue("Customer2")

console.log(testing1.peek())
console.log(testing1.dequeue())
console.log(testing1.size())
console.log(testing1.dequeue())
console.log(testing1.dequeue()) */

// YUNG SETTINGS NIYA
//10 lang kaylangan
const GOAL = 10;
//3 LIVES LANG 
const LIVES = 3; 
// time ng pagpasok 4 SECS
const ARRIVAL_MS = 4000;
// fIRST ARRIVAL
const FIRST_ARRIVAL_MS = 1000;
//MAX NG WAITING CUSTTOMER
const MAX_WAITING = 6;
// time ng walking
const LEAVE_MS = 700;
const TICK_MS = 100;
// yUNG NAGMAMADALI
const RUSH_CHANCE = 0.35;
//TIME NG WAITING NIYA
const RUSH_PATIENCE_MS = 8000;
//nORMAL WAIT
const NORMAL_PATIENCE_MS = 16000;

const SIDES = ["left", "middle", "right"];

//Flavor,emoji, and the color the cup will take in css  later
const FLAVORS = [
  { name: "Buko Shake",       emoji: "🥥", color: "#f3f0e2" },
  { name: "Avocado Shake",    emoji: "🥑", color: "#a9cf7d" },
  { name: "Chocolate Shake",  emoji: "🍫", color: "#8a5a3c" },
  { name: "Ube Shake",        emoji: "🍇", color: "#b48ad6" },
  { name: "Mango Shake",      emoji: "🥭", color: "#ffc93c" },
  { name: "Strawberry Shake", emoji: "🍓", color: "#ff8fa3" },
  { name: "Melon Shake",      emoji: "🍈", color: "#b6e8b0" }
];

// Avatar colors. Each customer gets a random mix, like a profile picture.
const SKIN_TONES = ["#ffdbac", "#f5d0b0", "#e8b48a", "#c68642", "#8d5524"];
const HAIR_COLORS = ["#2b1d16", "#5a3825", "#8b4a2b", "#d4a017", "#1c1c1c", "#7b2d26"];
const BG_COLORS = ["#4f9d8f", "#e57373", "#7986cb", "#f6a04d", "#ba68c8", "#64b5f6", "#81c784", "#f06292"];
const SHIRT_COLORS = ["#2f4858", "#f2f2f2", "#d1495b", "#edae49", "#00798c", "#66a182", "#8e5572", "#30638e"];

// YUNG VARIABLES NA PWEDE MAGALAW HABANG NILALARO
const customerQueue = new Queue();
//Tinitignan niya yung mga customer num, increement 1 kada customer
let nextCustomerNumber = 1;
// Counting the served custo
let servedCount = 0;
//counting the missed served
let missedCount =0;
//Lives left(3)
let lives = LIVES;
//Traker kung win o loss
let gameComplete = false;
let gameOver = false;
//Tinatandaan yung timer ng dumating so we can stop it later
let arrivalTimer = null;

//Connect ng js sa HTML
const street = document.getElementById("street");
const customerList = document.getElementById("customer-list");
const emptyLine = document.getElementById("empty-line");
const servedCountText = document.getElementById("served-count");
const waitingCountText = document.getElementById("waiting-count");
const livesBox = document.getElementById("lives");
const nextCustomerBox = document.getElementById("next-customer");
const activityMessage = document.getElementById("activity-message");
const completionMessage = document.getElementById("completion-message");
const completionSummary = document.getElementById("completion-summary");
const achievementBadge = document.getElementById("achievement-badge");
const gameOverMessage = document.getElementById("gameover-message");
const drinkMenu = document.getElementById("drink-menu");
const restartButton = document.getElementById("restart-button");

//function
function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if(className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

//Searching flavor
function findFlavor(name) {
  for (let i = 0; i < FLAVORS.length; i++ ) {
    if (FLAVORS[i].name === name) return FLAVORS[i];
  }
}

//balik ng random item
function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}



function handledCount() {
  return servedCount + missedCount;

}

// Create customer
function makeCustomer() {
  const gender = Math.random() < 0.5 ? "male" : "female";
  const rushing = Math.random() < RUSH_CHANCE;
  const patience = rushing ? RUSH_PATIENCE_MS : NORMAL_PATIENCE_MS;

  const customer = {
    number: nextCustomerNumber,
    flavor: pick(FLAVORS).name,
    rushing: rushing,
    patience: patience,
    timeLeft: patience,       
    side: pick(SIDES),         
    avatar: {
      gender: gender,
      hairStyle: gender === "male" ? "short" : pick(["long", "bob"]),
      skin: pick(SKIN_TONES),
      hair: pick(HAIR_COLORS),
      bg: pick(BG_COLORS),
      shirt: pick(SHIRT_COLORS),
      glasses: Math.random() < 0.25
    }
  };

  nextCustomerNumber++;
  return customer;
}

const SVG_NS = "http://www.w3.org/2000/svg";   
// svgPart(tag, attributes) creates one SVG shape and sets its attributes (x, y, fill ...).
function svgPart(tag, attributes) {            

  const part = document.createElementNS(SVG_NS, tag);
  for (const name in attributes) part.setAttribute(name, attributes[name]);
  return part;
}

function makeAvatar(spec, size) {
  const svg = svgPart("svg", { viewBox: "0 0 64 64", width: size, height: size, "aria-hidden": "true" });
  svg.setAttribute("class", "avatar");         
  svg.style.background = spec.bg;

  if (spec.gender === "female") {               
    const back = spec.hairStyle === "long"
      ? "M19 28 C17 8 47 8 45 28 L47 52 L17 52 Z"
      : "M19 28 C17 8 47 8 45 28 L45 40 C41 42 23 42 19 40 Z";
    svg.appendChild(svgPart("path", { d: back, fill: spec.hair }));
  }
  svg.appendChild(svgPart("rect", { x: 27, y: 36, width: 10, height: 12, fill: spec.skin }));                      
  svg.appendChild(svgPart("path", { d: "M6 64 C6 47 20 43 32 43 C44 43 58 47 58 64 Z", fill: spec.shirt }));      
  svg.appendChild(svgPart("ellipse", { cx: 32, cy: 28, rx: 11, ry: 13, fill: spec.skin }));                        
  const top = spec.gender === "male"                                                           
    ? "M20.5 26 C19 11 45 11 43.5 26 C41 20 36 18 32 18 C28 18 23 20 20.5 26 Z"
    : "M21 26 C21 13 43 13 43 26 C38 20 28 19 21 26 Z";
  svg.appendChild(svgPart("path", { d: top, fill: spec.hair }));
  svg.appendChild(svgPart("circle", { cx: 27.5, cy: 29, r: 1.5, fill: "#2b2b2b" }));                               
  svg.appendChild(svgPart("circle", { cx: 36.5, cy: 29, r: 1.5, fill: "#2b2b2b" }));
  svg.appendChild(svgPart("path", { d: "M28 34 Q32 37.5 36 34", fill: "none", stroke: "#2b2b2b", "stroke-width": 1.4, "stroke-linecap": "round" }));  // smile
  if (spec.glasses) {                                                                          // glasses
    svg.appendChild(svgPart("circle", { cx: 27.5, cy: 29, r: 4, fill: "none", stroke: "#2b2b2b", "stroke-width": 1 }));
    svg.appendChild(svgPart("circle", { cx: 36.5, cy: 29, r: 4, fill: "none", stroke: "#2b2b2b", "stroke-width": 1 }));
    svg.appendChild(svgPart("path", { d: "M31.5 29 H32.5", stroke: "#2b2b2b", "stroke-width": 1 }));
  }
  return svg;
}

function updateDisplay(newCustomerNumber = null) {
  customerList.textContent = "";                
  emptyLine.hidden = !customerQueue.isEmpty();    
  let arrivingCard = null;                        
  let arrivingSide = null;

  // Loop through every customer in the queue and make one card for each.
  for (let i = 0; i < customerQueue.size(); i++) {
    const customer = customerQueue.customers[i];

    // Create the card <li class="customer-card">. The FIRST one gets .is-next (green); rush ones get .is-rush.
    const card = makeElement("li", "customer-card");
    if (i === 0) card.classList.add("is-next");   
    if (customer.rushing) card.classList.add("is-rush");

    // Chat bubble with the flavor the customer wants.
    const bubble = makeElement("span", "chat-bubble");
    bubble.appendChild(makeElement("span", "customer-flavor", `${findFlavor(customer.flavor).emoji} ${customer.flavor}`));

    // The avatar (face).
    const person = makeElement("span", "customer-person");
    person.appendChild(makeAvatar(customer.avatar, 52));

    // Name text. Rush and Next tags are added as small spans (.rush-tag, .next-badge).
    const name = makeElement("span", "customer-name", `Customer #${customer.number}`);
    if (customer.rushing) name.appendChild(makeElement("span", "rush-tag", "⚡ Rush"));
    if (i === 0) name.appendChild(makeElement("span", "next-badge", "Next"));

    // Timer bar: width = time left / total patience. The fill is the colored part (.timer-fill in style.css).
    const track = makeElement("span", "timer-track");
    const fill = makeElement("span", "timer-fill");
    const ratio = Math.max(0, customer.timeLeft / customer.patience);   
    fill.style.width = `${ratio * 100}%`;
    if (i === 0 && ratio < 0.3) fill.classList.add("is-low");           
    track.appendChild(fill);

    // Put all parts inside the card, then put the card inside the list (<ol id="customer-list"> in index.html).
    card.append(bubble, person, name, track);    
    customerList.appendChild(card);              

    // Remember the card of the NEW customer so we can animate it below.c
    if (customer.number === newCustomerNumber) {
      arrivingCard = card;
      arrivingSide = customer.side;
    }
  }

 // B. Walk-in animation. Si JavaScript ang nagko-compute kung saan magsisimula ang customer, tapos CSS na ang gagalaw.
  // Konektado sa style.css: .is-arriving, --from-x, --arrive-s, --bobs, @keyframes customer-arrives
  if (arrivingCard) {
    const cardBox = arrivingCard.getBoundingClientRect();    // saan nakalagay yung card sa screen
    const streetBox = street.getBoundingClientRect();
    let distance = streetBox.left + streetBox.width / 2 - (cardBox.left + cardBox.width / 2);   // layo mula sa gitna
    if (arrivingSide === "left") distance = -(cardBox.right - streetBox.left);
    if (arrivingSide === "right") distance = streetBox.right - cardBox.left;
    const seconds = Math.min(1.6, Math.max(0.7, Math.abs(distance) / 500));   // mas malayo = mas mahaba ang animation
    arrivingCard.style.setProperty("--from-x", `${distance}px`);
    arrivingCard.style.setProperty("--arrive-s", `${seconds}s`);
    arrivingCard.style.setProperty("--bobs", Math.ceil(seconds / 0.25));
    arrivingCard.classList.add("is-arriving");
  }

  // C. Counter box: peek() ang tumitingin kung sino ang una sa pila, hindi niya tinatanggal.
  const nextCustomer = customerQueue.peek();
  nextCustomerBox.textContent = "";
  if (nextCustomer === null) {
    const cup = makeElement("span", "cup-icon", "🥤");     // style.css: .cup-icon
    cup.setAttribute("aria-hidden", "true");
    nextCustomerBox.append(cup, makeElement("p", "empty-next", "No customer yet"));
  } else {
    const numberText = makeElement("p", "next-number", `Customer #${nextCustomer.number}`);
    const flavorText = makeElement("p", "next-flavor", `${findFlavor(nextCustomer.flavor).emoji} ${nextCustomer.flavor}`);
    const timeText = makeElement("p", "next-time");        // updateTimerDisplay ang maglalagay ng laman nito
    nextCustomerBox.append(makeAvatar(nextCustomer.avatar, 56), numberText, flavorText, timeText);
    updateTimerDisplay(nextCustomer);
  }
   // D. Hearts: pulang heart = buhay na natitira, grey heart = buhay na nawala. style.css: .heart, .heart.lost
  livesBox.textContent = "";
  livesBox.setAttribute("aria-label", `${lives} of ${LIVES} lives left`);
  for (let i = 0; i < LIVES; i++) {
    livesBox.appendChild(makeElement("span", i < lives ? "heart" : "heart lost", "❤️"));
  }

  // E. Mga counter, drink menu, at yung mga message pag tapos na ang laro.
  servedCountText.textContent = `${servedCount} / ${GOAL}`;
  waitingCountText.textContent = customerQueue.size();
  drinkMenu.classList.toggle("is-disabled", gameComplete || gameOver);   // true = nilalagay ang class, false = tinatanggal
  completionSummary.textContent = `You served ${servedCount} of ${GOAL} customers and kept ${lives} ${lives === 1 ? "heart" : "hearts"}.`;
  achievementBadge.textContent = `${servedCount} CUSTOMERS SERVED`;
  completionMessage.hidden = !gameComplete;       // hidden = true itatago, false ipapakita
  gameOverMessage.hidden = !gameOver;

  printQueueToConsole();
}

// Timer bar at seconds lang ang ina-update dito, para hindi na uulitin gawin lahat ng cards every tick.
function updateTimerDisplay(front) {
  const ratio = Math.max(0, front.timeLeft / front.patience);
  const card = customerList.firstElementChild;                // yung unang card sa pila
  if (card) {
    const fill = card.querySelector(".timer-fill");           // hinahanap yung bar sa loob ng card
    if (fill) {
      fill.style.width = `${ratio * 100}%`;
      fill.classList.toggle("is-low", ratio < 0.3);
    }
  }
  const timeText = nextCustomerBox.querySelector(".next-time");
  if (timeText) {
    const seconds = Math.ceil(front.timeLeft / 1000);
    timeText.textContent = `${front.rushing ? "⚡ Rush! " : "⏱ "}${seconds}s left`;
    timeText.classList.toggle("is-low", ratio < 0.3);
  }
}
// Pang-debug: ipinapakita ang queue sa Console (pindutin ang F12).
function printQueueToConsole() {
  let line = "";
  for (let i = 0; i < customerQueue.size(); i++) {
    line = line + "#" + customerQueue.customers[i].number + " ";
  }
  console.log(activityMessage.textContent + " | Line (front first): " + line + "| Served: " + servedCount + "/" + GOAL + " | Lives: " + lives);
}

// ---- 8. ARRIVALS: timer ang tumatawag sa addCustomer() -> enqueue() -> updateDisplay() ----
function addCustomer() {
  if (gameComplete || gameOver) return;
  if (servedCount >= GOAL) return;   // titigil na pag nagawa na lahat ng 10 customers
  if (customerQueue.size() >= MAX_WAITING) return;             // puno na ang kalsada, subukan ulit sa susunod na dating

  const customer = makeCustomer();
  customerQueue.enqueue(customer);                             // ang bagong customer ay sa LIKOD ng pila pupunta
  const rushText = customer.rushing ? " It's a rush order!" : "";
  activityMessage.textContent = `Customer #${customer.number} walked in from the ${customer.side} and ordered ${customer.flavor}.${rushText}`;
  updateDisplay(customer.number);                              // i-redraw at sabihin kung aling card ang bago
}

// Maghihintay ng `delay` milliseconds, magdadagdag ng isang customer, tapos mag-s-schedule ng susunod.
function scheduleArrival(delay) {
  if (arrivalTimer !== null) return;                           // may naghihintay nang arrival
  if (gameComplete || gameOver) return;
// Stop scheduling arrivals after magka served ng 10 customers.
  if (servedCount >= GOAL) return;

  arrivalTimer = setTimeout(function () {
    arrivalTimer = null;
    addCustomer();
    scheduleArrival(ARRIVAL_MS);
  }, delay);
}

// ---- 9. SERVING: i-drop ang drink sa unang customer -> serveWithDrink() -> dequeue() ----
// Dapat tugma ang drink sa order ng unang customer, kaya ang queue pa rin ang nagpapasya kung sino ang mauuna.
function checkEnd() {                    // chine-check pagkatapos ma-serve o umalis ang customer
  if (lives <= 0) {
    gameOver = true;
    activityMessage.textContent = "Out of hearts! The shift is over.";
  } else if (servedCount >= GOAL) { // Goal: servedCount is a variable, so compare servedCount >= GOAL to complete the game without missing 1o customer.
    gameComplete = true;
    activityMessage.textContent = `Shift complete! You served ${servedCount} of ${GOAL} customers.`;
  }
}

function serveWithDrink(flavor) {
  if (gameComplete || gameOver) return;
  if (customerQueue.isEmpty()) {
    activityMessage.textContent = "Nobody is waiting yet. A customer will walk in soon.";
    return;
  }

  const front = customerQueue.peek();                          // tinitingnan lang ang una, hindi pa tinatanggal
  if (flavor.name !== front.flavor) {
    activityMessage.textContent = `Wrong drink! Customer #${front.number} ordered ${front.flavor}, not ${flavor.name}.`;
    nextCustomerBox.classList.remove("is-wrong");              // style.css: .next-customer.is-wrong (yung shake)
    void nextCustomerBox.offsetWidth;                          // pag binasa ang offsetWidth, uulit ang shake animation
    nextCustomerBox.classList.add("is-wrong");
    printQueueToConsole();
    return;
  }

  const frontCard = customerList.firstElementChild;            // tamang drink: lalakad palabas ang customer
  if (frontCard) walkOut(frontCard, false);
  const customer = customerQueue.dequeue();                    // tapos tatanggalin sa unahan ng queue
  servedCount++;
  activityMessage.textContent = `Served customer #${customer.number} (${customer.flavor}).`;
  checkEnd();
  updateDisplay();
  scheduleArrival(ARRIVAL_MS);
}
// Walk-out animation: kinokopya ang card, nilalagay sa ibabaw ng street sa parehong pwesto, at CSS ang
// magpapalabas nito papuntang kaliwa. Hindi ginagalaw ang totoong queue. Gumagamit ng style.css: .is-leaving, .is-angry
function walkOut(card, angry) {
  const cardBox = card.getBoundingClientRect();
  const streetBox = street.getBoundingClientRect();
  const ghost = card.cloneNode(true);                          // kopya ng card
  ghost.classList.remove("is-arriving", "is-next", "drop-ready");
  ghost.classList.add("is-leaving");
  if (angry) ghost.classList.add("is-angry");
  ghost.style.left = `${cardBox.left - streetBox.left - street.clientLeft}px`;
  ghost.style.top = `${cardBox.top - streetBox.top - street.clientTop}px`;
  ghost.style.width = `${cardBox.width}px`;
  street.appendChild(ghost);
  setTimeout(function () { ghost.remove(); }, LEAVE_MS);       // buburahin ang kopya pagtapos ng animation
}

// ---- 10. PATIENCE AND LIVES: ang unang customer lang ang may countdown ----
// Magsisimula ang timer pag turn na nila. Pag umabot sa zero, aalis silang galit at mawawalan ka ng heart.
function tick() {
  if (gameComplete || gameOver) return;
  const front = customerQueue.peek();
  if (front === null) return;

  front.timeLeft -= TICK_MS;
  if (front.timeLeft <= 0) {
    customerLeavesAngry();
  } else {
    updateTimerDisplay(front);
  }
}

function customerLeavesAngry() {
  const frontCard = customerList.firstElementChild;
  if (frontCard) walkOut(frontCard, true);
  const customer = customerQueue.dequeue();                    // sa UNAHAN din umaalis ang galit na customer
  missedCount++;
  lives--;
  activityMessage.textContent = `Customer #${customer.number} got tired of waiting and left! You lost a heart.`;
  checkEnd();
  updateDisplay();
  scheduleArrival(ARRIVAL_MS);
}

// ---- 11. DRINK MENU AND DRAGGING ----
// Gumagawa ng isang draggable na cup para sa bawat flavor. Konektado sa index.html: id="drink-menu"
// Konektado sa style.css: .drink, .cup-lid, .cup-body, .drink-label, at yung --shake color variable
function buildDrinkMenu() {
  drinkMenu.textContent = "";
  for (let i = 0; i < FLAVORS.length; i++) {
    const flavor = FLAVORS[i];
    const drink = makeElement("div", "drink");
    drink.style.setProperty("--shake", flavor.color);
    drink.setAttribute("aria-label", `${flavor.name} - drag to the first customer`);
    drink.append(
      makeElement("span", "cup-lid"),
      makeElement("span", "cup-body", flavor.emoji),
      makeElement("span", "drink-label", flavor.name.replace(" Shake", ""))
    );
    drinkMenu.appendChild(drink);
    makeDraggable(drink, flavor);
  }
}

// Drag and drop: pindutin ang cup, i-drag, tapos bitawan sa ibabaw ng customer. Gumagana ang pointer events sa mouse at touch.
function makeDraggable(drink, flavor) {
  drink.addEventListener("pointerdown", function (event) {
    if (gameComplete || gameOver) return;
    event.preventDefault();                                    // para hindi mag-select ng text

    // Sine-save kung saan hinawakan ang cup, para hindi tumalon ang cup.
    const start = drink.getBoundingClientRect();
    const offsetX = event.clientX - start.left;
    const offsetY = event.clientY - start.top;

    // Ang ghost ay kopya ng cup na sumusunod sa pointer. style.css: .drag-ghost
    const ghost = drink.cloneNode(true);
    ghost.classList.add("drag-ghost");
    ghost.style.width = `${start.width}px`;
    ghost.style.left = `${start.left}px`;
    ghost.style.top = `${start.top}px`;
    document.body.appendChild(ghost);
    drink.classList.add("is-picked");                          // lumalabo yung orihinal na cup sa menu
    document.body.classList.add("is-dragging");
    markDropTargets(true);

    function onMove(moveEvent) {                               // tumatakbo habang gumagalaw ang pointer
      ghost.style.left = `${moveEvent.clientX - offsetX}px`;
      ghost.style.top = `${moveEvent.clientY - offsetY}px`;
    }

    function finish(upEvent, dropped) {                        // isang beses lang tumatakbo pag tapos na ang drag
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
      markDropTargets(false);
      document.body.classList.remove("is-dragging");
      drink.classList.remove("is-picked");

      if (dropped) {
        const handled = dropDrink(upEvent.clientX, upEvent.clientY, flavor);
        if (handled) {
          ghost.remove();                                      // nagamit ang drop, tanggalin ang ghost
          return;
        }
      }
      ghost.classList.add("is-returning");                     // maling drop: ibabalik ang cup sa menu
      const home = drink.getBoundingClientRect();
      ghost.style.left = `${home.left}px`;
      ghost.style.top = `${home.top}px`;
      setTimeout(function () { ghost.remove(); }, 260);
    }

    function onUp(upEvent) { finish(upEvent, true); }
    function onCancel(cancelEvent) { finish(cancelEvent, false); }

    window.addEventListener("pointermove", onMove);            // sa buong window nakikinig
    window.addEventListener("pointerup", onUp);                // kasi pwedeng lumabas ang pointer sa cup
    window.addEventListener("pointercancel", onCancel);
  });
}

// Chine-check kung saan na-drop ang cup. Nagre-return ng true kung nagamit ang drop.
function dropDrink(x, y, flavor) {
  const target = document.elementFromPoint(x, y);              // yung element na nasa ilalim ng pointer
  if (!target) return false;

  const onCounter = target.closest("#next-customer");          // closest() ay chine-check ang element at mga parent niya
  const card = target.closest(".customer-card");               // yung mga card na ginawa sa updateDisplay

  if (onCounter || (card && card.classList.contains("is-next"))) {
    serveWithDrink(flavor);                                    // na-drop sa counter o sa unang customer
    return true;
  }
  if (card) {                                                  // na-drop sa customer na hindi pa una
    activityMessage.textContent = "Wait your turn! Serve the first customer in line (FIFO).";
    printQueueToConsole();
    return true;
  }
  return false;
}

// Hina-highlight kung saan pwedeng i-drop ang cup habang nagda-drag. style.css: .drop-ready
function markDropTargets(on) {
  nextCustomerBox.classList.toggle("drop-ready", on);
  const firstCard = customerList.firstElementChild;
  if (firstCard) firstCard.classList.toggle("drop-ready", on);
}

// ---- 12. RESTART AND START-UP ----
// Restart: nire-reset lahat, ini-redraw ang screen, at sinisimulan ulit ang mga arrival.
function restartGame() {
  clearTimeout(arrivalTimer);
  arrivalTimer = null;
  const leavingCards = street.querySelectorAll(".is-leaving");   // tinatanggal ang mga natirang walk-out na kopya
  for (let i = 0; i < leavingCards.length; i++) leavingCards[i].remove();
  customerQueue.customers = [];
  nextCustomerNumber = 1;
  servedCount = 0;
  missedCount = 0;
  lives = LIVES;
  gameComplete = false;
  gameOver = false;
  activityMessage.textContent = "Customers walk in on their own. Drag the matching drink to the first customer before time runs out!";
  updateDisplay();
  scheduleArrival(FIRST_ARRIVAL_MS);
}

// HTML -> JavaScript. Walang parentheses sa pangalan ng function para tatakbo lang pag na-click, hindi agad.
restartButton.addEventListener("click", restartGame);

// START-UP. Dapat nasa pinakababa ng file ang mga linyang ito.
buildDrinkMenu();                         // iguhit ang mga cup
updateDisplay();                          // iguhit ang walang laman na simula ng screen
scheduleArrival(FIRST_ARRIVAL_MS);        // papasok ang unang customer after 1 second
setInterval(tick, TICK_MS);               // tumutunog ang patience timer every 0.1 second