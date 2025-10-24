// Highlight active menu
const menuItems = document.querySelectorAll(".menu-item");
menuItems.forEach(item => {
  item.addEventListener("click", () => {
    menuItems.forEach(i => i.classList.remove("active"));
    item.classList.add("active");
  });
});

// Search Filter + Status Filter
const donorSearch = document.getElementById("donorSearch");
const statusFilter = document.getElementById("statusFilter");
const table = document.getElementById("donorTable");
const trs = table.getElementsByTagName("tr");

function filterDonors() {
  const searchVal = donorSearch.value.toLowerCase();
  const statusVal = statusFilter.value;

  for (let i = 1; i < trs.length; i++) { // skip header row
    const tds = trs[i].getElementsByTagName("td");
    let textMatch = false;

    // Search by name or email
    for (let j = 0; j < 2; j++) {
      if(tds[j].textContent.toLowerCase().includes(searchVal)) {
        textMatch = true;
        break;
      }
    }

    // Check status
    const statusText = tds[6].textContent.trim();
    const statusMatch = statusVal === "" || statusText === statusVal;

    trs[i].style.display = (textMatch && statusMatch) ? "" : "none";
  }
}

// Event listeners
donorSearch.addEventListener("keyup", filterDonors);
statusFilter.addEventListener("change", filterDonors);
