function maskPassword(pass) {
    let str = ""
    for (let index = 0; index < pass.length; index++) {
        str += "*"
    }
    return str
}
function copyText(txt) {
    navigator.clipboard.writeText(txt).then(
        () => {
            document.getElementById("alert").style.display = "inline"
            setTimeout(() => {
                document.getElementById("alert").style.display = "none"

            }, 2000);
        },
        () => {
            alert("failed")
        },
    );
}
    const deletePassword = (website, username) => {
    let data = localStorage.getItem("passwords");
    let arr = JSON.parse(data);

    // Filter out the matching entry
    let arrUpdated = arr.filter((e) => {
        return !(e.website === website && e.username === username);
    });

    localStorage.setItem("passwords", JSON.stringify(arrUpdated));
    alert(`Successfully deleted ${website}'s password for ${username}`);
    showPasswords();
}

// Logic to  fill the table
const showPasswords = () => {
    let tb = document.querySelector("table")
    let data = localStorage.getItem("passwords")
    if (data == null || JSON.parse(data).length == 0) {
        tb.innerHTML = "No data to Show"
    }
    else {
        tb.innerHTML = `<tr>
                <th>Website</th>
                <th>Username</th>
                <th>Password</th>
                <th>Delete</th>
            </tr>`
        let arr = JSON.parse(data);
        str = ""
        for (let index = 0; index < arr.length; index++) {
            const element = arr[index];

            str += `<tr>
        <td>${element.website} <img onclick="copyText('${element.website}')" src="copy.svg" alt="Copy Button" width="24" height="24">
</td>
        <td>${element.username} <img onclick="copyText('${element.username}')" src="copy.svg" alt="Copy Button" width="24" height="24">
</td>
        <td>${maskPassword(element.password)} <img onclick="copyText('${element.password}')" src="copy.svg" alt="Copy Button" width="24" height="24">
</td>
        <td><button class="btnsm" onclick="deletePassword('${element.website}', '${element.username}')">Delete</button></td>
     </tr>`
        }
        tb.innerHTML = tb.innerHTML + str
    }
    website, value = ""
    username, value = ""
    password, value = ""
}

console.log("Working");
showPasswords()
document.querySelector(".btn").addEventListener("click", (e) => {
    e.preventDefault()
    const website = document.getElementById("website");
    const username = document.getElementById("username");
    const password = document.getElementById("password");
    console.log("Clicked")
    console.log(username.value, password.value)
    let passwords = localStorage.getItem("passwords")
    console.log(passwords)
    if (passwords == null) {
        let json = []
        json.push({ website: website.value, username: username.value, password: password.value })
        alert("Password Saved");
        localStorage.setItem("passwords", JSON.stringify(json))
    } else {
        let json = JSON.parse(localStorage.getItem("passwords"))
        json.push({ website: website.value, username: username.value, password: password.value })
        alert("Password Saved");
        localStorage.setItem("passwords", JSON.stringify(json))
    }
    showPasswords()
})