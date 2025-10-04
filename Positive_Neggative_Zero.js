
num = prompt("Enter a number: to check Positive, Neggative or Zero ");

  if (!isNaN(num)) {

    if (num < 0) {
      console.log("Negative");
    }
   else if (num == 0) {
      console.log("Zero");
    } 
     else {
      console.log("Positive");
    } 
  }
   else {
    console.log("Invalid input");
  }