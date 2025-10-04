a = prompt("Enter a year: ");
if (!isNaN(a)) {
    if (a % 4 == 0){
        console.log(" leap year.");
    } 
    else {
        console.log(" not leap year.");
    }
}
 else {
    console.log("Invalid Input");
}