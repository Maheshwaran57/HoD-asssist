const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  name: {
    type: String,
    required: true
  },
  gender: {
    type: String,
    enum: ['Male', 'Female'],
    default: 'Female'
  },
  dept: {
    type: String,
    default: 'Information Technology'
  },
  year: {
    type: String,
    required: true,
    enum: ['I Year', 'II Year', 'III Year', 'IV Year']
  },
  section: {
    type: String,
    default: 'A'
  },
  GPA: {
    type: String,
    default: '0.0'
  },
  attendance: {
    type: Number,
    default: 100
  },
  arrears: {
    type: Number,
    default: 0
  },
  email: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    default: ''
  },
  // Extra biodata fields
  dob: { type: String, default: '' },
  dayscholarHosteller: { type: String, default: '' },
  nationality: { type: String, default: '' },
  community: { type: String, default: '' },
  caste: { type: String, default: '' },
  modeOfAdmission: { type: String, default: '' },
  firstGraduate: { type: String, default: '' },
  scholarship: { type: String, default: '' },
  cutoff: { type: String, default: '' },
  twelfthMark: { type: String, default: '' },
  twelfthPercentage: { type: String, default: '' },
  tenthSchool: { type: String, default: '' },
  twelfthSchool: { type: String, default: '' },
  fatherName: { type: String, default: '' },
  fatherOccupation: { type: String, default: '' },
  motherName: { type: String, default: '' },
  motherOccupation: { type: String, default: '' },
  fatherPhone: { type: String, default: '' },
  motherPhone: { type: String, default: '' },
  address: { type: String, default: '' },
  bloodGroup: { type: String, default: '' }
}, {
  timestamps: true
});

module.exports = mongoose.model('Student', StudentSchema);
