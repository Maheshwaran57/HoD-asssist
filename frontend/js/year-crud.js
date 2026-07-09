/* ==========================================================================
   HOD ASSIST - REUSABLE YEAR-SPECIFIC CRUD CONTROLLER (year-crud.js)
   ========================================================================== */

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
  initYearCRUD();
});

function initYearCRUD() {
  // 1. Detect Year parameter based on filename path
  const path = window.location.pathname;
  let currentYear = 'I Year';
  if (path.includes('year2.html')) currentYear = 'II Year';
  else if (path.includes('year3.html')) currentYear = 'III Year';
  else if (path.includes('year4.html')) currentYear = 'IV Year';
  
  // Set headers dynamically
  document.getElementById('dynamicYearTitle').textContent = `${currentYear} Students`;
  document.title = `${currentYear} Directory - HOD Assist`;

  // UI Table Elements
  const tableBody = document.querySelector('#yearStudentsTable tbody');
  const searchInput = document.getElementById('yearStudentSearch');
  const filterCgpa = null;
  const filterAttn = null;
  const filterArrears = null;
  const sortBySelector = null;

  // Pagination controls
  const prevBtn = document.getElementById('yearPrevPageBtn');
  const nextBtn = document.getElementById('yearNextPageBtn');
  const pageText = document.getElementById('yearPaginationInfo');

  // Export elements
  const btnExcel = null;
  const btnPdf = null;

  // CRUD Modal elements
  const openAddBtn = document.getElementById('openAddStudentModal');
  const modal = document.getElementById('studentModal');
  const modalClose = modal.querySelector('.modal-close-btn');
  const cancelBtn = document.getElementById('cancelStudentForm');
  const modalTitle = document.getElementById('studentModalTitle');
  const form = document.getElementById('studentForm');
  const submitBtn = form.querySelector('button[type="submit"]');

  // Details Modal elements
  const detailModal = document.getElementById('studentDetailModal');
  const detailClose = detailModal.querySelector('.modal-close-btn');
  const detailCancel = document.getElementById('closeDetailStudentBtn');

  // CRUD States
  let currentPage = 1;
  const rowsPerPage = 5;
  let filteredList = [];
  let editMode = false;
  let editingId = null;

  let localStudents = [];
  const API_URL = 'http://localhost:5000/api/v1';

  async function loadYearStudents() {
    try {
      const res = await fetch(`${API_URL}/students?year=${encodeURIComponent(currentYear)}`);
      localStudents = await res.json();
    } catch (e) {
      console.error("Error fetching students from backend:", e);
      const students = JSON.parse(localStorage.getItem('db_students')) || [];
      localStudents = students.filter(s => s.year === currentYear);
    }
  }

  // Retrieve current year database rows
  function getYearStudents() {
    return localStudents;
  }

  // Save changes back to global DB
  async function saveYearStudent(updatedStudent, isNew = false) {
    try {
      let res;
      if (isNew) {
        res = await fetch(`${API_URL}/students`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updatedStudent)
        });
      } else {
        res = await fetch(`${API_URL}/students/${updatedStudent.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updatedStudent)
        });
      }
      if (!res.ok) throw new Error("API error saving student");
    } catch (e) {
      console.error("Error saving student to backend:", e);
      const students = JSON.parse(localStorage.getItem('db_students')) || [];
      if (isNew) {
        students.push(updatedStudent);
      } else {
        const idx = students.findIndex(s => s.id === updatedStudent.id);
        if (idx !== -1) {
          students[idx] = updatedStudent;
        }
      }
      localStorage.setItem('db_students', JSON.stringify(students));
    }
  }

  async function deleteYearStudent(id) {
    try {
      const res = await fetch(`${API_URL}/students/${id}`, {
        method: 'DELETE'
      });
      if (!res.ok) throw new Error("API error deleting student");
    } catch (e) {
      console.error("Error deleting student from backend:", e);
      let students = JSON.parse(localStorage.getItem('db_students')) || [];
      students = students.filter(s => s.id !== id);
      localStorage.setItem('db_students', JSON.stringify(students));
    }
  }

  // 2. Compute Summary Widgets
  function refreshSummaryWidgets() {
    const classList = getYearStudents();
    const total = classList.length;
    
    const el = document.getElementById('statTotalStudents');
    if (el) {
      el.textContent = total;
    }
  }

  // 3. Render Table
  function renderTable() {
    const classList = getYearStudents();
    const searchVal = searchInput ? searchInput.value.toLowerCase() : '';
    const cgpaVal = filterCgpa ? filterCgpa.value : 'All';
    const attnVal = filterAttn ? filterAttn.value : 'All';
    const arrearsVal = filterArrears ? filterArrears.value : 'All';
    const sortVal = sortBySelector ? sortBySelector.value : 'none';

    // Apply Filter Mappings
    let list = classList.filter(s => {
      const matchesSearch = s.id.toLowerCase().includes(searchVal) ||
                            s.name.toLowerCase().includes(searchVal);

      let matchesSection = true;
      const filterSection = document.getElementById('filterSectionDropdown');
      if (filterSection && filterSection.value !== 'All') {
        matchesSection = s.section === filterSection.value;
      }

      let matchesCgpa = true;
      const cgpa = parseFloat(s.GPA) || 0;
      if (cgpaVal === 'high') matchesCgpa = cgpa >= 8.5;
      else if (cgpaVal === 'mid') matchesCgpa = cgpa >= 7.0 && cgpa < 8.5;
      else if (cgpaVal === 'low') matchesCgpa = cgpa < 7.0;

      let matchesAttn = true;
      const attn = parseFloat(s.attendance) || 0;
      if (attnVal === 'high') matchesAttn = attn >= 90;
      else if (attnVal === 'mid') matchesAttn = attn >= 80 && attn < 90;
      else if (attnVal === 'low') matchesAttn = attn < 80;

      let matchesArrears = true;
      const arrCount = parseInt(s.arrears) || 0;
      if (arrearsVal === 'zero') matchesArrears = arrCount === 0;
      else if (arrearsVal === 'few') matchesArrears = arrCount >= 1 && arrCount <= 2;
      else if (arrearsVal === 'many') matchesArrears = arrCount > 2;

      return matchesSearch && matchesSection && matchesCgpa && matchesAttn && matchesArrears;
    });

    // Apply Sort Mappings - default to alphabetical order (A-Z) by name
    list.sort((a, b) => a.name.localeCompare(b.name));

    filteredList = list;

    // Pagination calculations (disabled for professional vertical scrolling)
    const totalRows = filteredList.length;
    const pageRows = filteredList;

    // Hide pagination navigation bar as we scroll vertically now
    const pgBar = document.querySelector('.table-pagination-nav');
    if (pgBar) pgBar.style.display = 'none';

    tableBody.innerHTML = '';

    if (pageRows.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="8" style="text-align:center; color:var(--text-muted); padding:24px;">No student records match the active criteria.</td></tr>`;
      return;
    }

    // Populate rows
    pageRows.forEach(s => {
      const cgpa = parseFloat(s.GPA) || 0;
      const attn = parseFloat(s.attendance) || 0;
      const arrears = parseInt(s.arrears) || 0;

      // Color Badge parameters
      let cgpaBadge = `<span class="badge-status badge-red">${cgpa.toFixed(2)}</span>`;
      if (cgpa >= 8.5) cgpaBadge = `<span class="badge-status badge-green">${cgpa.toFixed(2)}</span>`;
      else if (cgpa >= 7.0) cgpaBadge = `<span class="badge-status badge-orange">${cgpa.toFixed(2)}</span>`;

      let attnBadge = `<span class="badge-status badge-red">${attn.toFixed(1)}%</span>`;
      if (attn >= 90) attnBadge = `<span class="badge-status badge-green">${attn.toFixed(1)}%</span>`;
      else if (attn >= 80) attnBadge = `<span class="badge-status badge-yellow">${attn.toFixed(1)}%</span>`;

      let arrearsBadge = `<span class="badge-status badge-red">${arrears}</span>`;
      if (arrears === 0) arrearsBadge = `<span class="badge-status badge-green">0</span>`;
      else if (arrears <= 2) arrearsBadge = `<span class="badge-status badge-orange">${arrears}</span>`;

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${s.id}</td>
        <td><strong>${s.name}</strong></td>
        <td>${s.gender || 'Female'}</td>
        <td>${cgpaBadge}</td>
        <td>${attnBadge}</td>
        <td>${arrearsBadge}</td>
        <td><span style="font-weight: 600;">${s.section || 'A'}</span></td>
        <td>
          <div class="row-actions-group">
            <button class="row-action-icon-btn btn-view" data-id="${s.id}" title="View Details"><i class="fa-solid fa-eye"></i></button>
            <button class="row-action-icon-btn btn-edit" data-id="${s.id}" title="Edit"><i class="fa-solid fa-pen"></i></button>
            <button class="row-action-icon-btn row-action-icon-delete btn-delete" data-id="${s.id}" title="Delete"><i class="fa-solid fa-trash"></i></button>
          </div>
        </td>
      `;
      tableBody.appendChild(tr);
    });

    // Add CRUD event listeners to action buttons
    tableBody.querySelectorAll('.btn-view').forEach(btn => {
      btn.addEventListener('click', () => viewStudent(btn.dataset.id));
    });
    tableBody.querySelectorAll('.btn-edit').forEach(btn => {
      btn.addEventListener('click', () => openEditModal(btn.dataset.id));
    });
    tableBody.querySelectorAll('.btn-delete').forEach(btn => {
      btn.addEventListener('click', () => deleteStudent(btn.dataset.id));
    });

    updatePaginationControls(startIdx + 1, endIdx, totalRows, totalPages);
  }

  function updatePaginationControls(start, end, total, totalPages) {
    if (pageText) {
      if (total === 0) {
        pageText.textContent = 'Showing 0 to 0 of 0 entries';
      } else {
        pageText.textContent = `Showing ${start} to ${end} of ${total} entries`;
      }
    }
    if (prevBtn) prevBtn.disabled = currentPage === 1;
    if (nextBtn) nextBtn.disabled = currentPage === totalPages;
  }

  // Bind pagination listeners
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

  // Filter triggers
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      currentPage = 1;
      renderTable();
    });
  }

  const filterSection = document.getElementById('filterSectionDropdown');
  if (filterSection) {
    filterSection.addEventListener('change', () => {
      currentPage = 1;
      renderTable();
    });
  }

  // 4. Modal Popups handlers
  if (openAddBtn) {
    openAddBtn.addEventListener('click', () => {
      editMode = false;
      form.reset();
      document.getElementById('studId').disabled = false;
      modalTitle.textContent = 'Register Student Profile';
      submitBtn.textContent = 'Save Student';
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
    const student = localStudents.find(s => s.id === id);

    if (student) {
      document.getElementById('studId').value = student.id;
      document.getElementById('studId').disabled = true;
      document.getElementById('studName').value = student.name;
      document.getElementById('studGender').value = student.gender || 'Female';
      document.getElementById('studSection').value = student.section || 'A';
      document.getElementById('studGpa').value = student.GPA;
      document.getElementById('studAttn').value = student.attendance;
      document.getElementById('studArrears').value = student.arrears;
      document.getElementById('studEmail').value = student.email;
      document.getElementById('studPhone').value = student.phone;
      
      // Additional fields
      if (document.getElementById('studDob')) document.getElementById('studDob').value = student.dob || '';
      if (document.getElementById('studAddress')) document.getElementById('studAddress').value = student.address || '';
      if (document.getElementById('studParentPhone')) document.getElementById('studParentPhone').value = student.fatherPhone || '';
      if (document.getElementById('studBloodGroup')) document.getElementById('studBloodGroup').value = student.bloodGroup || '';

      modalTitle.textContent = 'Edit Student Details';
      submitBtn.textContent = 'Save Updates';
      modal.classList.add('active');
    }
  }

  // View student card details
  function viewStudent(id) {
    const student = localStudents.find(s => s.id === id);

    if (student) {
      document.getElementById('detStudId').textContent = student.id;
      document.getElementById('detStudName').textContent = student.name;
      document.getElementById('detStudGender').textContent = student.gender || 'N/A';
      document.getElementById('detStudSection').textContent = student.section || 'N/A';
      document.getElementById('detStudGpa').textContent = student.GPA;
      document.getElementById('detStudAttn').textContent = `${student.attendance}%`;
      document.getElementById('detStudArrears').textContent = student.arrears;
      document.getElementById('detStudEmail').textContent = student.email;
      document.getElementById('detStudPhone').textContent = student.phone;
      
      // Additional fields
      if (document.getElementById('detStudDob')) document.getElementById('detStudDob').textContent = student.dob || '—';
      if (document.getElementById('detStudAddress')) document.getElementById('detStudAddress').textContent = student.address || '—';
      if (document.getElementById('detStudParentPhone')) document.getElementById('detStudParentPhone').textContent = student.fatherPhone || '—';
      if (document.getElementById('detStudBloodGroup')) document.getElementById('detStudBloodGroup').textContent = student.bloodGroup || '—';

      detailModal.classList.add('active');
    }
  }

  function closeDetailModal() {
    detailModal.classList.remove('active');
  }
  if (detailClose) detailClose.addEventListener('click', closeDetailModal);
  if (detailCancel) detailCancel.addEventListener('click', closeDetailModal);

  // Form submit (Add or Edit save operations)
  if (form) {
    form.addEventListener('submit', async (e) => {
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
      
      // Additional fields
      const dobVal = document.getElementById('studDob') ? document.getElementById('studDob').value : '';
      const addressVal = document.getElementById('studAddress') ? document.getElementById('studAddress').value.trim() : '';
      const parentPhoneVal = document.getElementById('studParentPhone') ? document.getElementById('studParentPhone').value.trim() : '';
      const bloodGroupVal = document.getElementById('studBloodGroup') ? document.getElementById('studBloodGroup').value.trim() : '';

      // Form validation checkpoints
      if (!idVal || !nameVal || !emailVal) {
        if (window.triggerToast) window.triggerToast('Required fields missing', 'error');
        else alert('ID, Name, and Email are required.');
        return;
      }

      const record = {
        id: idVal,
        name: nameVal,
        gender: genderVal,
        dept: "Information Technology",
        year: currentYear, // Locked to current class page
        section: sectionVal,
        GPA: gpaVal,
        attendance: attnVal,
        arrears: arrearsVal,
        email: emailVal,
        phone: phoneVal,
        dob: dobVal,
        address: addressVal,
        fatherPhone: parentPhoneVal,
        bloodGroup: bloodGroupVal
      };

      if (editMode) {
        await saveYearStudent(record, false);
        if (window.triggerToast) window.triggerToast('Student profile updated', 'success');
      } else {
        if (localStudents.some(s => s.id === idVal)) {
          if (window.triggerToast) window.triggerToast('Register ID already exists', 'error');
          else alert('Student Register Number already exists.');
          return;
        }
        await saveYearStudent(record, true);
        if (window.triggerToast) window.triggerToast('Student registered successfully', 'success');
      }

      closeModal();
      await loadYearStudents();
      refreshSummaryWidgets();
      renderTable();
    });
  }

  // Delete student details
  async function deleteStudent(id) {
    if (confirm(`Are you sure you want to delete student profile ${id} permanently?`)) {
      await deleteYearStudent(id);
      if (window.triggerToast) window.triggerToast('Student record deleted', 'error');
      await loadYearStudents();
      refreshSummaryWidgets();
      renderTable();
    }
  }

  // 5. Excel report export (CSV download)
  if (btnExcel) {
    btnExcel.addEventListener('click', () => {
      if (filteredList.length === 0) {
        alert("No records to export.");
        return;
      }
      let csv = "Register Number,Student Name,Section,CGPA,Attendance %,Arrears,Status\n";
      filteredList.forEach(s => {
        const status = (s.arrears > 2 || s.attendance < 75) ? "Critical" : (s.arrears > 0 || s.attendance < 80) ? "Warning" : "Good";
        csv += `"${s.id}","${s.name}","${s.section}","${s.GPA}","${s.attendance}%","${s.arrears}","${status}"\n`;
      });

      const uri = "data:text/csv;charset=utf-8," + encodeURIComponent(csv);
      const link = document.createElement("a");
      link.href = uri;
      link.download = `${currentYear.replace(' ', '_')}_Records.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  }

  if (btnPdf) {
    btnPdf.addEventListener('click', () => {
      window.print();
    });
  }

  // Draw initial state
  async function init() {
    await loadYearStudents();
    refreshSummaryWidgets();
    renderTable();
  }
  init();

  // 6. Contextual Chatbot overrides
  overrideChatbotForYear(currentYear);
}

/**
 * Chatbot logic overrides for current Year
 */
function overrideChatbotForYear(yearName) {
  // Override the processChatbotNLP function contextually
  const originalNLP = window.processChatbotNLP;

  window.processChatbotNLP = async function(query) {
    const norm = query.toLowerCase();
    
    // Refresh student data for accuracy
    const allStudents = JSON.parse(localStorage.getItem('db_students')) || [];
    const classStudents = allStudents.filter(s => s.year === yearName);

    if (norm.includes('placement') || norm.includes('eligible for placement')) {
      const eligible = classStudents.filter(s => parseFloat(s.GPA) >= 7.5 && parseInt(s.arrears) === 0);
      let reply = `<p>Found <strong>${eligible.length}</strong> students in ${yearName} eligible for placement (CGPA ≥ 7.5 and 0 arrears):</p>`;
      if (eligible.length > 0) {
        reply += buildTable(eligible);
      }
      appendMessageBubble('bot', reply);
      return;
    }

    if (norm.includes('cgpa above 9') || norm.includes('gpa above 9')) {
      const elite = classStudents.filter(s => parseFloat(s.GPA) >= 9.0);
      let reply = `<p>Found <strong>${elite.length}</strong> students in ${yearName} with CGPA above 9.0:</p>`;
      if (elite.length > 0) {
        reply += buildTable(elite);
      }
      appendMessageBubble('bot', reply);
      return;
    }

    if (norm.includes('more than 2 arrears') || norm.includes('arrears > 2') || norm.includes('critical arrears')) {
      const highArrears = classStudents.filter(s => parseInt(s.arrears) > 2);
      let reply = `<p>Found <strong>${highArrears.length}</strong> students in ${yearName} with >2 arrears:</p>`;
      if (highArrears.length > 0) {
        reply += buildTableArrears(highArrears);
      }
      appendMessageBubble('bot', reply);
      return;
    }

    if (norm.includes('topper in this year') || norm.includes('topper of this year') || norm.includes('topper of the class')) {
      const sorted = [...classStudents].sort((a, b) => parseFloat(b.GPA) - parseFloat(a.GPA));
      const topper = sorted[0];
      if (topper) {
        appendMessageBubble('bot', `The topper for <strong>${yearName}</strong> is <strong>${topper.name}</strong> (${topper.id}) with a Cumulative GPA of <strong style="color:#ffbe1a;">${topper.GPA}</strong> (Section ${topper.section}).`);
      } else {
        appendMessageBubble('bot', "No student records found.");
      }
      return;
    }

    if (norm.includes('count students with no arrears') || norm.includes('no arrears count') || norm.includes('zero arrears')) {
      const clearHistory = classStudents.filter(s => parseInt(s.arrears) === 0);
      appendMessageBubble('bot', `There are <strong>${clearHistory.length}</strong> students in ${yearName} with <strong>0 arrears</strong>.`);
      return;
    }

    if (norm.includes('yearly academic report') || norm.includes('yearly report') || norm.includes('class report')) {
      const total = classStudents.length;
      if (total === 0) return;

      const sumC = classStudents.reduce((acc, curr) => acc + parseFloat(curr.GPA), 0);
      const avgC = (sumC / total).toFixed(2);

      const sumA = classStudents.reduce((acc, curr) => acc + parseFloat(curr.attendance), 0);
      const avgA = (sumA / total).toFixed(1);

      const clearCount = classStudents.filter(s => parseInt(s.arrears) === 0).length;
      const lowCount = classStudents.filter(s => parseFloat(s.attendance) < 80).length;

      const reportHtml = `
        <p><strong>Yearly Academic Summary - ${yearName}</strong></p>
        <div style="background:rgba(19, 44, 84, 0.4); border:1px solid var(--border-glass); padding:12px; border-radius:var(--radius-sm); margin-top:8px; line-height:1.6; font-size:0.75rem;">
          • <strong>Total Strength:</strong> ${total} students<br>
          • <strong>Average CGPA:</strong> ${avgC}<br>
          • <strong>Average Attendance:</strong> ${avgA}%<br>
          • <strong>Clear of Arrears (0):</strong> ${clearCount} students (${((clearCount/total)*100).toFixed(0)}%)<br>
          • <strong>Attendance Shortage (<80%):</strong> ${lowCount} students
        </div>
      `;
      appendMessageBubble('bot', reportHtml);
      return;
    }

    if (norm.includes('attendance below 80') || norm.includes('attendance below 80%')) {
      const low = classStudents.filter(s => parseFloat(s.attendance) < 80);
      let reply = `<p>Found <strong>${low.length}</strong> students in ${yearName} with attendance < 80%:</p>`;
      if (low.length > 0) {
        reply += buildTableAttn(low);
      }
      appendMessageBubble('bot', reply);
      return;
    }

    if (norm.includes('attendance below 75') || norm.includes('attendance below 75%')) {
      const low = classStudents.filter(s => parseFloat(s.attendance) < 75);
      let reply = `<p>Found <strong>${low.length}</strong> students in ${yearName} with attendance < 75%:</p>`;
      if (low.length > 0) {
        reply += buildTableAttn(low);
      }
      appendMessageBubble('bot', reply);
      return;
    }

    // Fallback
    if (originalNLP) {
      await originalNLP(query);
    }
  };

  function buildTable(list) {
    let t = `<div class="chat-table-wrapper"><table class="chat-custom-table"><thead><tr><th>ID</th><th>Name</th><th>CGPA</th></tr></thead><tbody>`;
    list.forEach(s => t += `<tr><td>${s.id}</td><td>${s.name}</td><td style="color:#10b981; font-weight:600;">${s.GPA}</td></tr>`);
    t += `</tbody></table></div>`;
    return t;
  }

  function buildTableArrears(list) {
    let t = `<div class="chat-table-wrapper"><table class="chat-custom-table"><thead><tr><th>ID</th><th>Name</th><th>Arrears</th></tr></thead><tbody>`;
    list.forEach(s => t += `<tr><td>${s.id}</td><td>${s.name}</td><td style="color:#ef4444; font-weight:600;">${s.arrears}</td></tr>`);
    t += `</tbody></table></div>`;
    return t;
  }

  function buildTableAttn(list) {
    let t = `<div class="chat-table-wrapper"><table class="chat-custom-table"><thead><tr><th>ID</th><th>Name</th><th>Attn %</th></tr></thead><tbody>`;
    list.forEach(s => t += `<tr><td>${s.id}</td><td>${s.name}</td><td style="color:#ef4444; font-weight:600;">${s.attendance}%</td></tr>`);
    t += `</tbody></table></div>`;
    return t;
  }
}
