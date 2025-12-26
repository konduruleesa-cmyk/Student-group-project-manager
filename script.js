// Switch between Admin and Student views
function showSection(sectionId) {
  document.querySelectorAll(".content").forEach(sec => sec.classList.add("hidden"));
  document.getElementById(sectionId).classList.remove("hidden");
}

// Handle project assignment
document.getElementById("projectForm").addEventListener("submit", e => {
  e.preventDefault();
  const title = document.getElementById("projectTitle").value;
  const desc = document.getElementById("projectDescription").value;
  const projectList = document.getElementById("projectList");

  const li = document.createElement("li");
  li.textContent = `${title}: ${desc}`;
  projectList.appendChild(li);

  // Show in student view
  const studentProjects = document.getElementById("studentProjects");
  const projectDiv = document.createElement("div");
  projectDiv.innerHTML = `<h3>${title}</h3><p>${desc}</p>`;
  studentProjects.appendChild(projectDiv);

  e.target.reset();
});

// Handle student submissions
document.getElementById("submissionForm").addEventListener("submit", e => {
  e.preventDefault();
  const title = document.getElementById("submissionTitle").value;
  const file = document.getElementById("fileUpload").files[0];
  const list = document.getElementById("submissionList");

  const li = document.createElement("li");
  li.textContent = `${title} - ${file.name}`;
  list.appendChild(li);

  e.target.reset();
});