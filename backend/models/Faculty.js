const mongoose = require('mongoose');

const FacultySchema = new mongoose.Schema({
  // Legacy fields for compatibility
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
  subject: {
    type: String,
    default: ''
  },
  year: {
    type: String,
    default: ''
  },
  phone: {
    type: String,
    default: ''
  },

  // New fields requested
  facultyId: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  facultyName: {
    type: String,
    required: true
  },
  designation: {
    type: String,
    default: 'Assistant Professor'
  },
  specialization: {
    type: String,
    default: ''
  },
  email: {
    type: String,
    required: true
  },
  AICTEFacultyId: {
    type: String,
    default: ''
  },
  collegeId: {
    type: String,
    default: ''
  },
  department: {
    type: String,
    default: 'Information Technology'
  },
  profileImage: {
    type: String,
    default: ''
  },
  linkedinProfile: {
    type: String,
    default: '#'
  },
  irinsProfile: {
    type: String,
    default: '#'
  },
  profileUrl: {
    type: String,
    default: '#'
  },
  courseHandling: {
    type: String,
    default: ''
  },
  yearHandling: {
    type: String,
    default: ''
  },
  sectionHandling: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    default: 'Active'
  }
}, {
  timestamps: true,
  collection: 'faculty' // Force collection name to 'faculty' as requested
});

// Auto-sync middleware for legacy and new field sets
FacultySchema.pre('validate', function(next) {
  if (this.facultyId && !this.id) {
    this.id = this.facultyId;
  } else if (this.id && !this.facultyId) {
    this.facultyId = this.id;
  }
  if (this.facultyName && !this.name) {
    this.name = this.facultyName;
  } else if (this.name && !this.facultyName) {
    this.facultyName = this.name;
  }
  if (this.courseHandling && !this.subject) {
    this.subject = this.courseHandling;
  } else if (this.subject && !this.courseHandling) {
    this.courseHandling = this.subject;
  }
  if (this.yearHandling && !this.year) {
    this.year = this.yearHandling;
  } else if (this.year && !this.yearHandling) {
    this.yearHandling = this.year;
  }
  next();
});

module.exports = mongoose.model('Faculty', FacultySchema);
