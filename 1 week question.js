console.log(Math.trunc(Math.random()* 10));
let obj=[
    {name:"manhar",transaction:[100,-50,100,600,-500,-700]},
     {name:"shinas",transaction:[10,-100,300,457,-45600,100000]},
     {name:"hanan",transaction:[100,-200,1040,5500,-500,-700]}
    ]
    
    for (let i in obj){
        console.log(obj[i].transaction)
    }
    
    
    let arr=["fsdf",1,2,3,"jgfd"]
    
    for(let i of arr){
        console.log(i)
    
    let obj=[
        {name:"manhhh",age:65},
                {name:"manhhh",age:20},        {name:"mmnn",age:35},        {name:"nhhh",age:15},
    ]
    let ages=obj.filter(a=>a.age===20)
    console.log(ages)
    const car={ name:"swift",model:3454,color:"redd",}
    const{name,model,color}=car
    console.log(name)
    
    
    
    function fun1(name,callback){
        console.log("hii broo")
        callback(name);
        
    }
      function fun2(name){
          console.log("hhhhello",name)
      }
      fun1("manhar",fun2)
       
       
       
      function fun1(a,b,callback){
          console.log(a+b)
          callback();
           
      }
      function fun2(){
          console.log("this is the sum")
      }
       
      fun1(10,5,fun2)
    
    
    
    recursionn---
    function addnum(num){
    if (num>20)
    return;

console.log(num);
addnum(num+1)
}
addnum(10)