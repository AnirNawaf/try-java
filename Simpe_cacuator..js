a= prompt("Enter 1st num: ");
b = prompt("Enter 2nd num: ");
c = prompt("Enter operator (+,-,*,/): ");
if (!isNaN(a) && !isNaN(b)) {
  a = parseFloat(a);
  b = parseFloat(b);
  if (c == "+") {
    console.log("The sum is:", a + b);
  } 
  else if (c =="-") {
    console.log("The difference is:", a - b);
  }
   else if (c = "*") {
    console.log("The product is:", a * b);
  }
   else if (c == "/") {
    
    if (a !== 0) {
      console.log("The quotient is:", a / b);
    }
     else {
      console.log("Error");
    }

  }
   else {
    console.log("Invalid");
  }
}
 else {
  console.log("Invalid Input");
}