/* ==========================================================================
   HOD ASSIST - ENTERPRISE DASHBOARD CONTROLLER (dashboard.js)
   ========================================================================== */

// --- Persistent Mock Databases ---
const MOCK_STUDENTS = [
  // IV Year (7 students)
  { id: "IT2023001", name: "Aravind Kumar", gender: "Male", dept: "Information Technology", year: "IV Year", section: "A", GPA: "8.8", attendance: 94.5, arrears: 0, email: "aravind.it@college.edu", phone: "9876543210" },
  { id: "IT2023002", name: "Sneha Ram", gender: "Female", dept: "Information Technology", year: "IV Year", section: "A", GPA: "9.2", attendance: 88.2, arrears: 0, email: "sneha.it@college.edu", phone: "9876543211" },
  { id: "IT2023003", name: "Dharanish G", gender: "Male", dept: "Information Technology", year: "IV Year", section: "B", GPA: "9.5", attendance: 97.0, arrears: 0, email: "dharan.it@college.edu", phone: "9876543212" },
  { id: "IT2023008", name: "Harini Priya", gender: "Female", dept: "Information Technology", year: "IV Year", section: "B", GPA: "7.8", attendance: 81.0, arrears: 1, email: "harini.it@college.edu", phone: "9876543217" },
  { id: "IT2023009", name: "Manoj Kumar", gender: "Male", dept: "Information Technology", year: "IV Year", section: "A", GPA: "6.9", attendance: 76.5, arrears: 3, email: "manoj.it@college.edu", phone: "9876543218" },
  { id: "IT2023010", name: "Divya Bharathi", gender: "Female", dept: "Information Technology", year: "IV Year", section: "A", GPA: "8.6", attendance: 92.0, arrears: 0, email: "divya.it@college.edu", phone: "9876543219" },
  { id: "IT2023011", name: "Pradeep Raj", gender: "Male", dept: "Information Technology", year: "IV Year", section: "B", GPA: "7.2", attendance: 68.0, arrears: 2, email: "pradeep.it@college.edu", phone: "9876543220" },

  // III Year (6 students)
  { id: "IT2023004", name: "Pooja Hegde", gender: "Female", dept: "Information Technology", year: "III Year", section: "A", GPA: "8.1", attendance: 78.5, arrears: 1, email: "pooja.it@college.edu", phone: "9876543213" },
  { id: "IT2023007", name: "Kavya Madhavan", gender: "Female", dept: "Information Technology", year: "III Year", section: "B", GPA: "8.9", attendance: 89.6, arrears: 0, email: "kavya.it@college.edu", phone: "9876543216" },
  { id: "IT2023012", name: "Rithvik S", gender: "Male", dept: "Information Technology", year: "III Year", section: "A", GPA: "9.1", attendance: 93.5, arrears: 0, email: "rithvik.it@college.edu", phone: "9876543221" },
  { id: "IT2023013", name: "Deepika R", gender: "Female", dept: "Information Technology", year: "III Year", section: "B", GPA: "7.4", attendance: 82.0, arrears: 0, email: "deepika.it@college.edu", phone: "9876543222" },
  { id: "IT2023014", name: "Sanjay Dutt", gender: "Male", dept: "Information Technology", year: "III Year", section: "A", GPA: "6.5", attendance: 61.5, arrears: 4, email: "sanjay.it@college.edu", phone: "9876543223" },
  { id: "IT2023015", name: "Swetha Mohan", gender: "Female", dept: "Information Technology", year: "III Year", section: "B", GPA: "8.7", attendance: 91.0, arrears: 0, email: "swetha.it@college.edu", phone: "9876543224" },

  // II Year (6 students)
  { id: "IT2023005", name: "Vikram Seth", gender: "Male", dept: "Information Technology", year: "II Year", section: "A", GPA: "7.9", attendance: 72.1, arrears: 0, email: "vikram.it@college.edu", phone: "9876543214" },
  { id: "IT2023016", name: "Nisha Agarwal", gender: "Female", dept: "Information Technology", year: "II Year", section: "A", GPA: "8.4", attendance: 85.0, arrears: 0, email: "nisha.it@college.edu", phone: "9876543225" },
  { id: "IT2023017", name: "Gautham Karthik", gender: "Male", dept: "Information Technology", year: "II Year", section: "B", GPA: "7.0", attendance: 80.5, arrears: 2, email: "gautham.it@college.edu", phone: "9876543226" },
  { id: "IT2023018", name: "Meera Nair", gender: "Female", dept: "Information Technology", year: "II Year", section: "B", GPA: "8.8", attendance: 95.0, arrears: 0, email: "meera.n@college.edu", phone: "9876543227" },
  { id: "IT2023019", name: "Karthik Sivakumar", gender: "Male", dept: "Information Technology", year: "II Year", section: "A", GPA: "6.2", attendance: 74.0, arrears: 3, email: "karthik.it@college.edu", phone: "9876543228" },
  { id: "IT2023020", name: "Shalini Ajith", gender: "Female", dept: "Information Technology", year: "II Year", section: "B", GPA: "9.3", attendance: 96.5, arrears: 0, email: "shalini.it@college.edu", phone: "9876543229" },

  // I Year (6 students)
  { id: "IT2023006", name: "Arjun Das", gender: "Male", dept: "Information Technology", year: "I Year", section: "A", GPA: "8.5", attendance: 58.4, arrears: 1, email: "arjun.it@college.edu", phone: "9876543215" },
  { id: "IT2023021", name: "Vijay Sethupathi", gender: "Male", dept: "Information Technology", year: "I Year", section: "A", GPA: "8.2", attendance: 88.0, arrears: 0, email: "vijay.it@college.edu", phone: "9876543230" },
  { id: "IT2023022", name: "Keerthy Suresh", gender: "Female", dept: "Information Technology", year: "I Year", section: "B", GPA: "9.0", attendance: 92.5, arrears: 0, email: "keerthy.it@college.edu", phone: "9876543231" },
  { id: "IT2023023", name: "Sivakarthikeyan D", gender: "Male", dept: "Information Technology", year: "I Year", section: "B", GPA: "7.5", attendance: 82.0, arrears: 1, email: "sk.it@college.edu", phone: "9876543232" },
  { id: "IT2023024", name: "Anupama Parameswaran", gender: "Female", dept: "Information Technology", year: "I Year", section: "A", GPA: "8.7", attendance: 90.0, arrears: 0, email: "anupama.it@college.edu", phone: "9876543233" },
  { id: "IT2023025", name: "Madhavan R", gender: "Male", dept: "Information Technology", year: "I Year", section: "B", GPA: "6.8", attendance: 71.0, arrears: 2, email: "maddy.it@college.edu", phone: "9876543234" }
];

const MOCK_FACULTY = [
  { id: "FACIT001", name: "Dr. R. Poonkuzhali", subject: "Quantum Computing", year: "IV Year", email: "poonkuzhali.it@ksrct.ac.in", phone: "9876543201" },
  { id: "FACIT002", name: "Mrs. Meera Jasmine", subject: "Web Development", year: "II Year", email: "meera.it@college.edu", phone: "9876543202" },
  { id: "FACIT003", name: "Mr. Anand Srinivasan", subject: "Artificial Intelligence", year: "III Year", email: "anand.it@college.edu", phone: "9876543203" },
  { id: "FACIT004", name: "Dr. P. Velmurugan", subject: "Cryptography & Security", year: "IV Year", email: "velu.it@college.edu", phone: "9876543204" },
  { id: "FACIT005", name: "Mrs. Revathy Subramanian", subject: "Software Engineering", year: "I Year", email: "revathy.it@college.edu", phone: "9876543205" }
];

const MOCK_ACTIVITIES = [
  { timestamp: "2026-07-07 14:30", action: "Registered student IT2023007", type: "add" },
  { timestamp: "2026-07-07 12:15", action: "Updated details of faculty FACIT003", type: "edit" },
  { timestamp: "2026-07-06 16:45", action: "Removed student IT2023009", type: "delete" },
  { timestamp: "2026-07-06 09:30", action: "Added new faculty member FACIT005", type: "add" }
];

const MOCK_LEAVES = [
  { id: "L001", studentId: "IT2023004", studentName: "Pooja Hegde", type: "Sick Leave", duration: "2 Days", reason: "Fever and cold", status: "Pending" },
  { id: "L002", studentId: "IT2023005", studentName: "Vikram Seth", type: "Casual Leave", duration: "1 Day", reason: "Family event", status: "Pending" },
  { id: "L003", studentId: "IT2023001", studentName: "Aravind Kumar", type: "On Duty (OD)", duration: "1 Day", reason: "Hackathon participation", status: "Approved" }
];

const MOCK_ANNOUNCEMENTS = [
  { id: "A001", title: "IA-II Exam Schedules Published", date: "Today", target: "All Students", content: "Internal Assessment II schedules are updated in the department circular board." },
  { id: "A002", title: "Phase-I Project Reviews Finalized", date: "Today", target: "IV Year Students", content: "IV Year Phase-I review schedules are released by turing guides." }
];

function initLocalStorage() {
  const existing = localStorage.getItem('db_students');
  let needsReset = false;
  if (existing) {
    try {
      const list = JSON.parse(existing);
      if (list.length > 0 && !list[0].hasOwnProperty('gender')) {
        needsReset = true;
      }
    } catch(e) {
      needsReset = true;
    }
  }
  
  if (!existing || needsReset) {
    localStorage.setItem('db_students', JSON.stringify(MOCK_STUDENTS));
  }
  if (!localStorage.getItem('db_faculty')) localStorage.setItem('db_faculty', JSON.stringify(MOCK_FACULTY));
  if (!localStorage.getItem('db_activities')) localStorage.setItem('db_activities', JSON.stringify(MOCK_ACTIVITIES));
  if (!localStorage.getItem('db_leaves')) localStorage.setItem('db_leaves', JSON.stringify(MOCK_LEAVES));
  if (!localStorage.getItem('db_announcements')) localStorage.setItem('db_announcements', JSON.stringify(MOCK_ANNOUNCEMENTS));
}

function getDB(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

function saveDB(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

initLocalStorage();

function logSystemActivity(actionMessage, type = 'info') {
  const list = getDB('db_activities');
  const today = new Date();
  const timeStr = today.toISOString().split('T')[0] + ' ' + today.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  
  list.unshift({ timestamp: timeStr, action: actionMessage, type: type });
  saveDB('db_activities', list);
}

function triggerToast(message, type = 'success') {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type} glass-panel`;
  
  let iconClass = 'fa-circle-check';
  if (type === 'error') iconClass = 'fa-circle-xmark';
  if (type === 'info') iconClass = 'fa-circle-info';
  
  toast.innerHTML = `
    <i class="fa-solid ${iconClass}" style="color: ${type === 'success' ? '#f48120' : type === 'error' ? '#ef4444' : '#ffbe1a'}"></i>
    <span style="font-size: 0.8rem; font-weight: 500;">${message}</span>
  `;
  
  container.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 50);
  
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}

document.addEventListener('DOMContentLoaded', () => {
  // Set light ERP defaults
  document.documentElement.classList.remove('light-theme');
  document.documentElement.classList.remove('dark-theme');

  const loader = document.getElementById('loaderWrapper');
  if (loader) {
    setTimeout(() => loader.classList.add('fade-out'), 300);
  }

  const role = localStorage.getItem('userRole') || 'hod';
  const name = localStorage.getItem('userName') || 'Dr. R. Poonkuzhali';

  document.querySelectorAll('.user-session-name').forEach(el => el.textContent = name);
  document.querySelectorAll('.user-session-role').forEach(el => el.textContent = role.toUpperCase());
  document.querySelectorAll('.user-session-initials').forEach(el => {
    const initials = name.split(' ').map(n => n[0]).join('').substring(0, 2);
    el.textContent = initials || 'RP';
  });

  const sidebar = document.getElementById('sidebar');
  const menuToggle = document.getElementById('menuToggle');
  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      sidebar.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
      if (sidebar.classList.contains('active') && !sidebar.contains(e.target) && e.target !== menuToggle) {
        sidebar.classList.remove('active');
      }
    });
  }

  const profileContainer = document.getElementById('profileDropdownContainer');
  if (profileContainer) {
    const profileBtn = document.getElementById('profileDropdownBtn');
    profileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      profileContainer.classList.toggle('active');
    });
    document.addEventListener('click', () => {
      profileContainer.classList.remove('active');
    });
  }

  if (document.getElementById('hodDashboardArea')) {
    initHODDashboard();
  }

  if (document.getElementById('studentTableArea')) {
    initStudentCRUD();
  }

  if (document.getElementById('facultyTableArea')) {
    initFacultyCRUD();
  }
});

async function initHODDashboard() {
  let students = [];
  let faculty = [];
  try {
    const resStud = await fetch('http://localhost:5000/api/v1/students');
    students = await resStud.json();
    const resFac = await fetch('http://localhost:5000/api/v1/faculty');
    faculty = await resFac.json();
  } catch (e) {
    console.error("Error loading dashboard stats from backend:", e);
    students = getDB('db_students');
    faculty = getDB('db_faculty');
  }

  const totalStudentsEl = document.getElementById('totalStudentsCount');
  const totalFacultyEl = document.getElementById('totalFacultyCount');
  const activityList = document.getElementById('recentActivityList');

  if (totalStudentsEl) totalStudentsEl.textContent = students.length;
  if (totalFacultyEl) totalFacultyEl.textContent = faculty.length;

  if (activityList) {
    const activities = getDB('db_activities').slice(0, 4);
    activityList.innerHTML = '';
    if (activities.length === 0) {
      activityList.innerHTML = `<div style="text-align:center; color:var(--text-muted); padding:30px;">No recent operations logs.</div>`;
      return;
    }

    activityList.innerHTML = activities.map(act => {
      let icon = 'fa-plus';
      let iconColor = 'var(--orange-primary)';
      if (act.type === 'edit') {
        icon = 'fa-pen';
        iconColor = '#ffbe1a';
      }
      if (act.type === 'delete') {
        icon = 'fa-trash';
        iconColor = '#ef4444';
      }

      return `
        <div class="glass-panel" style="padding: 12px 16px; border-radius: var(--radius-md); display:flex; align-items:center; gap:12px; margin-bottom:10px; background:rgba(19, 44, 84, 0.35);">
          <div style="width:30px; height:30px; border-radius:var(--radius-sm); background:rgba(255,255,255,0.03); border:1px solid var(--border-glass); display:flex; align-items:center; justify-content:center; color:${iconColor}">
            <i class="fa-solid ${icon}"></i>
          </div>
          <div style="flex-grow:1; overflow:hidden;">
            <p style="font-size:0.82rem; font-weight:500; text-overflow:ellipsis; overflow:hidden; white-space:nowrap;">${act.action}</p>
            <span style="font-size:0.68rem; color:var(--text-muted);"><i class="fa-regular fa-clock"></i> ${act.timestamp}</span>
          </div>
        </div>
      `;
    }).join('');
  }
}

function initStudentCRUD() {
  const tableBody = document.querySelector('#studentsTable tbody');
  const searchInput = document.getElementById('studentSearch');
  const addBtn = document.getElementById('openAddStudentModal');
  const modal = document.getElementById('studentModal');
  const form = document.getElementById('studentForm');
  const modalClose = modal.querySelector('.modal-close-btn');
  const cancelBtn = document.getElementById('cancelStudentForm');
  const modalTitle = document.getElementById('studentModalTitle');
  const submitBtn = form.querySelector('button[type="submit"]');

  const detailModal = document.getElementById('studentDetailModal');
  const detailClose = detailModal.querySelector('.modal-close-btn');
  const detailCancel = document.getElementById('closeDetailStudentBtn');
  let currentPage = 1;
  const rowsPerPage = 5;
  let filteredList = [];
  let editMode = false;
  let editingId = null;
  let activeAttnFilter = 'All';

  // Attendance filter tab parameters
  const filterTabs = document.querySelectorAll('.filter-tab');
  if (filterTabs.length > 0) {
    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        filterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        activeAttnFilter = tab.dataset.filter;
        currentPage = 1;
        renderTable();
      });
    });
  }

  function renderTable() {
    const students = getDB('db_students');
    const searchVal = searchInput ? searchInput.value.toLowerCase() : '';

    filteredList = students.filter(s => {
      const matchesSearch = s.id.toLowerCase().includes(searchVal) ||
                            s.name.toLowerCase().includes(searchVal) ||
                            s.email.toLowerCase().includes(searchVal);
      
      let matchesAttn = true;
      const attn = parseFloat(s.attendance) || 85.0; // Fallback to 85%
      if (activeAttnFilter === 'good') {
        matchesAttn = attn >= 80;
      } else if (activeAttnFilter === 'shortage') {
        matchesAttn = attn >= 75 && attn < 80;
      } else if (activeAttnFilter === 'critical') {
        matchesAttn = attn < 75;
      }
      
      return matchesSearch && matchesAttn;
    });

    const totalRows = filteredList.length;
    const totalPages = Math.ceil(totalRows / rowsPerPage) || 1;

    if (currentPage > totalPages) currentPage = totalPages;

    const startIndex = (currentPage - 1) * rowsPerPage;
    const endIndex = Math.min(startIndex + rowsPerPage, totalRows);
    
    const pageRows = filteredList.slice(startIndex, endIndex);

    tableBody.innerHTML = '';

    if (pageRows.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:var(--text-muted); padding:20px;">No students records found.</td></tr>`;
      updatePaginationControls(0, 0, 0, 1);
      return;
    }

    pageRows.forEach(s => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${s.id}</td>
        <td><strong>${s.name}</strong></td>
        <td>${s.dept}</td>
        <td>${s.year}</td>
        <td>${s.email}</td>
        <td><strong style="color:var(--gold-accent)">${s.GPA}</strong></td>
        <td>
          <div class="row-actions-group">
            <button class="row-action-icon-btn btn-view-stud" data-id="${s.id}" title="View Details"><i class="fa-solid fa-eye"></i></button>
            <button class="row-action-icon-btn btn-edit-stud" data-id="${s.id}" title="Edit"><i class="fa-solid fa-pen"></i></button>
            <button class="row-action-icon-btn row-action-icon-delete btn-delete-stud" data-id="${s.id}" title="Delete"><i class="fa-solid fa-trash"></i></button>
          </div>
        </td>
      `;
      tableBody.appendChild(row);
    });

    tableBody.querySelectorAll('.btn-view-stud').forEach(btn => {
      btn.addEventListener('click', () => viewStudentDetails(btn.dataset.id));
    });
    tableBody.querySelectorAll('.btn-edit-stud').forEach(btn => {
      btn.addEventListener('click', () => openEditModal(btn.dataset.id));
    });
    tableBody.querySelectorAll('.btn-delete-stud').forEach(btn => {
      btn.addEventListener('click', () => deleteStudentRow(btn.dataset.id));
    });

    updatePaginationControls(startIndex + 1, endIndex, totalRows, totalPages);
  }

  function updatePaginationControls(start, end, total, totalPages) {
    const desc = document.getElementById('paginationInfoText');
    const prevBtn = document.getElementById('prevPageBtn');
    const nextBtn = document.getElementById('nextPageBtn');

    if (desc) {
      if (total === 0) {
        desc.textContent = 'Showing 0 to 0 of 0 entries';
      } else {
        desc.textContent = `Showing ${start} to ${end} of ${total} entries`;
      }
    }

    if (prevBtn) prevBtn.disabled = currentPage === 1;
    if (nextBtn) nextBtn.disabled = currentPage === totalPages;
  }

  const prevBtn = document.getElementById('prevPageBtn');
  const nextBtn = document.getElementById('nextPageBtn');
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentPage > 1) {
        currentPage--;
        renderTable();
      }
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const totalPages = Math.ceil(filteredList.length / rowsPerPage) || 1;
      if (currentPage < totalPages) {
        currentPage++;
        renderTable();
      }
    });
  }

  if (addBtn) {
    addBtn.addEventListener('click', () => {
      editMode = false;
      form.reset();
      document.getElementById('studId').disabled = false;
      modalTitle.textContent = 'Register Student';
      submitBtn.textContent = 'Register Student';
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
    const students = getDB('db_students');
    const student = students.find(s => s.id === id);

    if (student) {
      document.getElementById('studId').value = student.id;
      document.getElementById('studId').disabled = true;
      document.getElementById('studName').value = student.name;
      document.getElementById('studYear').value = student.year;
      document.getElementById('studEmail').value = student.email;
      document.getElementById('studPhone').value = student.phone;
      document.getElementById('studGpa').value = student.GPA;

      modalTitle.textContent = 'Edit Student Details';
      submitBtn.textContent = 'Save Updates';
      modal.classList.add('active');
    }
  }

  function viewStudentDetails(id) {
    const students = getDB('db_students');
    const student = students.find(s => s.id === id);

    if (student) {
      document.getElementById('detStudId').textContent = student.id;
      document.getElementById('detStudName').textContent = student.name;
      document.getElementById('detStudDept').textContent = student.dept;
      document.getElementById('detStudYear').textContent = student.year;
      document.getElementById('detStudEmail').textContent = student.email;
      document.getElementById('detStudPhone').textContent = student.phone;
      document.getElementById('detStudGpa').textContent = student.GPA;

      detailModal.classList.add('active');
    }
  }

  function closeDetailModal() {
    detailModal.classList.remove('active');
  }
  if (detailClose) detailClose.addEventListener('click', closeDetailModal);
  if (detailCancel) detailCancel.addEventListener('click', closeDetailModal);

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const students = getDB('db_students');

      const idVal = document.getElementById('studId').value.trim();
      const nameVal = document.getElementById('studName').value.trim();
      const deptVal = "Information Technology";
      const yearVal = document.getElementById('studYear').value;
      const emailVal = document.getElementById('studEmail').value.trim();
      const phoneVal = document.getElementById('studPhone').value.trim();
      const gpaVal = document.getElementById('studGpa').value.trim() || '8.0';

      if (!idVal || !nameVal || !emailVal) {
        triggerToast('ID, Name, and Email are required parameters', 'error');
        return;
      }

      if (editMode) {
        const index = students.findIndex(s => s.id === editingId);
        if (index !== -1) {
          const origAttn = students[index].attendance || 85.0;
          const origMarks = students[index].marks || 75;
          students[index] = { id: editingId, name: nameVal, dept: deptVal, year: yearVal, email: emailVal, phone: phoneVal, GPA: gpaVal, attendance: origAttn, marks: origMarks };
          saveDB('db_students', students);
          logSystemActivity(`Modified details of student ID ${editingId}`, 'edit');
          triggerToast('Student record updated', 'success');
        }
      } else {
        if (students.some(s => s.id === idVal)) {
          triggerToast('Student register number already exists', 'error');
          return;
        }
        students.push({ id: idVal, name: nameVal, dept: deptVal, year: yearVal, email: emailVal, phone: phoneVal, GPA: gpaVal, attendance: 82.5, marks: 78 });
        saveDB('db_students', students);
        logSystemActivity(`Registered student ID ${idVal}`, 'add');
        triggerToast('New student added to database', 'success');
      }

      closeModal();
      renderTable();
    });
  }

  function deleteStudentRow(id) {
    if (confirm(`Remove student ID ${id} permanently?`)) {
      let students = getDB('db_students');
      students = students.filter(s => s.id !== id);
      saveDB('db_students', students);
      logSystemActivity(`Removed student ID ${id}`, 'delete');
      triggerToast('Student details deleted', 'error');
      renderTable();
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      currentPage = 1;
      renderTable();
    });
  }

  renderTable();
}

function initFacultyCRUD() {
  const tableBody = document.querySelector('#facultyTable tbody');
  const searchInput = document.getElementById('facultySearch');
  const addBtn = document.getElementById('openAddFacultyModal');
  const modal = document.getElementById('facultyModal');
  const form = document.getElementById('facultyForm');
  const modalClose = modal ? modal.querySelector('.modal-close-btn') : null;
  const cancelBtn = document.getElementById('cancelFacultyForm');
  const modalTitle = document.getElementById('facultyModalTitle');
  const submitBtn = form ? form.querySelector('button[type="submit"]') : null;

  const detailModal = document.getElementById('facultyDetailModal');
  const detailClose = detailModal ? detailModal.querySelector('.modal-close-btn') : null;
  const detailCancel = document.getElementById('closeDetailFacultyBtn');

  let currentPage = 1;
  const rowsPerPage = 5;
  let filteredList = [];

  let editMode = false;
  let editingId = null;

  let localFaculty = [];

  async function loadFaculty() {
    try {
      const res = await fetch('http://localhost:5000/api/v1/faculty');
      localFaculty = await res.json();
    } catch (e) {
      console.error("Error loading faculty from backend:", e);
      localFaculty = getDB('db_faculty');
    }
    populateDynamicFilters();
  }

  function populateDynamicFilters() {
    const specializations = new Set();
    const courses = new Set();

    localFaculty.forEach(f => {
      if (f.specialization) {
        f.specialization.split(',').forEach(s => {
          specializations.add(s.trim());
        });
      }
      const c = f.courseHandling || f.subject;
      if (c) {
        c.split(',').forEach(course => {
          courses.add(course.trim());
        });
      }
    });

    const specSelect = document.getElementById('filterSpecialization');
    if (specSelect) {
      specSelect.innerHTML = '<option value="">All Specializations</option>';
      Array.from(specializations).sort().forEach(s => {
        specSelect.innerHTML += `<option value="${s}">${s}</option>`;
      });
    }

    const courseSelect = document.getElementById('filterCourse');
    if (courseSelect) {
      courseSelect.innerHTML = '<option value="">All Courses</option>';
      Array.from(courses).sort().forEach(c => {
        courseSelect.innerHTML += `<option value="${c}">${c}</option>`;
      });
    }
  }

  function renderTable() {
    const container = document.getElementById('facultyCardsContainer');
    if (!container) return;
    const searchVal = searchInput ? searchInput.value.toLowerCase() : '';

    const filterDesignation = document.getElementById('filterDesignation');
    const filterSpecialization = document.getElementById('filterSpecialization');
    const filterCourse = document.getElementById('filterCourse');
    const filterYear = document.getElementById('filterYear');

    const desVal = filterDesignation ? filterDesignation.value : '';
    const specVal = filterSpecialization ? filterSpecialization.value : '';
    const courseVal = filterCourse ? filterCourse.value : '';
    const yearVal = filterYear ? filterYear.value : '';

    filteredList = localFaculty.filter(f => {
      // 1. Search Query Match (Name, ID, Specialization)
      const fName = f.facultyName || f.name || '';
      const fId = f.facultyId || f.id || '';
      const fSpec = f.specialization || '';

      const nameMatch = fName.toLowerCase().includes(searchVal);
      const idMatch = fId.toLowerCase().includes(searchVal);
      const specMatch = fSpec.toLowerCase().includes(searchVal);
      const queryMatch = nameMatch || idMatch || specMatch;

      if (!queryMatch) return false;

      // 2. Designation Filter Match
      if (desVal) {
        const fDes = (f.designation || '').toLowerCase();
        const dVal = desVal.toLowerCase();
        if (dVal === 'professor') {
          // Must contain 'professor' but not 'associate' or 'assistant'
          if (!fDes.includes('professor') || fDes.includes('assistant') || fDes.includes('associate')) {
            return false;
          }
        } else {
          if (fDes !== dVal) return false;
        }
      }

      // 3. Specialization Filter Match
      if (specVal && (!f.specialization || !f.specialization.toLowerCase().includes(specVal.toLowerCase()))) return false;

      // 4. Course Handling Filter Match
      const fCourse = f.courseHandling || f.subject || '';
      if (courseVal && !fCourse.toLowerCase().includes(courseVal.toLowerCase())) return false;

      // 5. Year Handling Filter Match
      const fYear = f.yearHandling || f.year || '';
      if (yearVal && !fYear.toLowerCase().includes(yearVal.toLowerCase())) return false;

      return true;
    });

    container.innerHTML = '';

    if (filteredList.length === 0) {
      container.innerHTML = `<div style="grid-column: 1/-1; text-align:center; color:var(--text-muted); padding:40px;">No faculty records found.</div>`;
      return;
    }

    filteredList.forEach(f => {
      const card = document.createElement('div');
      card.className = 'data-panel-card glass-panel';
      card.style.display = 'flex';
      card.style.flexDirection = 'column';
      card.style.alignItems = 'center';
      card.style.textAlign = 'center';
      card.style.padding = '24px';
      
      const photoPath = f.profileImage || './assets/logo/hod.png';
      const cHandling = f.courseHandling || f.subject || '—';
      const yHandling = f.yearHandling || f.year || '—';
      
      card.innerHTML = `
        <img src="${photoPath}" alt="${f.facultyName || f.name}" style="width: 110px; height: 110px; border-radius: 50%; object-fit: cover; border: 3px solid var(--primary-color); margin-bottom: 16px;">
        <h3 style="font-size: 1.15rem; font-weight: 700; color: var(--text-primary); margin-bottom: 6px;">${f.facultyName || f.name}</h3>
        <span style="font-size: 0.82rem; font-weight: 600; color: var(--primary-color); text-transform: uppercase; margin-bottom: 12px;">${f.designation || 'Assistant Professor'}</span>
        
        <div style="font-size: 0.85rem; width: 100%; text-align: left; display: flex; flex-direction: column; gap: 8px; border-top: 1px solid rgba(255,255,255,0.08); padding-top: 16px; margin-bottom: 16px;">
          <div><strong style="color: var(--text-muted);">Specialization:</strong> ${f.specialization || '—'}</div>
          <div><strong style="color: var(--text-muted);">Course:</strong> ${cHandling}</div>
          <div><strong style="color: var(--text-muted);">Year:</strong> ${yHandling}</div>
          <div><strong style="color: var(--text-muted);">Email:</strong> <span style="font-size: 0.78rem; word-break: break-all;">${f.email}</span></div>
        </div>

        <div style="display: flex; gap: 10px; margin-top: auto; width: 100%;">
          <button class="btn btn-secondary btn-view-fac" data-id="${f.facultyId || f.id}" style="flex: 1; padding: 8px; font-size: 0.78rem;"><i class="fa-solid fa-eye"></i> View</button>
          <button class="btn btn-primary btn-edit-fac" data-id="${f.facultyId || f.id}" style="flex: 1; padding: 8px; font-size: 0.78rem;"><i class="fa-solid fa-pen"></i> Edit</button>
          <button class="btn row-action-icon-delete btn-delete-fac" data-id="${f.facultyId || f.id}" style="padding: 8px 12px; background: rgba(239, 68, 68, 0.15); border: 1.5px solid rgba(239, 68, 68, 0.3); color: #ef4444; font-size: 0.78rem; border-radius: var(--radius-md);"><i class="fa-solid fa-trash"></i></button>
        </div>
      `;
      container.appendChild(card);
    });

    container.querySelectorAll('.btn-view-fac').forEach(btn => {
      btn.addEventListener('click', () => viewFacultyDetails(btn.dataset.id));
    });
    container.querySelectorAll('.btn-edit-fac').forEach(btn => {
      btn.addEventListener('click', () => openEditModal(btn.dataset.id));
    });
    container.querySelectorAll('.btn-delete-fac').forEach(btn => {
      btn.addEventListener('click', () => deleteFacultyRow(btn.dataset.id));
    });
  }

  function updatePaginationControls(start, end, total, totalPages) {
    const desc = document.getElementById('paginationInfoText');
    const prevBtn = document.getElementById('prevPageBtn');
    const nextBtn = document.getElementById('nextPageBtn');

    if (desc) {
      if (total === 0) {
        desc.textContent = 'Showing 0 to 0 of 0 entries';
      } else {
        desc.textContent = `Showing ${start} to ${end} of ${total} entries`;
      }
    }

    if (prevBtn) prevBtn.disabled = currentPage === 1;
    if (nextBtn) nextBtn.disabled = currentPage === totalPages;
  }

  const prevBtn = document.getElementById('prevPageBtn');
  const nextBtn = document.getElementById('nextPageBtn');
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentPage > 1) {
        currentPage--;
        renderTable();
      }
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const totalPages = Math.ceil(filteredList.length / rowsPerPage) || 1;
      if (currentPage < totalPages) {
        currentPage++;
        renderTable();
      }
    });
  }

  const filterDesignation = document.getElementById('filterDesignation');
  const filterSpecialization = document.getElementById('filterSpecialization');
  const filterCourse = document.getElementById('filterCourse');
  const filterYear = document.getElementById('filterYear');

  [filterDesignation, filterSpecialization, filterCourse, filterYear].forEach(filter => {
    if (filter) {
      filter.addEventListener('change', () => {
        currentPage = 1;
        renderTable();
      });
    }
  });

  if (addBtn) {
    addBtn.addEventListener('click', () => {
      editMode = false;
      form.reset();
      document.getElementById('facId').disabled = false;
      modalTitle.textContent = 'Register Faculty';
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
    const f = localFaculty.find(fac => (fac.facultyId || fac.id) === id);

    if (f) {
      document.getElementById('facId').value = f.facultyId || f.id;
      document.getElementById('facId').disabled = true;
      document.getElementById('facName').value = f.facultyName || f.name;
      document.getElementById('facSubject').value = f.courseHandling || f.subject;
      document.getElementById('facYear').value = f.yearHandling || f.year;
      document.getElementById('facEmail').value = f.email;
      document.getElementById('facPhone').value = f.phone || '9876543201';

      modalTitle.textContent = 'Edit Faculty Details';
      if (submitBtn) submitBtn.textContent = 'Save Updates';
      modal.classList.add('active');
    }
  }

  function viewFacultyDetails(id) {
    const f = localFaculty.find(fac => (fac.facultyId || fac.id) === id);

    if (f) {
      document.getElementById('detFacId').textContent = f.facultyId || f.id;
      document.getElementById('detFacName').textContent = f.facultyName || f.name;
      document.getElementById('detFacSubject').textContent = f.courseHandling || f.subject;
      document.getElementById('detFacYear').textContent = f.yearHandling || f.year;
      document.getElementById('detFacEmail').textContent = f.email;
      document.getElementById('detFacPhone').textContent = f.phone || '--';

      detailModal.classList.add('active');
    }
  }

  function closeDetailModal() {
    detailModal.classList.remove('active');
  }
  if (detailClose) detailClose.addEventListener('click', closeDetailModal);
  if (detailCancel) detailCancel.addEventListener('click', closeDetailModal);

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const idVal = document.getElementById('facId').value.trim();
      const nameVal = document.getElementById('facName').value.trim();
      const subjectVal = document.getElementById('facSubject').value.trim();
      const yearVal = document.getElementById('facYear').value;
      const emailVal = document.getElementById('facEmail').value.trim();
      const phoneVal = document.getElementById('facPhone').value.trim();

      if (!idVal || !nameVal || !emailVal) {
        triggerToast('ID, Name, and Email are required', 'error');
        return;
      }

      const payload = {
        id: editMode ? editingId : idVal,
        name: nameVal,
        subject: subjectVal,
        year: yearVal,
        email: emailVal,
        phone: phoneVal,
        facultyId: editMode ? editingId : idVal,
        facultyName: nameVal,
        courseHandling: subjectVal,
        yearHandling: yearVal
      };

      async function saveFaculty() {
        try {
          let res;
          if (editMode) {
            res = await fetch(`http://localhost:5000/api/v1/faculty/${editingId}`, {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(payload)
            });
          } else {
            if (localFaculty.some(fac => (fac.facultyId || fac.id) === idVal)) {
              triggerToast('Faculty member ID already exists', 'error');
              return;
            }
            res = await fetch('http://localhost:5000/api/v1/faculty', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(payload)
            });
          }
          if (!res.ok) throw new Error("API error saving faculty");
          triggerToast('Faculty record saved', 'success');
          closeModal();
          await loadFaculty();
          renderTable();
        } catch (e) {
          console.error("Error saving faculty to backend:", e);
          const faculty = getDB('db_faculty');
          if (editMode) {
            const index = faculty.findIndex(fac => (fac.facultyId || fac.id) === editingId);
            if (index !== -1) faculty[index] = payload;
          } else {
            if (faculty.some(fac => (fac.facultyId || fac.id) === idVal)) {
              triggerToast('Faculty member ID already exists', 'error');
              return;
            }
            faculty.push(payload);
          }
          saveDB('db_faculty', faculty);
          triggerToast('Faculty record saved locally', 'success');
          closeModal();
          localFaculty = faculty;
          renderTable();
        }
      }
      saveFaculty();
    });
  }

  function deleteFacultyRow(id) {
    if (confirm(`Remove faculty ID ${id} permanently?`)) {
      async function deleteFac() {
        try {
          const res = await fetch(`http://localhost:5000/api/v1/faculty/${id}`, {
            method: 'DELETE'
          });
          if (!res.ok) throw new Error("API error deleting faculty");
          triggerToast('Faculty record deleted', 'success');
          await loadFaculty();
          renderTable();
        } catch (e) {
          console.error("Error deleting faculty from backend:", e);
          let faculty = getDB('db_faculty');
          faculty = faculty.filter(fac => (fac.facultyId || fac.id) !== id);
          saveDB('db_faculty', faculty);
          triggerToast('Faculty record deleted locally', 'error');
          localFaculty = faculty;
          renderTable();
        }
      }
      deleteFac();
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      currentPage = 1;
      renderTable();
    });
  }

  // Draw initial state
  async function init() {
    await loadFaculty();
    renderTable();
  }
  init();
}
