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

ALGORITHMS- DEGUZMAN PART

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

