// Section navigation
const links = document.querySelectorAll('.menu-item[data-section]');
const sections = document.querySelectorAll('.content-section');
links.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    links.forEach(l => l.classList.remove('active'));
    link.classList.add('active');

    sections.forEach(s => s.classList.remove('active'));
    const id = link.getAttribute('data-section');
    document.getElementById(id).classList.add('active');
  });
});

// Hover ripple effect
document.querySelectorAll('.hoverable').forEach(el=>{
  el.addEventListener('mousemove', e=>{
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--y', `${e.clientY - rect.top}px`);
  });
});

// File input preview
const fileInput = document.getElementById('foodImage');
const fileName = document.getElementById('fileName');
const preview = document.getElementById('imagePreview');
if(fileInput){
  fileInput.addEventListener('change', (e)=>{
    const file = e.target.files?.[0];
    if(!file){ fileName.textContent='No file chosen'; preview.innerHTML=''; return;}
    fileName.textContent=file.name;
    if(file.type.startsWith('image/')){
      const reader = new FileReader();
      reader.onload = ()=>{ preview.innerHTML=`<img src="${reader.result}" alt="Preview">`; };
      reader.readAsDataURL(file);
    }else{ preview.innerHTML=''; }
  });
}

// Submit donation (demo)
const form = document.getElementById('donationForm');
const toast = document.getElementById('toast');
if(form){
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    toast.classList.add('show');
    setTimeout(()=>toast.classList.remove('show'),3500);
    form.reset();
    fileName.textContent='No file chosen';
    preview.innerHTML='';
  });
}




// ---------------------------Search filter for My Donations table------------------------------------//
const searchInput = document.getElementById("searchInput");
const tableBody = document.getElementById("donationTableBody");

if (searchInput) {
  searchInput.addEventListener("keyup", function () {
    const filter = searchInput.value.toLowerCase();
    const rows = tableBody.getElementsByTagName("tr");

    for (let i = 0; i < rows.length; i++) {
      const rowText = rows[i].textContent.toLowerCase();
      rows[i].style.display = rowText.includes(filter) ? "" : "none";
    }
  });
}
