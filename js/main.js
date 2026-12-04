let defaultStudents = [
  { name: "صفاء إسماعيل يوسف", sub1: 90, sub2: 88, sub3: 87, total: 265, avg: "88.3", rafa: "0.0", result: "ناجح", attendance: 90 },
  { name: "الاء يوسف محمد", sub1: 40, sub2: 60, sub3: 55, total: 155, avg: "51.7", rafa: "0.0", result: "راسب", attendance: 85 },
  { name: "عمرو احمد يوسف", sub1: 48, sub2: 48, sub3: 48, total: 150, avg: "50.0", rafa: "2.0", result: "ناجح برأفة", attendance: 80 }
];

let students = JSON.parse(localStorage.getItem("students")) || defaultStudents;
if (!students[0] || students[0].sub1 === undefined) {
  students = defaultStudents;
  localStorage.setItem("students", JSON.stringify(students));
}

function saveStudents() {
  localStorage.setItem("students", JSON.stringify(students));
}

function showStudents() {
  let tbody = document.getElementById("tableBody");
  tbody.innerHTML = "";
  students.forEach((s, i) => {
    tbody.innerHTML += `<tr>
      <td>${s.name}</td>
      <td>${s.sub1}</td>
      <td>${s.sub2}</td>
      <td>${s.sub3}</td>
      <td>${s.total}</td>
      <td>${s.avg}</td>
      <td>${s.rafa}</td>
      <td>${s.result}</td>
      <td>${s.attendance}</td>
    </tr>`;
  });
}

function addStudent() {
  let name = document.getElementById("name").value;
  let sub1 = parseFloat(document.getElementById("sub1").value);
  let sub2 = parseFloat(document.getElementById("sub2").value);
  let sub3 = parseFloat(document.getElementById("sub3").value);
  let attendance = parseFloat(document.getElementById("attendance").value);

  if (!name || isNaN(sub1) || isNaN(sub2) || isNaN(sub3)) return;

  let total = sub1 + sub2 + sub3;
  let avg = total / 3;
  let rafa = 0;
  let result = "";

  if (sub1 < 45 || sub2 < 45 || sub3 < 45) {
    result = "راسب";
  } else if (sub1 < 50 || sub2 < 50 || sub3 < 50) {
    if (sub1 < 50) rafa += (50 - sub1);
    if (sub2 < 50) rafa += (50 - sub2);
    if (sub3 < 50) rafa += (50 - sub3);
    total += rafa;
    avg = total / 3;
    result = "ناجح برأفة";
  } else {
    result = "ناجح";
  }

  students.push({ name, sub1, sub2, sub3, total, avg: avg.toFixed(1), rafa: (rafa / 3).toFixed(1), result, attendance });
  saveStudents();
  showStudents();
}

function deleteStudent(i) {
  students.splice(i, 1);
  saveStudents();
  showStudents();
  function activateRafa() {
  let needy = students.filter((s) => {
    let avg = (s.sub1 + s.sub2 + s.sub3) / 3;
    return avg >= 40 && avg < 50;
  });

  needy.forEach((s) => {
    s.rafa = 5;
    s.result = "ناجح برأفة";
  });

  students.forEach((s) => {
    let avg = (s.sub1 + s.sub2 + s.sub3) / 3;
    if (!(avg >= 40 && avg < 50)) {
      s.rafa = 0;
      s.result = avg >= 50 ? "راسب" : "ناجح";
    }
  });

  let total = 0;
  needy.forEach((s) => {
    let avg = (s.sub1 + s.sub2 + s.sub3) / 3;
    total += avg + 5;
  });

  let generalAvg = needy.length > 0 ? total / needy.length : 0;

  showStudents();

  document.getElementById("reportBox").innerHTML = `
    <p>عدد المتعثرين: ${needy.length}</p>
    <p>اسمائهم: ${needy.length > 0 ? needy.map((s) => s.name).join(" - ") : "مفيش"}</p>
    <p>المتوسط بعد الرأفة: ${generalAvg.toFixed(1)}</p>
  `;
}
  
