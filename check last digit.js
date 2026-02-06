let a = 24;
let b = 64;
let c = 14;

let Result1 = a % 10;
let Result2 = b % 10;
let Result3 = c % 10;

if(Result1 === Result2 && Result1 == Result3)
{
    console.log(`${a} , ${b} , ${c} all these Numbers have same last digit`);
}
else if(Result1 == Result2 && Result1 != Result3)
{
        console.log(c+" doesn't have same last digit as "+a+" and "+b )
}
else if(Result1 != Result2 && Result1 == Result3)
{
        console.log(b+" doesn't have same last digit as "+a+" and "+c )
}
else if(Result2 == Result3 && Result2 != Result1)
{
        console.log(a+" doesn't have same last digit as "+b+" and "+c )
}
else
{
    console.log(` All these Numbers have Different last digit`);
}