let x = 50;
let y = 10;
let z;
let operator = '*';
switch(operator)
{
    case '+':
        z=x+y;
        console.log(z);
        break;
    case '-':
        z=x-y;
        console.log(z);
        break;
    case '*':
        z=x*y;
        console.log(z);
        break;
    case '/':
        z=x/y;
        console.log(z);
        break;
    default:
        console.log("Enter Valid operator!!!")
}


let a = 5;
let b = 5;
let add = a+b;
sub = a - b;
mul = a * b;
div = a / b;
let symbol = "*";
if(symbol === "+")
{
    console.log(add);
}
else if(symbol === "-")
{
    console.log(sub);
}
else if(symbol === "*")
{
    console.log(mul);
}
else if(symbol === "/")
{
    console.log(div);
}
else{
    console.log("Enter the Valid Operator")
}