const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];



let passWordOne = document.getElementById("password1")
let passWordTwo = document.getElementById("password2")
let randomNum1 = 0
let randomNum2 = 0
let lengthSlider = document.getElementById("lengthslider");
let numberOn = false
let symOn = true
let char = 0
let numChar = []
let symChar = []


function generatePassword(){
    let passwordGen1 = ""
    let passwordGen2 = ""
    let passwordLength = parseInt(lengthSlider.value);
    for (let i = 0; i < passwordLength; i++){
        let randomNum1 = Math.floor(Math.random()*characters.length)
        let randomNum2 = Math.floor(Math.random()*characters.length)
        passwordGen1 += characters[randomNum1]
        passwordGen2 += characters[randomNum2]
        console.log(passwordLength)
    }
    passWordOne.textContent = passwordGen1
    passWordTwo.textContent = passwordGen2
}



