const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T",
    "U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r",
    "s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@",
    "#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let passwordEl1 = document.getElementById("password1")
let passwordEl2 = document.getElementById("password2")

function createRandomPassword(){
    let password = ""
    let passwordLength = 12
    
    for(i=0; i<passwordLength; i++){
        let randomNumber = Math.floor(Math.random()*characters.length)
        
        password += characters[randomNumber]
    }
    
    return password
}

function generatePasswords(){
    let randomNumberone = Math.floor( Math.random() * characters.length )
    let randomNumbertwo = Math.floor( Math.random() * characters.length )
    
    passwordEl1.textContent = createRandomPassword()
    passwordEl2.textContent = createRandomPassword()
    
    
}






