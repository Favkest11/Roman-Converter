let numberGiven =document.getElementById("number");
let output=document.getElementById("output");
let convertBtn=document.getElementById("convert-btn");
let romanNumberal = ["M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "VIII", "VII", "VI", "V", "IV", "III", "II", "I"];
let arabicNumberal = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1];

convertBtn.addEventListener("click",()=>{
    let result = "";
  let number = parseInt(numberGiven.value);
  if(number<=0){
    alert("Please enter a number greater than or equal to 1");
    return;
  }
  else if(numberGiven.value===""){
    alert("Please enter a valid number");
    return;
  }
for (let i = 0; i < arabicNumberal.length; i++) {
    while (number >= arabicNumberal[i]) {
        number-= arabicNumberal[i];
        result += romanNumberal[i];
    }
}
output.innerText=result;
})


