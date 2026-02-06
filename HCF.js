let a = 12;
let b = 18;
let high = 0;
for(i=1;i<=a && b;i++)
{
    if(a%i==0 && b%i==0)
    {
        
        if(i>high)
        {
            high = i;
        }
    }
    
}
console.log(high)