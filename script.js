var nameIn = document.getElementById("nameIn")
var ageIn = document.getElementById("ageIn")
var courseIn = document.getElementById("courseIn")
var emailIn = document.getElementById("emailIn")

var outputTable = document.getElementById("outputTable")

function save()
{
    var tr = document.createElement("tr")
    var nameOut = document.createElement("td")
    var ageOut = document.createElement("td")
    var genderOut = document.createElement("td")
    var courseOut = document.createElement("td")
    var emailOut = document.createElement("td")
    var deleteButton = document.createElement("td")

    nameOut.textContent = nameIn.value
    ageOut.textContent = ageIn.value
    genderOut.textContent = document.querySelector('input[name="gender"]:checked').value
    courseOut.textContent = courseIn.value
    emailOut.textContent = emailIn.value
    deleteButton.innerHTML = "<button onclick='deleteData(event)' class='delete'>Delete</button>"

    tr.appendChild(nameOut)
    tr.appendChild(ageOut)
    tr.appendChild(genderOut)
    tr.appendChild(courseOut)
    tr.appendChild(emailOut)
    tr.appendChild(deleteButton)
    outputTable.appendChild(tr)
}

function deleteData(event)
{
    event.target.parentElement.parentElement.remove()
}