function loginCheck(){
    
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    const correctName = "sheraz khan";
    const correctEamil = "sheraz@gmail.com";
    const correctPassword = "sheraz123";

    if(name === correctName && email === correctEamil && password === correctPassword){
        alert("✅ Login Successful!");
    }else{
       alert("❌ Invalid credentials. Please try again.");
    }

    return false;
};


