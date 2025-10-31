let num1=5;
let num2=5;


let el1=document.getElementById("num1").textContent=num1;
let el2=document.getElementById("num2").textContent=num2;
let sum=document.getElementById("sum");


function addition(){
    sum.textContent+=el1+el2;
};
function subtraction(){
    sum.textContent+=el1-el2;
};
function multiplication(){
    sum.textContent+=el1*el2;
};
function division(){
    sum.textContent+=el1/el2;
}; 
