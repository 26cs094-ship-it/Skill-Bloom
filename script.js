
let skills = JSON.parse(
    localStorage.getItem("skills")
) || [];

function saveSkills() {
    localStorage.setItem("skills", JSON.stringify(skills));
}

function addSkill() {
    let name = document.getElementById("skillName").value.trim();
    let goal = document.getElementById("skillGoal").value.trim();

    if (name === "" || goal === "") {
        alert("Please enter both skill and goal!");
        return;
    }

    let skill = {
        id: Date.now(),
        name: name,
        goal: goal,
        progress: 0
    };

    skills.push(skill);

    saveSkills();
    displaySkills();

    document.getElementById("skillName").value = "";
    document.getElementById("skillGoal").value = "";
}

function updateProgress(id, amount) {
    let skill = skills.find(item => item.id === id);

    if (skill) {
        skill.progress = Math.min(
            100,
            Math.max(0, skill.progress + amount)
        );

        saveSkills();
        displaySkills();
    }
}

function deleteSkill(id) {
    skills = skills.filter(item => item.id !== id);

    saveSkills();
    displaySkills();
}

function displaySkills() {
    let list = document.getElementById("skillList");

    list.innerHTML = "";

    skills.forEach(skill => {
        list.innerHTML += `
            <div class="skill-card">
                <h3>${escapeHTML(skill.name)}</h3>
                <p>${escapeHTML(skill.goal)}</p>

                <p>Progress: ${skill.progress}%</p>

                <div class="progress">
                    <div class="progress-bar"
                    style="width: ${skill.progress}%"></div>
                </div>

                <div class="actions">
                    <button onclick="updateProgress(${skill.id}, 10)">
                        +10%
                    </button>

                    <button onclick="updateProgress(${skill.id}, -10)">
                        -10%
                    </button>

                    <button class="delete-btn"
                    onclick="deleteSkill(${skill.id})">
                        Delete
                    </button>
                </div>
            </div>
        `;
    });

    document.getElementById("totalSkills").textContent =
        skills.length;

    document.getElementById("completedSkills").textContent =
        skills.filter(skill => skill.progress === 100).length;
}

function escapeHTML(value) {
    return value.replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

displaySkills();
