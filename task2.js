function totalFine( fare ){
    if(typeof fare !== "number" || fare <= 0){
        return "Invalid";
    }

    const extraCharge = fare * 20/100;
    const extraFine = 30;

    const total = fare + extraFine + extraCharge;

    return total;
}

// Problem number 2

function onlyCharacter( str ){
    if(typeof str !== 'string'){
        return "Invalid";
    }
    const split = str.split(" ");
    const join = split.join("");
    
    const upperCase = join.toUpperCase();
    return upperCase;
}

// Problem number 3

function  bestTeam(player1, player2){
    if(typeof player1 !== "object" || typeof player2 !== "object"){
        return "Invalid";
    }
    const team1 = player1.foul + player1.cardY + player1.cardR;
    const team2 = player2.foul + player2.cardY + player2.cardR;
    
    if(team1 < team2){
        return "Brazil";
    }
    else if(team2 < team1) {
        return "Argentina";
    }
    else{
        return "Tie";
    }
}

// Problem number 4

function isSame(num1, num2){
    if(!Array.isArray(num1) || !Array.isArray(num2)) {
        return "Invalid";
    }
    
    if(num1.length !== num2.length){
        return false;
    }
    
    for(let i = 0; i < num1.length; i++ ) {
         if(num1[i] !== num2[i]) {
            return false;
         }
    }
    return true;

}

// Problem number 5

function resultReport(array){
    if(!Array.isArray(array)){
        return "Invalid";
    }

    let totalMark = 0;
    let passMark = 0;
    let failMark = 0;
   
    for(let i = 0; i < array.length; i++){
        let mark = array[i];
        totalMark = totalMark + mark;
        
        if(mark >= 40){
            passMark = passMark + 1;
        }
        else {
            failMark = failMark + 1;
        }
    }
    const avarage = totalMark / array.length;
    const round = Math.round(avarage);
    return {
        finalMark : round,
        pass : passMark,
        fail : failMark
    }
}
console.log(resultReport([99, 87, 67, 12 ,87]));