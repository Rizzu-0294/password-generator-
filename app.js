const passwordBox = document.getElementById("password");
const copyImage = document.getElementById("copyImage");
const btn = document.getElementById("btn");
const length = 12;
const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+~`|}{[]:;?><,./-=";
const allCharacters = upperCase + lowerCase + numbers + symbols;

function generatePassword(){
    let password = "";
    for(let i = 0; i < length; i++){
        const randomIndex = Math.floor(Math.random() * allCharacters.length);
        password += allCharacters[randomIndex];
    }
    passwordBox.value = password;   

}
btn.addEventListener("click", generatePassword);
function copyPassword(){
    passwordBox.select();
    document.execCommand("copy");
    alert("Password copied to clipboard");
    
}
copyImage.addEventListener("click", copyPassword);