let a=6;
if(a === 0)
{
    console.log("Factorial Of "+a+" is Zero");
}
else if(a < 0)
{
    console.log(" The Factorial Doesn't Exsist for negative numbers")
}
else
{
    let fact=1;
    for(i=1;i<=a;i++)
    {
        fact*=i;
        console.log(fact);
    }
}