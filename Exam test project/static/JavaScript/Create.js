//create account form
createAccountForm.addEventListener("submit", async (e) => {
    e.preventDefault()
    const firstName = document.getElementById("createFirstName").value
    const lastName = document.getElementById("createLastName").value
    const email = document.getElementById("createEmail").value
    const password = document.getElementById("createPassword").value
    try {
        const response = await fetch("/account", {
            method: "POST",
            body: JSON.stringify({ firstName, lastName, email, password}),
            headers: {"Content-Type": "application/json"},
        })
        const data = await response.json()
        if (data.success) {
            loginModal.setAttribute("aria-hidden", "true")
            loginButton.hidden = true
            accountLink.hidden = false
        }
        else {
            alert(data.message)
        }
    }
    catch (error) {console.error("create account error:", error)}
})
