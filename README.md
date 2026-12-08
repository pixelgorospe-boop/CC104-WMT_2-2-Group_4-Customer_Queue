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


