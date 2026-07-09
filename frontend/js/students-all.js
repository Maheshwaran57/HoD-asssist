// frontend/js/students-all.js

document.addEventListener('DOMContentLoaded', () => {
  // Page loader close trigger
  const loader = document.getElementById('loaderWrapper');
  if (loader) {
    setTimeout(() => {
      loader.style.opacity = '0';
      setTimeout(() => loader.style.display = 'none', 300);
    }, 400);
  }

  // Initialize CRUD operations
  initStudentsAll();
});

function initStudentsAll() {
  const tables = {
    'I Year': document.querySelector('#tableYear1 tbody'),
    'II Year': document.querySelector('#tableYear2 tbody'),
    'III Year': document.querySelector('#tableYear3 tbody'),
    'IV Year': document.querySelector('#tableYear4 tbody')
  };

  const sections = {
    'I Year': document.getElementById('sectionYear1'),
    'II Year': document.getElementById('sectionYear2'),
    'III Year': document.getElementById('sectionYear3'),
    'IV Year': document.getElementById('sectionYear4')
  };

  const actionsBar = document.getElementById('studentActionsBar');
  let activeYearTab = null;

  // Hide all sections and actions bar initially
  Object.values(sections).forEach(sec => {
    if (sec) sec.style.display = 'none';
  });
  if (actionsBar) actionsBar.style.display = 'none';

  window.selectYearTab = function(yearName, cardElement) {
    activeYearTab = yearName;

    // Show selected section, hide others
    Object.entries(sections).forEach(([y, sec]) => {
      if (sec) sec.style.display = (y === yearName) ? 'block' : 'none';
    });

    // Show actions bar
    if (actionsBar) actionsBar.style.display = 'flex';

    // Highlight selected card
    document.querySelectorAll('.year-selection-card').forEach(card => {
      card.classList.remove('active-tab');
      card.style.borderColor = 'var(--border-color)';
      card.style.boxShadow = 'var(--shadow-soft)';
    });

    if (cardElement) {
      cardElement.classList.add('active-tab');
      cardElement.style.borderColor = 'var(--primary-color)';
      cardElement.style.boxShadow = 'var(--shadow-premium), var(--shadow-accent)';
    }

    // Scroll to the revealed section nicely
    const targetSection = sections[yearName];
    if (targetSection) {
      setTimeout(() => {
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  };

  const searchInput = document.getElementById('studentSearch');
  const addBtn = document.getElementById('openAddStudentModal');
  const modal = document.getElementById('studentModal');
  const form = document.getElementById('studentForm');
  const modalClose = modal ? modal.querySelector('.modal-close-btn') : null;
  const cancelBtn = document.getElementById('cancelStudentForm');
  const modalTitle = document.getElementById('studentModalTitle');
  const submitBtn = form ? form.querySelector('button[type="submit"]') : null;

  const detailModal = document.getElementById('studentDetailModal');
  const detailClose = detailModal ? detailModal.querySelector('.modal-close-btn') : null;
  const detailCancel = document.getElementById('closeDetailStudentBtn');

  let editMode = false;
  let editingId = null;
  let studentsList = [];

  async function loadStudents() {
    try {
      const res = await fetch('http://localhost:5000/api/v1/students');
      studentsList = await res.json();
      updateCounts();
    } catch (e) {
      console.error("Error loading students from database:", e);
      studentsList = [];
    }
  }

  function updateCounts() {
    const counts = {
      'I Year': 0,
      'II Year': 0,
      'III Year': 0,
      'IV Year': 0
    };
    studentsList.forEach(s => {
      if (counts[s.year] !== undefined) counts[s.year]++;
    });
    
    if (document.getElementById('countYear1')) document.getElementById('countYear1').textContent = counts['I Year'];
    if (document.getElementById('countYear2')) document.getElementById('countYear2').textContent = counts['II Year'];
    if (document.getElementById('countYear3')) document.getElementById('countYear3').textContent = counts['III Year'];
    if (document.getElementById('countYear4')) document.getElementById('countYear4').textContent = counts['IV Year'];
  }

  function renderTables() {
    // Clear all tables
    Object.values(tables).forEach(tbody => {
      if (tbody) tbody.innerHTML = '';
    });

    const searchVal = searchInput ? searchInput.value.toLowerCase() : '';

    // Filter list by search query
    const filtered = studentsList.filter(s => 
      (s.id && s.id.toLowerCase().includes(searchVal)) ||
      (s.name && s.name.toLowerCase().includes(searchVal)) ||
      (s.gender && s.gender.toLowerCase().includes(searchVal)) ||
      (s.year && s.year.toLowerCase().includes(searchVal))
    );

    // Group and render by year
    const groups = {
      'I Year': [],
      'II Year': [],
      'III Year': [],
      'IV Year': []
    };

    filtered.forEach(s => {
      if (groups[s.year]) groups[s.year].push(s);
    });

    // Render each group
    Object.entries(groups).forEach(([year, list]) => {
      const tbody = tables[year];
      if (!tbody) return;

      if (list.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; color:var(--text-muted); padding:20px;">No students found for ${year}.</td></tr>`;
        return;
      }

      // Sort alphabetically by name
      list.sort((a, b) => a.name.localeCompare(b.name));

      list.forEach(s => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${s.id}</td>
          <td><strong>${s.name}</strong></td>
          <td>${s.gender}</td>
          <td><span class="badge-status badge-yellow">${s.GPA || '0.0'}</span></td>
          <td>${s.attendance || 100}%</td>
          <td>${s.arrears || 0}</td>
          <td>${s.section || 'A'}</td>
          <td>
            <div class="row-actions-group">
              <button class="row-action-icon-btn btn-view-stud" data-id="${s.id}" title="View Details"><i class="fa-solid fa-eye"></i></button>
              <button class="row-action-icon-btn btn-edit-stud" data-id="${s.id}" title="Edit"><i class="fa-solid fa-pen"></i></button>
              <button class="row-action-icon-btn row-action-icon-delete btn-delete-stud" data-id="${s.id}" title="Delete"><i class="fa-solid fa-trash"></i></button>
            </div>
          </td>
        `;
        tbody.appendChild(row);
      });
    });

    // Event listeners
    document.querySelectorAll('.btn-view-stud').forEach(btn => {
      btn.addEventListener('click', () => viewStudentDetails(btn.dataset.id));
    });
    document.querySelectorAll('.btn-edit-stud').forEach(btn => {
      btn.addEventListener('click', () => openEditModal(btn.dataset.id));
    });
    document.querySelectorAll('.btn-delete-stud').forEach(btn => {
      btn.addEventListener('click', () => deleteStudentRow(btn.dataset.id));
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', renderTables);
  }

  if (addBtn) {
    addBtn.addEventListener('click', () => {
      editMode = false;
      form.reset();
      document.getElementById('studId').disabled = false;

      // Auto-populate active Year tab
      if (activeYearTab && document.getElementById('studYear')) {
        document.getElementById('studYear').value = activeYearTab;
      }

      modalTitle.textContent = 'Register Student';
      if (submitBtn) submitBtn.textContent = 'Add Member';
      modal.classList.add('active');
    });
  }

  function closeModal() {
    modal.classList.remove('active');
    form.reset();
  }
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

  function openEditModal(id) {
    editMode = true;
    editingId = id;
    const s = studentsList.find(stud => stud.id === id);

    if (s) {
      document.getElementById('studId').value = s.id;
      document.getElementById('studId').disabled = true;
      document.getElementById('studName').value = s.name;
      document.getElementById('studGender').value = s.gender;
      document.getElementById('studSection').value = s.section || 'A';
      document.getElementById('studGpa').value = s.GPA || '0.0';
      document.getElementById('studAttn').value = s.attendance || 100;
      document.getElementById('studArrears').value = s.arrears || 0;
      document.getElementById('studEmail').value = s.email;
      document.getElementById('studPhone').value = s.phone || '';
      if (document.getElementById('studYear')) {
        document.getElementById('studYear').value = s.year;
      }

      modalTitle.textContent = 'Edit Student Details';
      if (submitBtn) submitBtn.textContent = 'Save Updates';
      modal.classList.add('active');
    }
  }

  function viewStudentDetails(id) {
    const s = studentsList.find(stud => stud.id === id);
    if (s) {
      document.getElementById('detStudId').textContent = s.id;
      document.getElementById('detStudName').textContent = s.name;
      document.getElementById('detStudGender').textContent = s.gender;
      document.getElementById('detStudSection').textContent = s.section || 'A';
      document.getElementById('detStudGpa').textContent = s.GPA || '0.0';
      document.getElementById('detStudAttn').textContent = `${s.attendance || 100}%`;
      document.getElementById('detStudArrears').textContent = s.arrears || 0;
      document.getElementById('detStudEmail').textContent = s.email;
      document.getElementById('detStudPhone').textContent = s.phone || '--';
      if (document.getElementById('detStudYear')) {
        document.getElementById('detStudYear').textContent = s.year;
      }
      detailModal.classList.add('active');
    }
  }

  function closeDetailModal() {
    detailModal.classList.remove('active');
  }
  if (detailClose) detailClose.addEventListener('click', closeDetailModal);
  if (detailCancel) detailCancel.addEventListener('click', closeDetailModal);

  if (form) {
    form.addEventListener('submit', async e => {
      e.preventDefault();

      const idVal = document.getElementById('studId').value.trim();
      const nameVal = document.getElementById('studName').value.trim();
      const genderVal = document.getElementById('studGender').value;
      const sectionVal = document.getElementById('studSection').value;
      const gpaVal = document.getElementById('studGpa').value.trim();
      const attnVal = parseFloat(document.getElementById('studAttn').value);
      const arrearsVal = parseInt(document.getElementById('studArrears').value);
      const emailVal = document.getElementById('studEmail').value.trim();
      const phoneVal = document.getElementById('studPhone').value.trim();
      const yearVal = document.getElementById('studYear') ? document.getElementById('studYear').value : 'I Year';

      const payload = {
        id: editMode ? editingId : idVal,
        name: nameVal,
        gender: genderVal,
        section: sectionVal,
        GPA: gpaVal,
        attendance: attnVal,
        arrears: arrearsVal,
        email: emailVal,
        phone: phoneVal,
        year: yearVal
      };

      try {
        let res;
        if (editMode) {
          res = await fetch(`http://localhost:5000/api/v1/students/${editingId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
        } else {
          if (studentsList.some(stud => stud.id === idVal)) {
            alert('Student Register Number already exists!');
            return;
          }
          res = await fetch('http://localhost:5000/api/v1/students', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
        }

        if (!res.ok) throw new Error("API error saving student");
        closeModal();
        await loadStudents();
        renderTables();
      } catch (err) {
        console.error(err);
        alert('Failed to save student details: ' + err.message);
      }
    });
  }

  function deleteStudentRow(id) {
    if (confirm(`Remove student ID ${id} permanently?`)) {
      async function deleteStud() {
        try {
          const res = await fetch(`http://localhost:5000/api/v1/students/${id}`, {
            method: 'DELETE'
          });
          if (!res.ok) throw new Error("API error deleting student");
          await loadStudents();
          renderTables();
        } catch (err) {
          console.error(err);
          alert('Failed to delete student.');
        }
      }
      deleteStud();
    }
  }

  async function init() {
    await loadStudents();
    renderTables();
  }
  init();
}
