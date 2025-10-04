age= prompt("Enter age: to check eligible  or not eligible for vot ");
if(!isNaN(age))
    {
    if(age<18)
        { console.log("Not Eligible for vote");
        }
    else {
        console.log("Eligible for vote");
    }
}
else {
    console.log("Invalid Input");
}