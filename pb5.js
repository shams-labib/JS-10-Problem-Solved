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

const studentsMarks = resultReport([99, 87, 67, 12 ,87]);
console.log(studentsMarks)
