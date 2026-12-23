// ====================================
// 1. STUDENT DATA (ARRAYS & OBJECTS)
// ====================================
 
let students = [
    { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
    { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 },
    { id: 3, name: "Priya", subject: "Physics", mark: 76 }
];
 
let nextId = 4;
 
 
// ====================================
// 2. FUNCTIONS - GRADE CALCULATION
// ====================================
 
function getGrade(mark) {
    if (mark >= 90) return "A+";
    if (mark >= 80) return "A";
    if (mark >= 70) return "B";
    if (mark >= 60) return "C";
    if (mark >= 50) return "D";
 
    return "Needs practice";
}
 
 
// ====================================
// 3. FUNCTIONS - DISPLAY RECORDS
// ====================================
 
function displayStudents(data = students) {
 
    const table = document.getElementById("studentTable");
 
    table.innerHTML = "";
 
    data.forEach(function(student) {
 
        const row = document.createElement("tr");
 
        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.subject}</td>
            <td>${student.mark}</td>
            <td>${getGrade(student.mark)}</td>
            <td>
                <button onclick="deleteStudent(${student.id})">
                    Delete
                </button>
            </td>
        `;
 
        table.appendChild(row);
    });
 
    updateStatistics();
}
 
 
// ====================================
// 4. ARRAY - ADD STUDENT
// ====================================
 
document.getElementById("studentForm")
    .addEventListener("submit", function(event) {
 
        event.preventDefault();
 
        const name = document.getElementById("studentName").value.trim();
 
        const subject = document.getElementById("studentSubject").value.trim();
 
        const mark = Number(document.getElementById("studentMark").value);
 
        if (mark < 0 || mark > 100) {
            alert("Enter a mark between 0 and 100");
            return;
        }
 
        const newStudent = {
            id: nextId++,
            name: name,
            subject: subject,
            mark: mark
        };
 
        students.push(newStudent);
 
        displayStudents();
 
        document.getElementById("studentForm").reset();
    });
 
 
// ====================================
// 5. ARRAY - DELETE STUDENT
// ====================================
 
function deleteStudent(id) {
 
    students = students.filter(function(student) {
        return student.id !== id;
    });
 
    displayStudents();
}
 
 
// ====================================
// 6. STRINGS - SEARCH STUDENTS
// ====================================
 
document.getElementById("searchInput")
    .addEventListener("input", function() {
 
        const searchText = this.value.trim().toLowerCase();
 
        const filteredStudents = students.filter(function(student) {
 
            return student.name.toLowerCase().includes(searchText) ||
                   student.subject.toLowerCase().includes(searchText);
 
        });
 
        displayStudents(filteredStudents);
    });
 
 
// ====================================
// 7. FUNCTIONS - STATISTICS
// ====================================
 
function updateStatistics() {
 
    const total = students.length;
 
    const average = total === 0 ? 0 :
        students.reduce(function(sum, student) {
            return sum + student.mark;
        }, 0) / total;
 
    const highest = total === 0 ? 0 :
        Math.max(...students.map(student => student.mark));
 
    document.getElementById("totalStudents").textContent = total;
 
    document.getElementById("averageMark").textContent = average.toFixed(2);
 
    document.getElementById("highestMark").textContent = highest;
}
 
 
// ====================================
// 8. FILE HANDLING - EXPORT JSON
// ====================================
 
document.getElementById("exportBtn")
    .addEventListener("click", function() {
 
        const jsonText = JSON.stringify(students, null, 2);
 
        const blob = new Blob([jsonText], {
            type: "application/json"
        });
 
        const url = URL.createObjectURL(blob);
 
        const link = document.createElement("a");
 
        link.href = url;
        link.download = "students.json";
 
        link.click();
 
        URL.revokeObjectURL(url);
    });
 
 
// ====================================
// 9. FILE HANDLING - IMPORT JSON
// ====================================
 
document.getElementById("importFile")
    .addEventListener("change", async function(event) {
 
        const file = event.target.files[0];
 
        if (!file) return;
 
        try {
 
            const text = await file.text();
 
            const records = JSON.parse(text);
 
            if (!Array.isArray(records) ||
                !records.every(student =>
                    student &&
                    Number.isInteger(student.id) &&
                    typeof student.name === "string" &&
                    student.name.trim() !== "" &&
                    typeof student.subject === "string" &&
                    student.subject.trim() !== "" &&
                    typeof student.mark === "number" &&
                    Number.isFinite(student.mark) &&
                    student.mark >= 0 &&
                    student.mark <= 100
                ) ||
                new Set(records.map(student => student.id)).size !== records.length) {
 
                throw new Error("Invalid student records");
            }
 
            students = records;
 
            nextId = students.reduce(
                (max, student) => Math.max(max, student.id), 0
            ) + 1;
 
            displayStudents();
 
            alert("Student records imported successfully!");
 
        } catch (error) {
 
            alert("Invalid JSON file. Please select a valid student records file.");
 
        }
 
        event.target.value = "";
    });
 
 
// ====================================
// 10. RESET SAMPLE DATA
// ====================================
 
document.getElementById("resetBtn")
    .addEventListener("click", function() {
 
        students = [
            { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
            { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 },
            { id: 3, name: "Priya", subject: "Physics", mark: 76 }
        ];
 
        nextId = 4;
 
        document.getElementById("searchInput").value = "";
 
        displayStudents();
 
    });
 
 
// ====================================
// INITIAL DISPLAY
// ====================================
 
displayStudents();
