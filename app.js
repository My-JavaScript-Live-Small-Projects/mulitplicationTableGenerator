// function tableGenerator(){
//     let number = document.getElementById('input').value;
//     let limit = document.getElementById('input2').value;
//     let display = document.getElementById('result');
//     console.log(number);
//     console.log(limit);
//     for(let i = 0;i <= limit;i++){
//         display.innerHTML += `<li>${number}x${limit} = ${number * i}</li>`
//     }
// }

function tableGenerator() {
      let number = document.getElementById('input').value;
      let limit = document.getElementById('input2').value;
      let display = document.getElementById('result');

      display.innerHTML = ""; // clear previous results

      if (number === "" || limit === "" || number <= 0 || limit <= 0) {
        display.innerHTML = "<li>Please enter a valid number and limit!</li>";
        return;
      }

      for (let i = 1; i <= limit; i++) {
        display.innerHTML += `<li>${number} × ${i} = ${number * i}</li>`;
      }
    }