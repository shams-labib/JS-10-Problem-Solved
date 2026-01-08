function totalFine(fine) {
     if(typeof fine !== "number" ||  fine <= 0) {
        return "Invalid";
     }
     const extraFine = 20/100 * fine;
     const extraCharge = 30;

     const totalFine = fine + extraFine + extraCharge;

     return totalFine;
 }
 

// Problem 2 solving

function onlyCharacter(str){
   if(typeof str !== 'string') {
    return "Invalid";
   }

   const string = str.split(" ");
   const join = string.join("");
   const upperCase = join.toUpperCase();

   return upperCase;
}

// Problem number 03

function bestTeam(player1, player2) {
    if(typeof player1 !== "object" || typeof player2 !== "object") {
        return 'Invalid';
    }
    const team1 = player1.foul + player1.cardY + player1.cardR;
    const team2 = player2.foul + player2.cardY + player2.cardR;

    if(team1 < team2) {
        return "Germany";
    }
    else if(team2 < team1){
        return "France";
    }
    else {
        return "Tie";
    }
}


// Problem Number 4

function isSame(num1 , num2){
   if(!Array.isArray(num1) || !Array.isArray(num2)){
    return "Invalid";
   }
   if(num1.length !== num2.length){
    return false;
   }
   for(let i = 0; i < num2.length; i++) {
    if(num1[i] !== num2[i]){
        return false;
    }
   }
   return true;
}

const arrayName = isSame({data: [2 , 5 , 6] } , [2 , 5 , 6]);
console.log(arrayName);