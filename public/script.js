// script.js

const skills = [
  { name: "HTML",       level: 9 },
  { name: "CSS",        level: 8 },
  { name: "JavaScript", level: 8 },
  { name: "Node.js",    level: 7 },
  { name: "Express",    level: 7 },
  { name: "MongoDB",    level: 6 }
];

const projects = [
  { name: "HSC 2019-21", description: "Woodside School, Ooty" },
  { name: "UG 2021-24", description: "B. Com CA, Sri Krishna Arts and Science College with 7.2 CGPA" },
  { name: "PG 2025-Present  ", description: "MCA, Kumaraguru College of Technology with 7.92 CGPA" }
];

// Render skill bars (scale of 10)
function renderSkills() {
  const container = document.getElementById("skills-list");
  skills.forEach(function (skill) {
    const percent = (skill.level / 10) * 100;
    const bar = document.createElement("div");
    bar.className = "skill-bar";
    bar.innerHTML =
      '<div class="skill-bar-header">' +
        '<span class="skill-name">' + skill.name + '</span>' +
        '<span class="skill-level">' + skill.level + ' / 10</span>' +
      '</div>' +
      '<div class="skill-track">' +
        '<div class="skill-fill" style="width: ' + percent + '%"></div>' +
      '</div>';
    container.appendChild(bar);
  });
}

// Render Education cards
function renderProjects() {
  const container = document.getElementById("projects-list");
  projects.forEach(function (project) {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = "<h3>" + project.name + "</h3><p>" + project.description + "</p>";
    container.appendChild(card);
  });
}

function submitFeedback() {
  var name = document.getElementById("fb-name").value.trim();
  var feedback = document.getElementById("fb-message").value.trim();

  if (!name || !feedback) {
    alert("Please fill in all fields.");
    return;
  }

  fetch("/feedback", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: name, feedback: feedback })
  })
    .then(function (res) { return res.text(); })
    .then(function (data) {
      document.getElementById("fb-success").style.display = "block";
      document.getElementById("fb-name").value = "";
      document.getElementById("fb-message").value = "";
    })
    .catch(function (err) {
      alert("Something went wrong. Try again.");
    });
}

renderSkills();
renderProjects();