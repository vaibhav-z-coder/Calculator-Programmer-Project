let display=document.querySelector(".resContainer")

function appendValue(text){
    if(display.innerHTML=='0' || display.innerHTML==="Error" || display.innerHTML==="Infinity"|| display.innerHTML==="NaN"){
        display.innerHTML=text
        return;
    }
 
display.innerHTML=`${display.innerHTML}${text}`

}
function clearDisplay(){
    display.innerHTML='0'
}
function calculate(){

    try{

        display.innerHTML=eval(display.innerHTML)  
    }
    catch{
        display.innerHTML="Error"
    }
}
