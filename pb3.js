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






const  arrayObject = bestTeam({ name: "Germany", foul: 12, cardY: 0, cardR: 0 },
{ name: "Sweden", foul: 7, cardY: 4, cardR: 1 }
)

    console.log(arrayObject);