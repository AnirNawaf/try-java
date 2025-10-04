a = prompt("Enter your marks: ");
if (!isNaN(a)) {
    if (a<33){
         console.log("Grade F");
    }
    else if((a>=80) && (a<=100) ){
         console.log("Grade A+");
    }


    else if((a>=70) && (a<80) ){
         console.log("Grade A");
    }
    
    else if((a>=60) && (a<70) ){
         console.log("Grade A-");
    }
      
    else if((a>=50) && (a<60) ){
         console.log("Grade b");
    }
      
    else if((a>=40) && (a<50) ){
         console.log("Grade c");
    }
      
    else if((a>=33) && (a<40) ){
         console.log("Grade D");
    }
    
    else{
        console.log("F");
    } 
}
else{
    console.log("Invalid Inpu");
}