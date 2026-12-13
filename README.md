# Customer Queue Challenge --- README.md

> **Group note:** Complete the placeholders using your actual project.
> Do not list functions, algorithms, screenshots, or features that are
> not present in your finished game.

## Division of README Work for 5 Members

  -----------------------------------------------------------------------
  Member                  README responsibility   Required content
  ----------------------- ----------------------- -----------------------
  Member 1                Project title, group    
                          members, gameplay       
                          instructions            

  Member 2                Data structures         

  Member 3                Algorithms             

  Member 4                Key functions           

  Member 5                Launch instructions 
  -----------------------------------------------------------------------

Hinati lang po namin parts pero di po kasama sa instructions.
------------------------------------------------------------------------

## 1. Project Title

**CUSTOMER SHAKE**

## 2. Group Members

List the names of all five group members:

1.  \[Ralph Jemuel R. Gorospe\]
2.  \[Reeven E. Diaz\]
3.  \[James Francis E. De Guzman\]
4.  \[Adrian C. Sibayan\]
5.  \[Rafael M. Laceda\]

# final-term-project


# Data Structures

data structure: Queueu //DIAZ part

**Queue**The game uses a Queue class who manages the waiting customers. The queue stores the customer in array customers, the queue follows the setting of  First in, First out(FIFO). Meaning, the FIFO prioritizes the customer who arrive first before the customer who is at the back of the first customer.


**Enqueu:** "enqueue(customer)" method adds new customer at the back using "this.customers.push(customer)".  This is called when customer arrives.

**Peek:** "peek()" check the first line without removing it. if "(this.isEmpty()) return null;" look when there is anyone on the current line, if theres non then procced to return null. "return this.customers[0];" return the first customer, [0] means first items base on array setting.

**Dequeue:** "dequeue()" method removes and return the front(first) customer in the game using "return this.customers.shift();." "if (this.isEmpty()) return null;" check the current line if it is empty, if it is then it returns null.

**isEmpty:** check the queue if it have customers

**size:** size() returns the the size of waiting customers.

They make FIFO because they push() customers at the back and shift() it at front.

## Algorithms & Key Functions

| Function name in your code | What the function does |
| --- | --- |
| `enqueue(customer)` | Queue method. Adds a new customer to the back of the line using `push()`. |
| `dequeue()` | Queue method. Removes and returns the first customer in line using `shift()`, or `null` if the queue is empty. |
| `peek()` | Queue method. Returns the first customer without removing them, or `null` if the queue is empty. |
| `isEmpty()` | Queue method. Returns `true` if no customers are waiting. |
| `size()` | Queue method. Returns how many customers are currently in the queue. |
| `makeCustomer()` | Creates a customer object with a number, random flavor order, rush status, patience time, walk-in side, and random avatar look. |
| `addCustomer()` | Creates a new customer, enqueues them, updates the activity message, and redraws the screen. It stops if the game is over, 10 customers have been made, or the line has reached the maximum of 6. |
| `scheduleArrival(delay)` | Uses `setTimeout` to wait, call `addCustomer()`, then schedule the next arrival so customers keep coming in. |
| `updateDisplay()` | Redraws the whole screen from the queue: customer cards, the "Next" counter box, hearts, served and waiting counts, and the win/game-over messages. It also triggers the walk-in animation for the newest customer. |
| `updateTimerDisplay(front)` | Updates only the first customer's timer bar and "seconds left" text, so the whole screen isn't redrawn on every tick. |
| `serveWithDrink(flavor)` | Uses `peek()` to compare the dropped drink with the first customer's order. A wrong drink shows an error and shake; a correct drink calls `dequeue()`, adds to the served count, and checks for the end. |
| `tick()` | Runs every 100 ms through `setInterval` and lowers the first customer's patience. When it reaches zero, it calls `customerLeavesAngry()`. |
| `customerLeavesAngry()` | Dequeues the first customer when their patience runs out, adds to the missed count, and removes one heart. |
| `checkEnd()` | Checks after each serve or missed customer whether the player has run out of lives (game over) or handled all 10 customers (shift complete). |
| `walkOut(card, angry)` | Plays the walk-out animation by cloning the customer's card and sliding it away, without changing the actual queue. |
| `makeAvatar(spec, size)` | Builds a customer's SVG face from their random skin, hair, shirt, background, and glasses. |
| `buildDrinkMenu()` | Creates one draggable cup for each flavor in the `FLAVORS` array. |
| `makeDraggable(drink, flavor)` | Adds pointer events so a cup can be dragged and dropped on mouse or touch, and returns to the menu if dropped in the wrong place. |
| `dropDrink(x, y, flavor)` | Checks where the cup was dropped. On the first customer or counter it calls `serveWithDrink()`; on a customer further back it shows the "Wait your turn" (FIFO) message. |
| `restartGame()` | Resets the queue, counters, lives, and flags, redraws the screen, and starts the arrivals again. |

# Launch instructions  // Laceda

#7. Launch Instructions
Open the project folder.
Locate index.html.
Open index.html in a web browser (double-click it, or right-click and choose Open with your browser).

No installation or server is required. Make sure style.css and game.js stay in the same folder as index.html.

-----------------------------------------------------------------------

GAME OBJECTIVE
Objective: Customers line up in-front of the shake shop, and must be served in chronological order(First in, First out). Each customer has allotted time to be served or else they will leave the line. The player needs to drag the drink to the customer to  be served. The game will end if 10 customers are served.

Feature:
Customers walk into the queue on their own.
Serve the customer at the front of the line first.
Make the exact shake they ordered (like an Avocado Shake).
Serve before the patience bar runs out.
Missing an order costs you 1 life (you have 3).
The shift will end if the player either loses 3 hearts or finishes all 10 customers to win, then hit restart to play again.

How to Play
Open index.html in a web browser (see Launch Instructions).
Customers walk into the shop on their own and join the back of the line. The Waiting counter shows how many are in line.
The customer at the front of the line appears at the counter with their drink order and a patience timer.
Find the cup in the Drink menu that matches the order. Click and drag it onto the first customer or the counter.
Correct drink: the customer is served and leaves the line, and the next customer moves up to the counter.
Customer's time runs out: they leave without a shake and you lose one heart.
Watch out for rush customers (⚡), who lose patience faster. Serve them quickly!
Always serve the customer at the front of the line. This is the FIFO rule: First In, First Out.
Win: serve 10 customers before you run out of hearts.
Lose: lose all 3 hearts and the shift is over.
Press Restart game at any time to start over.

Technologies

HTML, CSS and JavaScript only. No backend, database, or internet connection is needed.




