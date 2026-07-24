let shoppingList = ["Escalade", "GT4", "Urus", "RS6", "E63"];

// Task 1: Using displayItems
//used the function displayItem together with join method, then used \n to create a newline btwn each element
function displayItems() {
  return shoppingList.join("\n");
}
console.log(displayItems());

//Task 2: addItem
// used the addItem function with the push method, then joined the list using \n to create a newline between each element

function addItem(item) {
  shoppingList.push(item);
  console.log(shoppingList.join("\n"));
  return shoppingList;
}
addItem("SVJ");

//Task 3: Remove an item
// Used indexOf method to find the index of the item, then an if statement to determine what prints out if item is not found, then used splice method to remove item if found

function removeItem(item) {
  const index = shoppingList.indexOf(item);

  if (index === -1) {
    console.log("Item not found.");
    return shoppingList;
  }

  shoppingList.splice(index, 1);
  console.log(shoppingList.join("\n"));
  return shoppingList;
}

removeItem("Tesla");

//Task 4: Search for an item
// used the function SearchItem with the indexOf method to find the index of the item ,then an if else statement
// $ inserts value of item variable directly into a string
function searchItem(item) {
  if (shoppingList.includes(item)) {
    console.log(`"${item}" exists in the list.`);
    return true;
  } else {
    console.log(`"${item}" does not exist in the list.`);
    return false;
  }
}

searchItem("Tesla"); 

//Task 5: Count the items
//used the length method 
console.log(shoppingList.length);

//Task 6: Create a priority list
// Used the slice method to create a new array
const firstThree = shoppingList.slice(0, 3);

console.log(firstThree);

// Task 7: I have called each function right below the task for ease of follow through.