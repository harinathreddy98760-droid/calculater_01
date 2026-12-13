const display=document.getElementById('display');
function add(input){
    display.value+=input;
}
function calc(){
    try{
    display.value=eval(display.value);
    }
    catch(error){
        display.value="error";
    }
}
function clear1(){
    display.value="";
}
