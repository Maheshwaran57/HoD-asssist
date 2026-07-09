const express = require('express');
const router = express.Router();
const controller = require('../controllers/departmentController');

// Student endpoints
router.get('/students', controller.getStudents);
router.post('/students', controller.addStudent);
router.put('/students/:id', controller.updateStudent);
router.delete('/students/:id', controller.deleteStudent);

// Faculty endpoints
router.get('/faculty', controller.getFaculty);
router.post('/faculty', controller.addFaculty);
router.put('/faculty/:id', controller.updateFaculty);
router.delete('/faculty/:id', controller.deleteFaculty);

// Leaves & Announcements endpoints
router.get('/leaves', controller.getLeaves);
router.get('/announcements', controller.getAnnouncements);

module.exports = router;
