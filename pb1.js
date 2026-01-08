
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

const total = totalFine("Gorib tai ticket katinai");
console.log(total);