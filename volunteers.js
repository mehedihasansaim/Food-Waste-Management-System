// Sidebar active menu
document.querySelectorAll(".menu-item").forEach(item => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".menu-item").forEach(i => i.classList.remove("active"));
    item.classList.add("active");
  });
});

// Search + Status Filter
const volunteerSearch = document.getElementById("volunteerSearch");
const volunteerStatus = document.getElementById("volunteerStatus");
const volunteerTable = document.getElementById("volunteerTable");
const trs = volunteerTable.getElementsByTagName("tr");

function filterVolunteers() {
  const searchVal = volunteerSearch.value.toLowerCase();
  const statusVal = volunteerStatus.value;

  for (let i = 1; i < trs.length; i++) {
    const tds = trs[i].getElementsByTagName("td");
    let textMatch = false;
    for (let j = 0; j < 2; j++) {
      if(tds[j].textContent.toLowerCase().includes(searchVal)) {
        textMatch = true;
        break;
      }
    }
    const statusText = tds[5].textContent.trim();
    const statusMatch = statusVal === "" || statusText === statusVal;
    trs[i].style.display = (textMatch && statusMatch) ? "" : "none";
  }
}

volunteerSearch.addEventListener("keyup", filterVolunteers);
volunteerStatus.addEventListener("change", filterVolunteers);

// Add Volunteer Modal Logic
const addBtn = document.getElementById("addVolunteerBtn");
const modal = document.getElementById("addVolunteerModal");
const closeBtn = modal.querySelector(".close");
const addForm = document.getElementById("addVolunteerForm");

addBtn.onclick = () => modal.style.display = "block";
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = e => { if(e.target == modal) modal.style.display = "none"; }

// Add Volunteer to Table
addForm.addEventListener("submit", function(e) {
  e.preventDefault();
  const tbody = volunteerTable.querySelector("tbody");
  const name = document.getElementById("volName").value;
  const email = document.getElementById("volEmail").value;
  const contact = document.getElementById("volContact").value;
  const areas = document.getElementById("volAreas").value;
  const status = document.getElementById("volStatus").value;
  const lastActive = new Date().toISOString().split('T')[0];

  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${name}</td>
    <td>${email}</td>
    <td>${contact}</td>
    <td>${areas}</td>
    <td>0</td>
    <td><span class="status ${status.toLowerCase()}">${status}</span></td>
    <td>${lastActive}</td>
    <td><button class="btn ghost remove-btn">🗑️ Remove</button></td>
  `;
  tbody.appendChild(row);
  modal.style.display = "none";
  addForm.reset();
  attachRemoveListeners();
});

// Remove Volunteer
function attachRemoveListeners() {
  document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.onclick = () => {
      btn.closest("tr").remove();
    };
  });
}
attachRemoveListeners();
