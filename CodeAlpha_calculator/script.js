let display = document.getElementById('display');
let buttons = document.querySelectorAll('.buttons button');

let str = "";
let arr = Array.from(buttons);

arr.forEach(button => {
    button.addEventListener('click', (e) => {
        if(e.target.innerHTML == '='){  // equals button
            str = eval(str);
            display.value = str;
        } else if(e.target.innerHTML == 'AC'){  // AC button
            str = "";
            display.value = str;
        }   else if (e.target.id == 'del'){  // delete button
            str = str.slice(0, -1);
            display.value = str;
        }   else {
            str += e.target.innerHTML;
            display.value = str;
        }
        
        
    });
});