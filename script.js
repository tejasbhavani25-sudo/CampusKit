function showCalculator() {
    document.getElementById("calculator").hidden = false;
    document.getElementById("calculator").scrollIntoView({
        behavior: "smooth"
    });
}

function addSubject() {
    const subjects = document.getElementById("subjects");

    const newSubject = document.createElement("div");
    newSubject.className = "subject";

    newSubject.innerHTML = `
        <input type="text" placeholder="Subject name">
        <input type="number" placeholder="Credits" min="1">
        <input type="number" placeholder="Grade points" min="0" max="10" step="0.1">
    `;

    subjects.appendChild(newSubject);
}

function calculateSGPA() {
    const subjects = document.querySelectorAll(".subject");

    let totalCredits = 0;
    let totalPoints = 0;

    for (const subject of subjects) {
        const inputs = subject.querySelectorAll("input");

        const name = inputs[0].value.trim();
        const credits = Number(inputs[1].value);
        const grade = Number(inputs[2].value);

        if (!name || inputs[1].value === "" ||
            inputs[2].value === "" ||
            credits <= 0 || grade < 0 || grade > 10) {
            document.getElementById("result").textContent =
                "Please enter valid details for every subject.";
            return;
        }

        totalCredits += credits;
        totalPoints += credits * grade;
    }

    if (totalCredits === 0) return;

    const sgpa = totalPoints / totalCredits;

    document.getElementById("result").textContent =
        "Your SGPA is: " + sgpa.toFixed(2);
}