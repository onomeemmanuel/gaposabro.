// WhatsApp redirect function
function openWhatsApp(message) {
    const phoneNumber = "2349132904751"; // GAPOSA BRO WhatsApp number
    const url = https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)};
    window.open(url, "_blank");
}

// Add course input fields
function addCourse() {
    const container = document.getElementById("courseInputs");
    const div = document.createElement("div");
    div.classList.add("course-row");

    div.innerHTML = `
        <input type="text" placeholder="Course Code" required>
        <input type="number" placeholder="Unit" min="1" required>
        <select required>
            <option value="">Grade</option>
            <option value="A">A (70-100)</option>
            <option value="B">B (60-69)</option>
            <option value="C">C (50-59)</option>
            <option value="D">D (45-49)</option>
            <option value="E">E (40-44)</option>
            <option value="F">F (0-39)</option>
        </select>
    `;
    container.appendChild(div);
}

// Handle CGPA form submission
document.getElementById("cgpaForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const rows = document.querySelectorAll(".course-row");
    let totalUnits = 0;
    let totalPoints = 0;

    const gradePoints = {
        A: 5, B: 4, C: 3, D: 2, E: 1, F: 0
    };

    rows.forEach(row => {
        const unit = parseInt(row.querySelector("input[type='number']").value);
        const grade = row.querySelector("select").value;

        if (!isNaN(unit) && grade) {
            totalUnits += unit;
            totalPoints += unit * gradePoints[grade];
        }
    });

    const gpa = (totalPoints / totalUnits).toFixed(2);

    // Save result to localStorage for result.html
    localStorage.setItem("gpaResult", gpa);

    // Open result page in new tab
    window.open("result.html", "_blank");

    // Show kudos popup
    setTimeout(() => {
        alert("🎉 You performed well! Kudos 👏");
    }, 500);
});