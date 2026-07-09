require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('./models/User');
const Room = require('./models/Room');
const Allocation = require('./models/Allocation');
const Complaint = require('./models/Complaint');
const MessMenu = require('./models/MessMenu');
const Notification = require('./models/Notification');
const Staff = require('./models/Staff');
const AuditLog = require('./models/AuditLog');
const Attendance = require('./models/Attendance');
const GatePass = require('./models/GatePass');
const Student = require('./models/Student');
const Faculty = require('./models/Faculty');
const Leave = require('./models/Leave');
const Announcement = require('./models/Announcement');

const dbURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/hostel_management';

const seedDatabase = async () => {
  try {
    console.log('Connecting to database for seeding...');
    await mongoose.connect(dbURI);
    console.log('Connected to Database. Dropping existing collections...');

    await User.deleteMany({});
    await Room.deleteMany({});
    await Allocation.deleteMany({});
    await Complaint.deleteMany({});
    await Attendance.deleteMany({});
    await GatePass.deleteMany({});
    await MessMenu.deleteMany({});
    await Student.deleteMany({});
    await Faculty.deleteMany({});
    await Leave.deleteMany({});
    await Announcement.deleteMany({});
    await Notification.deleteMany({});
    await Staff.deleteMany({});
    await AuditLog.deleteMany({});

    console.log('Seeding admin...');
    const admin = await User.create({
      name: 'Hostel Warden',
      email: 'admin@hostel.com',
      password: 'admin123',
      role: 'admin',
      phone: '+919876543210',
      isActive: true
    });

    console.log('Seeding staff...');
    const staffUsers = [
      { name: 'Ramesh Kumar', email: 'plumber@hostel.com', role: 'staff', staffRole: 'plumber', phone: '+919988776655' },
      { name: 'Suresh Singh', email: 'electrician@hostel.com', role: 'staff', staffRole: 'electrician', phone: '+919988776644' },
      { name: 'Amit Sharma', email: 'cleaner@hostel.com', role: 'staff', staffRole: 'cleaner', phone: '+919988776633' }
    ];

    const createdStaff = [];
    for (let su of staffUsers) {
      const user = await User.create({
        name: su.name,
        email: su.email,
        password: 'staff123',
        role: su.role,
        staffRole: su.staffRole,
        phone: su.phone,
        isActive: true
      });
      
      const staffRecord = await Staff.create({
        user: user._id,
        specialization: su.staffRole,
        availability: true
      });
      createdStaff.push(user);
    }

    console.log('Seeding rooms...');
    const blocks = ['A', 'B', 'C', 'D'];
    const roomsCreated = [];

    for (let block of blocks) {
      for (let floor = 1; floor <= 3; floor++) {
        for (let roomNum = 1; roomNum <= 3; roomNum++) {
          const roomNumber = `${block}${floor}0${roomNum}`;
          let capacity = 3;
          let roomType = 'triple';

          if (roomNum === 1) {
            capacity = 1;
            roomType = 'single';
          } else if (roomNum === 2) {
            capacity = 2;
            roomType = 'double';
          }

          const room = await Room.create({
            block,
            floor,
            roomNumber,
            capacity,
            roomType,
            status: 'available',
            occupants: [],
            amenities: ['Bed', 'Study Table', 'Chair', 'Fan', 'Almirah']
          });
          roomsCreated.push(room);
        }
      }
    }

    console.log('Seeding students and allocating rooms...');
    const indianNames = [
      'Aarav Sharma', 'Priya Patel', 'Rahul Kumar', 'Sneha Reddy', 'Aditya Iyer',
      'Ananya Rao', 'Vikram Singh', 'Divya Nair', 'Rohan Mehta', 'Neha Gupta',
      'Siddharth Joshi', 'Kavita Verma', 'Manish Pandey', 'Pooja Choudhary', 'Arjun Saxena',
      'Shreya Mishra', 'Kunal Sen', 'Ritu Kapoor', 'Sanjay Dutt', 'Jyoti Prasad'
    ];

    const departments = ['CSE', 'ECE', 'EEE', 'ME', 'CE', 'IT'];

    for (let i = 0; i < indianNames.length; i++) {
      const email = `student${i + 1}@hostel.com`;
      const dept = departments[i % departments.length];
      const year = (i % 4) + 1;

      const student = await User.create({
        name: indianNames[i],
        email,
        password: 'student123',
        role: 'student',
        phone: `+9198000000${i < 10 ? '0' + i : i}`,
        department: dept,
        year,
        emergencyContact: {
          name: `Parent of ${indianNames[i]}`,
          phone: '+919900000000',
          relation: 'Father'
        },
        isActive: true
      });

      // Allocate first 15 students to rooms
      if (i < 15) {
        const availableRoom = roomsCreated.find(r => r.occupants.length < r.capacity);
        if (availableRoom) {
          availableRoom.occupants.push(student._id);
          availableRoom.occupancy = availableRoom.occupants.length;
          // Auto update status based on occupancy
          if (availableRoom.occupancy === availableRoom.capacity) {
            availableRoom.status = 'full';
          } else {
            availableRoom.status = 'partial';
          }
          await availableRoom.save();

          await Allocation.create({
            student: student._id,
            room: availableRoom._id,
            allocatedBy: admin._id,
            isActive: true
          });
        }
      }
    }

    console.log('Seeding mess menu...');
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
    const meals = {
      monday: { b: ['Poha', 'Tea', 'Boiled Eggs'], l: ['Roti', 'Dal Tadka', 'Rice', 'Alloo Gobhi'], d: ['Roti', 'Egg Curry', 'Rice', 'Salad'], s: ['Samosa', 'Tea'] },
      tuesday: { b: ['Idli Sambhar', 'Coconut Chutney', 'Tea'], l: ['Roti', 'Rajma Chawal', 'Bhindi Fry'], d: ['Roti', 'Mix Veg', 'Rice', 'Kheer'], s: ['Biscuits', 'Tea'] },
      wednesday: { b: ['Aloo Paratha', 'Curd', 'Pickle'], l: ['Roti', 'Kadi Pakoda', 'Rice', 'Alloo Gajar'], d: ['Roti', 'Chicken Curry', 'Paneer Butter Masala', 'Rice'], s: ['Veg Cutlet', 'Tea'] },
      thursday: { b: ['Methi Paratha', 'Butter', 'Tea'], l: ['Roti', 'Chana Masala', 'Rice', 'Cabbage Sabzi'], d: ['Roti', 'Dal Makhani', 'Rice', 'Ice Cream'], s: ['Puff', 'Coffee'] },
      friday: { b: ['Veg Sandwich', 'Ketchup', 'Tea'], l: ['Roti', 'Black Chana', 'Rice', 'Baingan Bharta'], d: ['Roti', 'Fish Curry', 'Shahi Paneer', 'Rice'], s: ['Pakora', 'Tea'] },
      saturday: { b: ['Puri Sabzi', 'Halwa', 'Tea'], l: ['Veg Biryani', 'Raita', 'Salad'], d: ['Roti', 'Aloo Methi', 'Dal Fry', 'Rice'], s: ['Kachori', 'Tea'] },
      sunday: { b: ['Chole Bhature', 'Lassi'], l: ['Paneer Pulao', 'Dal', 'Roti', 'Gulab Jamun'], d: ['Roti', 'Kadai Paneer', 'Rice', 'Custard'], s: ['Dhokla', 'Tea'] }
    };

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(today.getTime() + i * 24 * 60 * 60 * 1000);
      const dayName = days[currentDate.getDay() === 0 ? 6 : currentDate.getDay() - 1];
      const meal = meals[dayName];

      await MessMenu.create({
        date: currentDate,
        day: dayName,
        breakfast: meal.b,
        lunch: meal.l,
        dinner: meal.d,
        snacks: meal.s,
        isHoliday: false,
        isSpecial: dayName === 'sunday',
        specialNote: dayName === 'sunday' ? 'Sunday Feast' : ''
      });
    }

    console.log('Seeding complaints...');
    const students = await User.find({ role: 'student' });
    const complaintCategories = ['water', 'electricity', 'internet', 'cleaning', 'furniture', 'security', 'others'];
    const complaintPriorities = ['low', 'medium', 'high', 'critical'];

    const sampleComplaints = [
      { title: 'Water leakage in bathroom', desc: 'The tap is leaking continuously.', cat: 'water', pri: 'high' },
      { title: 'Internet speed very slow', desc: 'Not getting more than 1Mbps.', cat: 'internet', pri: 'medium' },
      { title: 'Fan not working', desc: 'The fan in room makes noise and stops.', cat: 'electricity', pri: 'medium' },
      { title: 'Room cleaning requested', desc: 'The corridor needs cleaning.', cat: 'cleaning', pri: 'low' },
      { title: 'Broken study chair leg', desc: 'One leg of the study chair is broken.', cat: 'furniture', pri: 'low' }
    ];

    for (let i = 0; i < 10; i++) {
      const student = students[i % students.length];
      const sample = sampleComplaints[i % sampleComplaints.length];
      const statusList = ['pending', 'assigned', 'in-progress', 'resolved'];
      const status = statusList[i % statusList.length];

      const complaint = await Complaint.create({
        title: sample.title,
        description: sample.desc,
        category: sample.cat,
        priority: sample.pri,
        status,
        student: student._id,
        assignedTo: status !== 'pending' ? createdStaff[i % createdStaff.length]._id : undefined,
        timeline: [
          { status: 'pending', notes: 'Complaint submitted.', updatedBy: student._id }
        ]
      });

      if (status !== 'pending') {
        complaint.timeline.push({
          status: 'assigned',
          notes: 'Assigned to maintenance team.',
          updatedBy: admin._id
        });
      }

      if (status === 'in-progress') {
        complaint.timeline.push({
          status: 'in-progress',
          notes: 'Work started.',
          updatedBy: complaint.assignedTo
        });
      }

      if (status === 'resolved') {
        complaint.timeline.push({
          status: 'resolved',
          notes: 'Issue fixed completely.',
          updatedBy: complaint.assignedTo
        });
        complaint.resolutionNotes = 'Fixed the issue.';
        await complaint.save();

        await Staff.findOneAndUpdate(
          { user: complaint.assignedTo },
          { $inc: { completedCount: 1 } }
        );
      }

      await complaint.save();
    }

    console.log('Seeding attendance...');
    const attendanceToday = new Date();
    attendanceToday.setHours(0, 0, 0, 0);
    // Seed attendance for first 12 students
    for (let i = 0; i < 12; i++) {
      await Attendance.create({
        student: students[i]._id,
        date: attendanceToday,
        status: 'present'
      });
    }

    console.log('Seeding gate passes...');
    await GatePass.create({
      student: students[0]._id,
      reason: 'Family wedding function in hometown.',
      departureDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      arrivalDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
      status: 'pending'
    });

    await GatePass.create({
      student: students[1]._id,
      reason: 'Medical appointment with dentist.',
      departureDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      arrivalDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      status: 'approved',
      approvedBy: admin._id
    });

    await GatePass.create({
      student: students[2]._id,
      reason: 'Weekend visit to cousins house.',
      departureDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
      arrivalDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      status: 'rejected',
      approvedBy: admin._id,
      rejectionReason: 'Curfew dates overlapping with upcoming semester exams.'
    });

    console.log('Seeding IT Department students...');
    const studentsSeed = [
      { id: "IT2023001", name: "Aravind Kumar", gender: "Male", dept: "Information Technology", year: "IV Year", section: "A", GPA: "8.8", attendance: 94.5, arrears: 0, email: "aravind.it@college.edu", phone: "9876543210" },
      { id: "IT2023002", name: "Sneha Ram", gender: "Female", dept: "Information Technology", year: "IV Year", section: "A", GPA: "9.2", attendance: 88.2, arrears: 0, email: "sneha.it@college.edu", phone: "9876543211" },
      { id: "IT2023003", name: "Dharanish G", gender: "Male", dept: "Information Technology", year: "IV Year", section: "B", GPA: "9.5", attendance: 97.0, arrears: 0, email: "dharan.it@college.edu", phone: "9876543212" },
      { id: "IT2023008", name: "Harini Priya", gender: "Female", dept: "Information Technology", year: "IV Year", section: "B", GPA: "7.8", attendance: 81.0, arrears: 1, email: "harini.it@college.edu", phone: "9876543217" },
      { id: "IT2023009", name: "Manoj Kumar", gender: "Male", dept: "Information Technology", year: "IV Year", section: "A", GPA: "6.9", attendance: 76.5, arrears: 3, email: "manoj.it@college.edu", phone: "9876543218" },
      { id: "IT2023010", name: "Divya Bharathi", gender: "Female", dept: "Information Technology", year: "IV Year", section: "A", GPA: "8.6", attendance: 92.0, arrears: 0, email: "divya.it@college.edu", phone: "9876543219" },
      { id: "IT2023011", name: "Pradeep Raj", gender: "Male", dept: "Information Technology", year: "IV Year", section: "B", GPA: "7.2", attendance: 68.0, arrears: 2, email: "pradeep.it@college.edu", phone: "9876543220" },

      { id: "IT2023004", name: "Pooja Hegde", gender: "Female", dept: "Information Technology", year: "III Year", section: "A", GPA: "8.1", attendance: 78.5, arrears: 1, email: "pooja.it@college.edu", phone: "9876543213" },
      { id: "IT2023007", name: "Kavya Madhavan", gender: "Female", dept: "Information Technology", year: "III Year", section: "B", GPA: "8.9", attendance: 89.6, arrears: 0, email: "kavya.it@college.edu", phone: "9876543216" },
      { id: "IT2023012", name: "Rithvik S", gender: "Male", dept: "Information Technology", year: "III Year", section: "A", GPA: "9.1", attendance: 93.5, arrears: 0, email: "rithvik.it@college.edu", phone: "9876543221" },
      { id: "IT2023013", name: "Deepika R", gender: "Female", dept: "Information Technology", year: "III Year", section: "B", GPA: "7.4", attendance: 82.0, arrears: 0, email: "deepika.it@college.edu", phone: "9876543222" },
      { id: "IT2023014", name: "Sanjay Dutt", gender: "Male", dept: "Information Technology", year: "III Year", section: "A", GPA: "6.5", attendance: 61.5, arrears: 4, email: "sanjay.it@college.edu", phone: "9876543223" },
      { id: "IT2023015", name: "Swetha Mohan", gender: "Female", dept: "Information Technology", year: "III Year", section: "B", GPA: "8.7", attendance: 91.0, arrears: 0, email: "swetha.it@college.edu", phone: "9876543224" },

      { id: "IT2023005", name: "Vikram Seth", gender: "Male", dept: "Information Technology", year: "II Year", section: "A", GPA: "7.9", attendance: 72.1, arrears: 0, email: "vikram.it@college.edu", phone: "9876543214" },
      { id: "IT2023016", name: "Nisha Agarwal", gender: "Female", dept: "Information Technology", year: "II Year", section: "A", GPA: "8.4", attendance: 85.0, arrears: 0, email: "nisha.it@college.edu", phone: "9876543225" },
      { id: "IT2023017", name: "Gautham Karthik", gender: "Male", dept: "Information Technology", year: "II Year", section: "B", GPA: "7.0", attendance: 80.5, arrears: 2, email: "gautham.it@college.edu", phone: "9876543226" },
      { id: "IT2023018", name: "Meera Nair", gender: "Female", dept: "Information Technology", year: "II Year", section: "B", GPA: "8.8", attendance: 95.0, arrears: 0, email: "meera.n@college.edu", phone: "9876543227" },
      { id: "IT2023019", name: "Karthik Sivakumar", gender: "Male", dept: "Information Technology", year: "II Year", section: "A", GPA: "6.2", attendance: 74.0, arrears: 3, email: "karthik.it@college.edu", phone: "9876543228" },
      { id: "IT2023020", name: "Shalini Ajith", gender: "Female", dept: "Information Technology", year: "II Year", section: "B", GPA: "9.3", attendance: 96.5, arrears: 0, email: "shalini.it@college.edu", phone: "9876543229" },

      { id: "IT2023006", name: "Arjun Das", gender: "Male", dept: "Information Technology", year: "I Year", section: "A", GPA: "8.5", attendance: 58.4, arrears: 1, email: "arjun.it@college.edu", phone: "9876543215" },
      { id: "IT2023021", name: "Vijay Sethupathi", gender: "Male", dept: "Information Technology", year: "I Year", section: "A", GPA: "8.2", attendance: 88.0, arrears: 0, email: "vijay.it@college.edu", phone: "9876543230" },
      { id: "IT2023022", name: "Keerthy Suresh", gender: "Female", dept: "Information Technology", year: "I Year", section: "B", GPA: "9.0", attendance: 92.5, arrears: 0, email: "keerthy.it@college.edu", phone: "9876543231" },
      { id: "IT2023023", name: "Sivakarthikeyan D", gender: "Male", dept: "Information Technology", year: "I Year", section: "B", GPA: "7.5", attendance: 82.0, arrears: 1, email: "sk.it@college.edu", phone: "9876543232" },
      { id: "IT2023024", name: "Anupama Parameswaran", gender: "Female", dept: "Information Technology", year: "I Year", section: "A", GPA: "8.7", attendance: 90.0, arrears: 0, email: "anupama.it@college.edu", phone: "9876543233" },
      { id: "IT2023025", name: "Madhavan R", gender: "Male", dept: "Information Technology", year: "I Year", section: "B", GPA: "6.8", attendance: 71.0, arrears: 2, email: "maddy.it@college.edu", phone: "9876543234" }
    ];
    await Student.insertMany(studentsSeed);

    console.log('Seeding IT Department faculty...');
    const facultySeed = [
      { id: "FACIT001", name: "Dr. R. Poonkuzhali", subject: "Quantum Computing", year: "IV Year", email: "poonkuzhali.it@ksrct.ac.in", phone: "9876543201" },
      { id: "FACIT002", name: "Mrs. Meera Jasmine", subject: "Web Development", year: "II Year", email: "meera.it@college.edu", phone: "9876543202" },
      { id: "FACIT003", name: "Mr. Anand Srinivasan", subject: "Artificial Intelligence", year: "III Year", email: "anand.it@college.edu", phone: "9876543203" },
      { id: "FACIT004", name: "Dr. P. Velmurugan", subject: "Cryptography & Security", year: "IV Year", email: "velu.it@college.edu", phone: "9876543204" },
      { id: "FACIT005", name: "Mrs. Revathy Subramanian", subject: "Software Engineering", year: "I Year", email: "revathy.it@college.edu", phone: "9876543205" }
    ];
    await Faculty.insertMany(facultySeed);

    console.log('Seeding IT Department leaves...');
    const leavesSeed = [
      { id: "L001", studentId: "IT2023004", studentName: "Pooja Hegde", type: "Sick Leave", duration: "2 Days", reason: "Fever and cold", status: "Pending" },
      { id: "L002", studentId: "IT2023005", studentName: "Vikram Seth", type: "Casual Leave", duration: "1 Day", reason: "Family event", status: "Pending" },
      { id: "L003", studentId: "IT2023001", studentName: "Aravind Kumar", type: "On Duty (OD)", duration: "1 Day", reason: "Hackathon participation", status: "Approved" }
    ];
    await Leave.insertMany(leavesSeed);

    console.log('Seeding IT Department announcements...');
    const announcementsSeed = [
      { id: "A001", title: "IA-II Exam Schedules Published", date: "Today", target: "All Students", content: "Internal Assessment II schedules are updated in the department circular board." },
      { id: "A002", title: "Phase-I Project Reviews Finalized", date: "Today", target: "IV Year Students", content: "IV Year Phase-I review schedules are released by turing guides." }
    ];
    await Announcement.insertMany(announcementsSeed);

    console.log('Database Seeding Completed Successfully! 🌱');
    process.exit(0);
  } catch (error) {
    console.error('Seeding Failed:', error);
    process.exit(1);
  }
};

seedDatabase();