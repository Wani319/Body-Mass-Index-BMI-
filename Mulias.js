function calculateBMI(){
     const heightE1=document.getElementById("height").value;
     const weightE1=document.getElementById("weight").value;
    
     if (!heightE1 | !weightE1) {
        return alert("Please provide both height and weight")
     }

     // BMI=weight in(kg)/height in (m)**2

     const heightM=heightE1/100;
     const weightKg=weightE1;
     
     let BMI=weightKg/heightM**2;
     let result="";
     if (BMI<18.5){
        result="Under weight";
     }  else if(BMI>18.5 && BMI<25){
        result="Normal weight"
     } else if(BMI>25 && BMI<30){
        result="Over weight"
     } else {
        result="Obessed"
     }

     document.getElementById("result").innerText=`BMI results ${BMI.toFixed(2)} you are ${result}`
    
}