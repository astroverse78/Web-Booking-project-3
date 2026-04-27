const form = document.getElementById("form").addEventListener("submit",function (e){
    e.preventDefault()

    const email = document.getElementById("email").value 
    const pass = document.getElementById("pass").value
    const confirm = document.getElementById("con-pass").value


    if(email===""|| pass===""||confirm===""){
        alert("Fill All The Fields!")
    }
    else if(pass!=confirm){
        alert("Invaild Password!")
    }
    else{
        alert("Sign Up successful!")
        window.location="flylog.html"
        localStorage.setItem("email",email)
        localStorage.setItem("pass",pass)
    }
    document.getElementById("form").reset();
})





