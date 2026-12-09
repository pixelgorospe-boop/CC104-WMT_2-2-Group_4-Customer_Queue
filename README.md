# Customer Queue Challenge --- README.md

> **Group note:** Complete the placeholders using your actual project.
> Do not list functions, algorithms, screenshots, or features that are
> not present in your finished game.

## Division of README Work for 5 Members

  -----------------------------------------------------------------------
  Member                  README responsibility   Required content
  ----------------------- ----------------------- -----------------------
  Member 1                Project title, group    Sections 1--3
                          members, gameplay       
                          instructions            

  Member 2                Data structures         Section 4

  Member 3                Algorithms              Section 5

  Member 4                Key functions           Section 6

  Member 5                Launch instructions and Sections 7--8
                          screenshots             
  -----------------------------------------------------------------------

All members should review the complete README for accuracy. This
division is only to share the writing work; it does not replace the
project guide's requirement that every member contribute to development
and the group demonstration.

------------------------------------------------------------------------

## 1. Project Title

**Customer Queue Challenge**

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

## ALGORITHMS- DEGUZMAN PART

Queue (FIFO)
We used a queue for the waiting line, so whoever comes first gets served first. New customers go to the back using enqueue(), and the front customer is removed using dequeue(). We use peek() to check the front customer's order without removing them.

Customer arrival
The first customer arrives after 1 second, then another one every 4 seconds. Their drink is picked randomly, and some of them are in a rush (35% chance). Rush customers only wait 8 seconds, while normal ones wait 16. Only 6 can be in line at once, and there are 10 customers in one game.

Serving
The player drags a drink to the first customer. If it matches the order, the customer leaves the line and the score goes up. If it's wrong, they stay and a warning shows. Dropping it on someone else in line won't work because they have to wait their turn.

Timer
Only the first customer's time goes down (every 0.1 second). If it reaches zero, they leave and the player loses a heart.

Win or lose
The game is over if all 3 hearts are gone. If the player still has hearts after all 10 customers are done, the shift is complete.

Searching for a flavor
findFlavor() goes through the drink list one by one until it finds the matching name (linear search).

## 6. Key Functions 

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

# Launch instructions and Sections // Laceda

#7. Launch Instructions
Open the project folder.
Locate index.html.
Open index.html in a web browser (double-click it, or right-click and choose Open with your browser).

No installation or server is required. Make sure style.css and game.js stay in the same folder as index.html.

#8 Screenshots

-   **Screenshot 1:** \[screenshot of the game interface.\]
-   **Screenshot 2:** \[screenshot showing the waiting queue
    and customer queue numbers.\]
-   **Screenshot 3:** \[showing the next customer or
    serving operation.\]
-   **Screenshot 4:** \[screenshot showing the completion state
    after the target is reached.\]

-----------------------------------------------------------------------

## README Completion Check

-   [ ] Project title is included.
-   [ ] All group members are listed.
-   [ ] Gameplay instructions are included.
-   [ ] Queue data structure and its operations are explained.
-   [ ] Algorithms are explained.
-   [ ] Actual key functions are listed and explained.
-   [ ] Local launch instructions are included.
-   [ ] Screenshots of the game are included.

## Important

This README checklist follows the documentation items listed in the
term-project guide. The guide separately requires a public GitHub
repository containing organized, complete source code; a functional
browser game that runs locally by opening `index.html`; a printed
document and `README.md`; and a YouTube group demonstration with
participation by every member. The README does not replace those other
submission requirements.



