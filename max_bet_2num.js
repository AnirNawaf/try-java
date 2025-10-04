a = prompt("Enter 1st number: to check max numbrt ");
b = prompt("Enter 2nd number: to check max numbrt");

if (!isNaN(a) && !isNaN(b)) 
    {
  if (a > b) {
        
        console.log("The max num is:", a) ;

    }
  else {
    console.log("The max num is:", b);

  }
}
 else {
  console.log("Invalid Input");
}