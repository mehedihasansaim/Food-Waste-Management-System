// Highlight active menu
const menuItems = document.querySelectorAll(".menu-item");
menuItems.forEach(item => {
  item.addEventListener("click", () => {
    menuItems.forEach(i => i.classList.remove("active"));
    item.classList.add("active");
  });
});

// Line Chart - Monthly Donations
const ctx = document.getElementById("donationChart").getContext("2d");
new Chart(ctx, {
  type: "line",
  data: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    datasets: [{
      label: "Donations",
      data: [10, 25, 40, 30, 50, 70, 90],
      borderColor: "#1abc9c",
      backgroundColor: "rgba(26, 188, 156, 0.2)",
      borderWidth: 2,
      tension: 0.3,
      fill: true,
      pointRadius: 5,
      pointHoverRadius: 7
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { position: "top" } },
    scales: { y: { beginAtZero: true, ticks: { stepSize: 10 } } }
  }
});

// Pie Chart - Donation Status
const statusCtx = document.getElementById("statusChart").getContext("2d");
new Chart(statusCtx, {
  type: "pie",
  data: {
    labels: ["Completed", "Pending", "Assigned"],
    datasets: [{
      label: "Donation Status",
      data: [45, 10, 15], // Example counts
      backgroundColor: ["#2ecc71", "#f39c12", "#3498db"],
      hoverOffset: 10
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { position: "bottom" },
      tooltip: { enabled: true }
    }
  }
});
