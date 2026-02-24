function login() {
    let id = document.getElementById("facultyId").value;
    let pass = document.getElementById("password").value;

    if(id !== "" && pass !== "") {
        window.location.href = "dashboard.html";
    } else {
        alert("Please enter Faculty ID and Password");
    }
}

function addSubject() {
    let course = document.getElementById("course").value;
    let semester = document.getElementById("semester").value;
    let code = document.getElementById("code").value;
    let name = document.getElementById("name").value;
    let propose = document.getElementById("propose").value;

    let table = document.getElementById("subjectTable");
    let row = table.insertRow();

    row.insertCell(0).innerHTML = course;
    row.insertCell(1).innerHTML = semester;
    row.insertCell(2).innerHTML = code;
    row.insertCell(3).innerHTML = name;
    row.insertCell(4).innerHTML = propose;
    row.insertCell(5).innerHTML = Math.floor(Math.random() * 100);
}