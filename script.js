// Sample enrollment records from the case study.
const enrollments = [
  { studentName: "Arun", rollNumber: "101", courseName: "JavaScript", department: "CSE", status: "Enrolled" },
  { studentName: "Priya", rollNumber: "102", courseName: "React JS", department: "CSE", status: "Enrolled" },
  { studentName: "Kumar", rollNumber: "103", courseName: "JavaScript", department: "CSE", status: "Pending" },
  { studentName: "Divya", rollNumber: "104", courseName: "Python", department: "IT", status: "Enrolled" },
  { studentName: "Ravi", rollNumber: "105", courseName: "Python", department: "IT", status: "Enrolled" }
];

const departmentFilter = document.querySelector("#department-filter");
const courseFilter = document.querySelector("#course-filter");
const recordsBody = document.querySelector("#records-body");
const emptyState = document.querySelector("#empty-state");

function setOptions(select, values, firstLabel) {
  select.replaceChildren();
  const allOption = document.createElement("option");
  allOption.value = "All";
  allOption.textContent = firstLabel;
  select.append(allOption);
  values.forEach(value => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.append(option);
  });
}

setOptions(departmentFilter, [...new Set(enrollments.map(item => item.department))].sort(), "All departments");
setOptions(courseFilter, [...new Set(enrollments.map(item => item.courseName))].sort(), "All courses");

function initials(name) {
  return name.split(" ").map(part => part[0]).join("").toUpperCase();
}

function render() {
  const department = departmentFilter.value;
  const course = courseFilter.value;
  const filtered = enrollments.filter(item =>
    (department === "All" || item.department === department) &&
    (course === "All" || item.courseName === course)
  );

  recordsBody.replaceChildren();
  filtered.forEach(item => {
    const row = document.createElement("tr");
    row.innerHTML = `<td><div class="student-name"><span class="avatar">${initials(item.studentName)}</span>${item.studentName}</div></td>
      <td>${item.rollNumber}</td><td><span class="course-tag">${item.courseName}</span></td><td>${item.department}</td>
      <td><span class="status ${item.status.toLowerCase()}">${item.status}</span></td>`;
    recordsBody.append(row);
  });

  emptyState.hidden = filtered.length > 0;
  document.querySelector("#students-total").textContent = filtered.length;
  document.querySelector("#record-count").textContent = `${filtered.length} record${filtered.length === 1 ? "" : "s"}`;
  document.querySelector("#table-summary").textContent = `Showing ${filtered.length} of ${enrollments.length} records`;
  const selectedCourse = course === "All" ? "JavaScript" : course;
  const courseRecords = filtered.filter(item => item.courseName === selectedCourse);
  const enrolledCount = courseRecords.filter(item => item.status === "Enrolled").length;
  document.querySelector("#course-total").textContent = enrolledCount;
  document.querySelector("#course-total-label").textContent = `Enrolled in ${selectedCourse}`;
  document.querySelector("#course-subtitle").textContent = `Enrolled students in ${selectedCourse}`;
  document.querySelector("#active-courses").textContent = new Set(filtered.map(item => item.courseName)).size;

  const courseStudents = document.querySelector("#course-students");
  courseStudents.replaceChildren();
  const people = courseRecords.filter(item => item.status === "Enrolled");
  if (!people.length) {
    const note = document.createElement("div");
    note.className = "no-course";
    note.textContent = "No enrolled students for this course with the selected filters.";
    courseStudents.append(note);
  } else {
    people.forEach(item => {
      const chip = document.createElement("span");
      chip.className = "student-chip";
      chip.innerHTML = `<span class="avatar">${initials(item.studentName)}</span>${item.studentName}`;
      courseStudents.append(chip);
    });
  }
}

departmentFilter.addEventListener("change", render);
courseFilter.addEventListener("change", render);
render();