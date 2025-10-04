
num = prompt("Enter a number: to check Even or Odd ");

if (!isNaN(num)) {
  if (num % 2 == 0) {
    console.log("Even");
  }
   else {
    console.log("Odd");
  }
}
 else {
  console.log("Invalid Input");
}