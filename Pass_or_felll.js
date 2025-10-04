a= prompt("Enter your marks: ");
if (!isNaN(a)) {
  if ((a > 0) && (a < 39))
    {
     console.log("Fail");   
    } 
  else {
    console.log("Pass");
    } 
}
else {
  console.log("Invalid Input");
}