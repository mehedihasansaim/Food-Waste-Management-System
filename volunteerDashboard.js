// Sidebar navigation switching
document.querySelectorAll(".menu-item[data-section]").forEach(item => {
  item.addEventListener("click", e => {
    e.preventDefault();

    // remove active from all
    document.querySelectorAll(".menu-item").forEach(i => i.classList.remove("active"));
    item.classList.add("active");

    // show section
    document.querySelectorAll(".content-section").forEach(sec => sec.classList.remove("active"));
    const target = document.getElementById(item.dataset.section);
    if (target) target.classList.add("active");
  });
});

// Claim donation (demo interaction)
document.querySelectorAll(".claim-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.textContent = "Claimed";
    btn.disabled = true;
    btn.style.background = "#aaa";
  });
});
