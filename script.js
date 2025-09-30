const input = document.getElementById("display");
const buttons = document.querySelectorAll('button');

let str = '';

for(let i=0;i<buttons.length;i++){
    let buttonsElement = buttons[i];
    buttonsElement.addEventListener('click', (e) => {
        if(e.target.innerHTML === 'AC'){
            str = '';
            input.value = str;
        }
        else if(e.target.innerHTML === 'DEL'){
            str = str.slice(0, -1);
            input.value = str;
        }
        else if(e.target.innerHTML === '='){
            str = eval(str);
            input.value = str;
        }
        else{
            str += e.target.innerHTML;
            input.value = str;
        }
    });
}