// Sidebar active menu
document.querySelectorAll(".menu-item").forEach(item => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".menu-item").forEach(i => i.classList.remove("active"));
    item.classList.add("active");
  });
});

// Search + Status Filter
const donationSearch = document.getElementById("donationSearch");
const donationStatus = document.getElementById("donationStatus");
const donationTable = document.getElementById("donationTable");

function filterDonations() {
  const searchVal = donationSearch.value.toLowerCase();
  const statusVal = donationStatus.value;

  const trs = donationTable.getElementsByTagName("tr");
  for (let i = 1; i < trs.length; i++) {
    const tds = trs[i].getElementsByTagName("td");
    let textMatch = false;

    for (let j = 0; j < 5; j++) { // check donor, food, location
      if(tds[j].textContent.toLowerCase().includes(searchVal)) {
        textMatch = true;
        break;
      }
    }

    const statusText = tds[6].textContent.trim();
    const statusMatch = statusVal === "" || statusText === statusVal;

    trs[i].style.display = (textMatch && statusMatch) ? "" : "none";
  }
}

donationSearch.addEventListener("keyup", filterDonations);
donationStatus.addEventListener("change", filterDonations);

// Add Donation Modal
const addBtn = document.getElementById("addDonationBtn");
const modal = document.getElementById("addDonationModal");
const closeBtn = modal.querySelector(".close");
const addForm = document.getElementById("addDonationForm");

addBtn.onclick = () => modal.style.display = "block";
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = e => { if(e.target == modal) modal.style.display = "none"; }

// Add Donation
addForm.addEventListener("submit", function(e) {
  e.preventDefault();
  const tbody = donationTable.querySelector("tbody");
  const donor = document.getElementById("donorName").value;
  const food = document.getElementById("foodItems").value;
  const qty = document.getElementById("quantity").value;
  const pickup = document.getElementById("pickupTime").value;
  const loc = document.getElementById("location").value;
  const volunteer = document.getElementById("volunteerAssign").value || "-";
  const status = document.getElementById("status").value;

  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${donor}</td>
    <td>${food}</td>
    <td>${qty}</td>
    <td>${pickup}</td>
    <td>${loc}</td>
    <td>${volunteer}</td>
    <td><span class="status ${status.toLowerCase().replace(" ","-")}">${status}</span></td>
    <td><button class="btn ghost remove-btn">🗑️ Remove</button></td>
  `;
  tbody.appendChild(row);
  modal.style.display = "none";
  addForm.reset();
  attachRemoveListeners();
});

// Remove Donation
function attachRemoveListeners() {
  document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.onclick = () => btn.closest("tr").remove();
  });
}
attachRemoveListeners();
