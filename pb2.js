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

console.log(onlyCharacter("Cy   bar- At  tac k  "));

