const mongoose = require('mongoose');
const Faculty = require('./models/Faculty');
const fs = require('fs');
const path = require('path');

const parsedFacultyPath = 'C:/Users/DHRANISH/.gemini/antigravity/brain/60b7f12d-209e-444b-aa26-9c37a11ad0ba/scratch/parsed_faculty.json';

async function run() {
  try {
    await mongoose.connect('mongodb://localhost:27017/ksrct_management');
    console.log('Connected to MongoDB.');

    // Clear existing Faculty records
    await Faculty.deleteMany({});
    console.log('Cleared existing faculty records.');

    // Load parsed faculty data
    const rawData = fs.readFileSync(parsedFacultyPath, 'utf8');
    const facultyData = JSON.parse(rawData);

    // Some custom adjustments to ensure designations and names match exactly
    // E.g., make sure HOD has Prof & Head designation, etc.
    // Also, map actual IDs matching their initials where possible, or keep CollegeId.
    const preparedDocs = facultyData.map(fac => {
      // Clean up college ID formatting
      let cid = fac.collegeId;
      if (cid.startsWith('FACFACULTYMODAL')) {
        // Generate a standard College ID if it was auto-generated
        // Let's extract initials or use index
        const initials = fac.facultyName.replace(/^(Dr\.|Mr\.|Ms\.)/g, '').replace(/[^A-Z]/g, '');
        cid = `CTITF0${initials.substring(0, 3).toUpperCase()}`;
      }

      // Check and map correct fields
      return {
        facultyId: fac.collegeId.startsWith('FACFACULTYMODAL') ? cid : fac.collegeId,
        facultyName: fac.facultyName,
        designation: fac.designation,
        specialization: fac.specialization,
        email: fac.email,
        AICTEFacultyId: fac.AICTEFacultyId || 'N/A',
        collegeId: fac.collegeId.startsWith('FACFACULTYMODAL') ? cid : fac.collegeId,
        department: "Information Technology",
        profileImage: fac.profileImage || 'assets/images/IT-Faculty-img/default.png',
        linkedinProfile: fac.linkedinProfile,
        irinsProfile: fac.irinsProfile,
        profileUrl: fac.profileUrl,
        courseHandling: fac.courseHandling || '',
        yearHandling: fac.yearHandling || '',
        sectionHandling: fac.sectionHandling || '',
        status: "Active"
      };
    });

    // Make sure we resolve any duplicate facultyId issues
    const seenIds = new Set();
    const uniqueDocs = [];
    for (const doc of preparedDocs) {
      let uniqueId = doc.facultyId;
      let counter = 1;
      while (seenIds.has(uniqueId)) {
        uniqueId = `${doc.facultyId}_${counter}`;
        counter++;
      }
      doc.facultyId = uniqueId;
      doc.collegeId = uniqueId;
      seenIds.add(uniqueId);
      uniqueDocs.push(doc);
    }

    const inserted = await Faculty.insertMany(uniqueDocs);
    console.log(`Successfully imported ${inserted.length} official KSRCT IT faculty profiles!`);
    process.exit(0);
  } catch (error) {
    console.error('Import failed:', error);
    process.exit(1);
  }
}

run();
