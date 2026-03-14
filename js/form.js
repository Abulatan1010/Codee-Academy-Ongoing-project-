document.addEventListener("DOMContentLoaded", function(){
let passwordInput = document.getElementById("pass");
let showPasswordCheckbox = document.getElementById("show");


    if(!passwordInput || !showPasswordCheckbox ){
            console.error("Password input or check box not found!")
        }

        showPasswordCheckbox.addEventListener("keyword",function(){
            if (this.checked){
                passwordInput.type = "text"; // show password

            }
            else {
                passwordInput.type = "password"; // hide password
            }
        
        });
});