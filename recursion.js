// function printNumbers(num) {
//   if (num > 300) return; // base case (stop when num > 300)



//   console.log(num);
//   printNumbers(num + 1); // recursive call with next number
// }

// printNumbers(200);

// odd num between condition 
// function printOdd(num) {
//   if (num > 300) return; // base case

//   if (num % 3 == 0) {
//     console.log(num); // print only if odd
//   }

//   printOdd(num + 1); // recursive call
// }
// printOdd(200);    


// function addnum(num){
//     if (num>20)
//     return;

// console.log(num);
// addnum(num+1)
// }
// addnum(10)

// function fun1(callback,a,b){
//     console.log(a+b);
//     callback()
    
// }
// function fun2(){
//     console.log("jj");
// }
// fun1(fun2,5,1)

function fun7(name,callback){
     callback()
    console.log("mannnnnnn")
    
}

function fun8(name){
    console.log("gf")
}
fun7( "hello",fun8)
