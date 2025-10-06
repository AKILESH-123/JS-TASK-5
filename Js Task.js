
    try {
      // Step 1: Ask for User’s Name
      let name = prompt("Enter your name:");

      if (!name) {
        alert("Name not entered. Exiting...");
        throw new Error("No name entered"); // stop execution
      }

      // Step 2: Confirm Order
      let confirmOrder = confirm("Hello " + name + "! Do you want to order food?");
      if (!confirmOrder) {
        alert("Goodbye! See you next time!");
        throw new Error("User cancelled order"); // stop execution
      }

      // Step 3: Display Menu (JSON object)
      let menu = {
        1: { item: "Pizza", price: 150 },
        2: { item: "Burger", price: 100 },
        3: { item: "Sandwich", price: 80 }
      };

      let choice = prompt("Choose an item:\n1 = Pizza (₹150)\n2 = Burger (₹100)\n3 = Sandwich (₹80)");

      if (!menu[choice]) {
        alert("Invalid choice!");
        throw new Error("Invalid food choice");
      }

      // Step 4: Ask for Quantity
      let qty = parseInt(prompt("Enter quantity:"));

      if (isNaN(qty) || qty < 1) {
        alert("Invalid quantity!");
        throw new Error("Invalid quantity entered");
      }

      // Step 5: Process the Bill with Promise
      let food = menu[choice];
      let total = food.price * qty;

      let processBill = new Promise((resolve, reject) => {
        if (total > 0) {
          resolve(`You ordered ${qty} ${food.item}${qty > 1 ? "s" : ""}. Total = ₹${total}`);
        } else {
          reject("Error calculating bill!");
        }
      });

      // Step 6: Show Result
      processBill
        .then((msg) => alert(msg))
        .catch((err) => alert(err));

    } catch (err) {
      // Step 7: Error Handling
      alert("Something went wrong: " + err.message);
    }
