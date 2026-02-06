let n = 153;
let newn = n.toString();
let N1=newn.charAt(0);
let N2=newn.charAt(1);
let N3=newn.charAt(2);
No1=Number(N1);
No2=Number(N2);
No3=Number(N3);
No1=No1*No1*No1;
No2=No2*No2*No2;
No3=No3*No3*No3;
let Result = No1+No2+No3;
if(n === Result)
{
    console.log(n+" Is an Armstrong Number");
}
else
{
    console.log(n+" is Not an Armstrong number");
}