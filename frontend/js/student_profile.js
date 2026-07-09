// student_profile.js
// This script extracts a student ID from the URL query string,
// fetches the full record from the backend, and renders a glass‑morphism
// styled profile card.

function getQueryParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

function createField(label, value) {
  const div = document.createElement('div');
  div.className = 'profile-field';
  div.innerHTML = `<strong>${label}</strong>${value || '—'}`;
  return div;
}

async function loadStudent() {
  const studentId = getQueryParam('id');
  const container = document.getElementById('profileContainer');
  if (!studentId) {
    container.innerHTML = '<h2>Student ID missing in URL.</h2>';
    return;
  }

  try {
    const res = await fetch(`http://localhost:5000/api/v1/students/${studentId}`);
    if (!res.ok) throw new Error('Student not found');
    const s = await res.json();

    // Build the card UI
    const fields = [
      createField('Register No.', s.id),
      createField('Department', s.dept),
      createField('Year', s.year),
      createField('Section', s.section),
      createField('Email', s.email),
      createField('Phone', s.phone),
      createField('CGPA', s.GPA),
      createField('Attendance %', s.attendance),
      createField('Arrears', s.arrears),
      createField('DOB', s.dob),
      createField('Dayscholar/Hosteller', s.dayscholarHosteller),
      createField('Community', s.community),
      createField('Caste', s.caste),
      createField('Father', s.fatherName),
      createField('Father Occupation', s.fatherOccupation),
      createField('Mother', s.motherName),
      createField('Mother Occupation', s.motherOccupation),
      createField('Father Phone', s.fatherPhone),
      createField('Mother Phone', s.motherPhone),
      createField('Blood Group', s.bloodGroup),
      createField('Address', s.address)
    ];

    const grid = document.createElement('div');
    grid.className = 'profile-grid';
    fields.forEach(f => grid.appendChild(f));

    container.innerHTML = `<h2>${s.name || '—'}</h2>`;
    container.appendChild(grid);
  } catch (err) {
    container.innerHTML = `<h2>Error: ${err.message}</h2>`;
  }
}

document.addEventListener('DOMContentLoaded', loadStudent);
