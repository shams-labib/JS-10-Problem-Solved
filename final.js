// Problem Number 1

function totalFine( fare ) {
          // You have to write your code here
          if(typeof fare !== "number" || fare <= 0){
            return "Invalid";
          }
          const ticketCharge = 20/100 * fare;
          const extraCharge = 30;
          const totalCost = fare + ticketCharge + extraCharge;
          
          return totalCost;
}

// Problem Number 02

function  onlyCharacter( str ) {
          // You have to write your code here
          if(typeof str !== 'string') {
            return "Invalid";
          }

          const string = str.split(" ");
          const adjust = string.join("");

          const upperCase = adjust.toUpperCase();
          return upperCase;
}


// Problem number 03

function  bestTeam( player1, player2 ) {
          // You have to write your code here
          if(typeof player1 !== "object" || typeof player2 !== "object" || player1 === null || player2 === null) {
            return "Invalid";
          }

          const identify1 = player1.foul + player1.cardY + player1.cardR;
          const identify2 = player2.foul + player2.cardY + player2.cardR;

          if(identify1 > identify2) {
             return "France";
          }
          else if(identify1 < identify2){
            return "Germany";
          }
          else {
            return "Tie";
          }
}

// Problem number 04

function  isSame(arr1 , arr2 ) {
          // You have to write your code here
          if(!Array.isArray(arr1) || !Array.isArray(arr2)) {
            return 'Invalid';
          }

          if(arr1.length !== arr2.length) {
            return false;
          }

          for(let n = 0; n < arr1.length; n++) {
            if(arr1[n] !== arr2[n]){
                return false;
            }
          }
          return true;

}


// Problem Number 5

function  resultReport( marks ) {
          if(!Array.isArray(marks)){
            return "Invalid";
          }
          if (marks.length === 0) {
          return { finalScore: 0, pass: 0, fail: 0 };
    }

          let totalMarks = 0;
          let passStudents = 0;
          let failStudents = 0;
          
          for(let n = 0; n <marks.length; n++ ){
             let mark = marks[n];
             totalMarks = totalMarks + mark;

             if(mark >= 40) {
                passStudents = passStudents + 1;
             }
             else {
                failStudents = failStudents + 1;
             }
          }

          const markDivision = totalMarks / marks.length;
          const avarage = Math.round(markDivision);
          
          return {
            finalScore: avarage, pass: passStudents, fail: failStudents
          }
}