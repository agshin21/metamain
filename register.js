let firstName = document.getElementById("firstName")
let lastName = document.getElementById("lastName")
let emailInput = document.getElementById("emailInput")
let passwordInput = document.getElementById("passwordInput")
let submitBtn = document.getElementById("submitBtn")

let userData = {}

firstName.addEventListener("input", (e) => {
    userData = {
        ...userData,
        firstname: e.target.value
    }
})

lastName.addEventListener("input", (e) => {
  userData = {
    ...userData,
    lastname: e.target.value
  }
})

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

submitBtn.addEventListener("click", (e) => {
    e.preventDefault()
    console.log(userData)
    newUser(userData)
})


const newUser = async(userData) => {
    try {
        const res = await fetch('https://ilkinibadov.com/api/b/auth/register',{
            method: 'POST',
            headers: {
                'Content-Type' : 'application/json'
            },
            body: JSON.stringify({
                firstname: userData.firstname,
                lastname: userData.lastname,
                email: userData.email,
                password: userData.password
            })
        })
        const data = await res.json()
        console.log(data)
        if(res.ok) {
            window.location.href = 'http://127.0.0.1:5500/login.html'
        } else {
            console.error(data)
        }
    } catch (error) {
        console.error(error)
    }
}