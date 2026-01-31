function greet(name){
    console.log("HELLO, "+name+"!");
}
greet(yash);
greet(riya);

function scopeTest(){
    if(true){
        var x=10;
        let y=20;
        const z=30;
        console.log("Inside block:");
        console.log("x=",x);
        console.log("y="+y);
        console.log("z="+z);
    }
      console.log("outside block:");
        console.log("x=",x);
        console.log("y="+y);
        console.log("z="+z);
}
scopeTest();