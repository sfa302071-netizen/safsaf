let defaultStudents = [
    { name: "صفاء إسماعيل يوسف", total: 265, avg: "88.3", rafa: "0.0", result: "ناجح" },
    { name: "الاء يوسف محمد", total: 155, avg: "51.7", rafa: "0.0", result: "راسب" },
    { name: "عمرو أحمد يوسف", total: 150, avg: "50.0", rafa: "2.0", result: "ناجح برأفة" }
];

let students = JSON.parse(localStorage.getItem("students")) || defaultStudents;

showStudents();

function addStudent() {
    let name = document.getElementById("name").value;
    let subject1 = Number(document.getElementById("sub1").value);
    let subject2 = Number(document.getElementById("sub2").value);
    let subject3 = Number(document.getElementById("sub3").value);
    let attendance = Number(document.getElementById("attendance").value);

    if (name == "") {
        alert("اكتبي الاسم الاول");
        return;
    }

    let total = subject1 + subject2 + subject3;
    let avg = total / 3;
    let rafa = 0;
    let result = "";

    if (avg >= 50 && attendance >= 75) {
        result = "ناجح";
    } else if (avg >= 45 && avg < 50 && attendance >= 75) {
        rafa = 50 - avg;
        avg = 50;
        total = total + rafa * 3;
        result = "ناجح برأفة";
    } else {
        result = "راسب";
    }

    let student = {
        name: name,
        total: total,
        avg: avg.toFixed(1),
        rafa: rafa.toFixed(1),
        result: result
    };

    students.push(student);
    localStorage.setItem("students", JSON.stringify(students));
    showStudents();

    document.getElementById("name").value = "";
    document.getElementById("sub1").value = "";
    document.getElementById("sub2").value = "";
    document.getElementById("sub3").value = "";
    document.getElementById("attendance").value = "";
}

function showStudents() {
    let table = document.getElementById("tableBody");
    table.innerHTML = "";
    for (let i = 0; i < students.length; i++) {
        table.innerHTML += "<tr><td>" + students[i].name + "</td><td>" + students[i].total + "</td><td>" + students[i].avg + "</td><td>" + students[i].rafa + "</td><td>" + students[i].result + "</td></tr>";
    }
}