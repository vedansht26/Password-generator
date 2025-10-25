const characters =["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
    "a","b","c","d","e","f","g","h","i","j",
    "k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z",
     "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@",
     "#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];
let password1=document.getElementById("pass1")
let password2=document.getElementById("pass2")




function generpass1(){
   let pass1=[]
   for(let i=1;i<13;i++){
   let value = characters[Math.floor(Math.random()*characters.length)]
      pass1.push(value) 
   }  
 let pass1f= pass1.join(" ");
 password1.textContent= "'"+pass1f+"'"
}

function generpass2(){
   let pass2=[]
   for(let i=1;i<13;i++){
   let value2 = characters[Math.floor(Math.random()*characters.length)]
      pass2.push(value2) 
   }
 

let pass2f= pass2.join(" ");
password2.textContent="'"+pass2f+"'"
}

function clearpassword(){
  password1.textContent= "' '"
  password2.textContent="'  '"
}