const form = document.getElementById("form").addEventListener("submit",function (e){
    e.preventDefault()

    const email = document.getElementById("email").value
    const pass = document.getElementById("pass").value

    const semail = localStorage.getItem("email")
    const spass = localStorage.getItem("pass")

    if(email ===" " || pass === ""){
        alert("fill The Required Fields")
    }
    else if(email===semail && pass===spass){
        alert("Login Successful!")
        window.location="home.html"
    }
    else{
        alert("Invalid Username Or Password!")
    }
     document.getElementById("form").reset()
})