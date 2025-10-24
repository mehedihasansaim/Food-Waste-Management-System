// Sidebar active menu
document.querySelectorAll(".menu-item").forEach(item => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".menu-item").forEach(i => i.classList.remove("active"));
    item.classList.add("active");
  });
});

// Charts
const lineCtx = document.getElementById("lineChart").getContext("2d");
const lineChart = new Chart(lineCtx, {
  type: 'line',
  data: {
    labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
    datasets: [{
      label: "Donations",
      data: [12, 19, 15, 22, 18, 25, 20],
      borderColor: "#1abc9c",
      backgroundColor: "rgba(26,188,156,0.2)",
      fill: true,
      tension: 0.3
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { display: true } }
  }
});

const pieCtx = document.getElementById("pieChart").getContext("2d");
const pieChart = new Chart(pieCtx, {
  type: 'pie',
  data: {
    labels: ["Pending", "Picked Up", "Delivered"],
    datasets: [{
      label: "Donation Status",
      data: [8, 15, 97],
      backgroundColor: ["#f39c12", "#3498db", "#2ecc71"]
    }]
  },
  options: { responsive: true }
});

// -------------------------
// PDF Download Only Table

document.getElementById("downloadPDF").addEventListener("click", () => {
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF('p', 'mm', 'a4');

  // Table Header
  const headers = [["Donor Name", "Food Items", "Quantity", "Pickup Time", "Location", "Volunteer Assigned", "Status"]];

  // Table Body
  const table = [];
  document.querySelectorAll("#recentDonations tbody tr").forEach(row => {
    const rowData = [];
    row.querySelectorAll("td").forEach(cell => rowData.push(cell.innerText));
    table.push(rowData);
  });

  // Generate PDF
  pdf.autoTable({
    head: headers,
    body: table,
    startY: 20,
    styles: { fontSize: 10 },
    headStyles: { fillColor: [26, 188, 156], textColor: 255, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [240, 240, 240] },
    theme: 'grid'
  });

  pdf.save("Recent_Donations.pdf");
});
