function square(){
    let num = document.getElementById('num');
    let msg = document.getElementById('msg');
    let number = Number(num.value);
    let square = Math.sqrt(number).toFixed(1);
    msg.textContent = `The Square Root of ${number} = ${square}`;
    msg.style.background = "black";
    msg.style.border = "3px solid red";
    msg.style.borderRadius = " 5px";
    num.value = "";
}
function cube(){
    let num = document.getElementById('num');
    let msg = document.getElementById('msg');
    let number = Number(num.value);
    let square = Math.cbrt(number).toFixed(1);
    msg.textContent = `The Cube Root of ${number} = ${square}`;
    msg.style.background = "black";
    msg.style.border = "3px solid green";
    msg.style.borderRadius = " 5px";
    num.value = "";
}