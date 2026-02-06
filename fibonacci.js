let n = 6;
let fnum = 0;
let snum = 1;
let fib;
for(i=1;i<=n;i++)
{
    console.log(fnum);
    fib = fnum+snum;
    fnum = snum;
    snum = fib;
}