let a = 5;
let isPrime =true;
if(a===0 || a===1)
{
    console.log("There Is no Prime Number for "+a);
}
else if(a>1)
{
    for(i=2;i<=a/2;i++)
    {
        if(a%i==0)
            {
                isPrime = false;
                break;
            }
    }
}
    if(isPrime)
    {
        console.log(a+" Is prime number");
    }
    else
    {
        console.log(a+" is Not a prime number")
    }

