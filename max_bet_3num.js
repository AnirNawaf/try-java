a= prompt("Enter 1st number: to check max number ");
b= prompt("Enter 2nd number: to check max number");
c= prompt("Enter 3nd number: to check max number");
if (!isNaN(a) && !isNaN(b) && !isNaN(c)) {
  if ((a > b) && (a > c)) {
    console.log("the max number is:", a);
  }
  else if ((b > c) && (b > a)) {
console.log("the max number is:", b); 
 }
   else {
console.log("the max number is:", c );
  }
} 
else {
  console.log("Invalid Input");
}