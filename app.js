// DOM refs
const form = document.getElementById('studentForm');
const nameInput = document.getElementById('name');
const idInput = document.getElementById('studentId');
const classInput = document.getElementById('className');
const rollInput = document.getElementById('roll');
const tableBody = document.getElementById('tableBody');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');

let students = JSON.parse(localStorage.getItem('students')) || [];
let editIndex = -1;

// --- Demo seed data: only add when storage is empty so UI looks filled like sample ---
(function seedDemo(){
  if (students.length === 0) {
    students = [
      { name: "Hani", studentId: "101", className: "5", roll: "1" },
      { name: "Nidha", studentId: "102", className: "5", roll: "2" },
      { name: "Saba", studentId: "103", className: "5", roll: "3" },
      { name: "Yashaswini", studentId: "104", className: "5", roll: "4" },
      { name: "Likitha", studentId: "105", className: "5", roll: "5" },
      { name: "Akshatha", studentId: "106", className: "5", roll: "6" }
    ];
    localStorage.setItem('students', JSON.stringify(students));
  }
})();

// --- Render table function ---
function renderTable() {
  tableBody.innerHTML = '';
  students.forEach((s, idx) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${escapeHtml(s.name)}</td>
      <td>${escapeHtml(s.studentId)}</td>
      <td>${escapeHtml(s.className)}</td>
      <td>${escapeHtml(s.roll)}</td>
      <td>
        <button class="action-btn edit-btn" data-idx="${idx}">Edit</button>
        <button class="action-btn delete-btn" data-idx="${idx}">Delete</button>
      </td>`;
    tableBody.appendChild(tr);
  });
}

// small helper to avoid HTML injection
function escapeHtml(text) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
  return String(text).replace(/[&<>"']/g, m => map[m]);
}

// --- Save to storage ---
function save() {
  localStorage.setItem('students', JSON.stringify(students));
}

// --- Form submit (add or update) ---
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const student = {
    name: nameInput.value.trim(),
    studentId: idInput.value.trim(),
    className: classInput.value.trim(),
    roll: rollInput.value.trim()
  };

  // validations
  if (!/^[A-Za-z\s]+$/.test(student.name)) { alert('Name: letters and spaces only'); return; }
  if (!/^[0-9]+$/.test(student.studentId)) { alert('Student ID: numbers only'); return; }
  if (!/^[0-9]+$/.test(student.roll)) { alert('Roll: numbers only'); return; }

  if (editIndex === -1) {
    students.push(student);
  } else {
    students[editIndex] = student;
    editIndex = -1;
    submitBtn.textContent = 'Add';
    cancelBtn.style.display = 'none';
  }

  save();
  renderTable();
  form.reset();
});

// --- Table click (edit/delete) using event delegation ---
tableBody.addEventListener('click', (e) => {
  const idx = e.target.dataset.idx;
  if (!idx && idx !== "0") return;

  if (e.target.classList.contains('edit-btn')) {
    const s = students[idx];
    nameInput.value = s.name;
    idInput.value = s.studentId;
    classInput.value = s.className;
    rollInput.value = s.roll;
    editIndex = Number(idx);
    submitBtn.textContent = 'Update';
    cancelBtn.style.display = 'inline-block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (e.target.classList.contains('delete-btn')) {
    if (confirm('Delete this student?')) {
      students.splice(idx, 1);
      save();
      renderTable();
    }
  }
});

// cancel editing
cancelBtn.addEventListener('click', () => {
  editIndex = -1;
  form.reset();
  submitBtn.textContent = 'Add';
  cancelBtn.style.display = 'none';
});

// initial render
renderTable();
