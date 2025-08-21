const greet=require('./app');

if(greet()==="Hello from DevOps!"){
    console.log("Test passed");
    process.exit(0);
}else{
    console.log("Test Failed");
    process.exit(1);
}