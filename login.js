let emailInput = document.getElementById("emailInput")
let passwordInput = document.getElementById("passwordInput")
let loginBtn = document.getElementById("loginBtn")

let userData = {}

emailInput.addEventListener("input", (e) => {
    userData = {
        ...userData,
        email: e.target.value
    }
})

passwordInput.addEventListener("input", (e) => {
    userData = {
        ...userData,
        password: e.target.value
    }
})

loginBtn.addEventListener("click", () => {
    console.log(userData)
})

const loginUser = async() => {
    try {
        const res = await fetch("https://ilkinibadov.com/api/b/auth/login",
            {method: "POST",
             headers: {
              "Content-Type": "application/json"
              },
             body: JSON.stringify(userData)    
            })
        if(res.ok) {
              const data = await res.json()
              const token = data.accessToken || data.token
              localStorage.setItem("accessToken", token)
              console.log("accessToken:", token)              
              console.log(data)
              window.location.href='http://127.0.0.1:5500/homepage.html'}
            else {
              alert('Your password or email is incorrect')
            }   
    } catch (error) {
        console.error(error)
    }
}

loginBtn.addEventListener("click", () => loginUser())