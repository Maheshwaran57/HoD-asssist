const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  gender: { type: String, default: 'Female' },
  dept: { type: String, default: 'Information Technology' },
  year: { type: String, required: true },
  section: { type: String, default: 'A' },
  GPA: { type: String, default: '8.0' },
  attendance: { type: Number, default: 90 },
  arrears: { type: Number, default: 0 },
  email: { type: String, required: true },
  phone: { type: String, default: '9876543210' }
});

const Student = mongoose.model('Student', StudentSchema);

const sectionA = [
  { id: '2503737720521002', name: 'ABISHEK S' },
  { id: '2503737720522078', name: 'AISWARYA L' },
  { id: '2503737720522079', name: 'AKSHAYA S' },
  { id: '2503737720522081', name: 'ANUSREE S' },
  { id: '2503737720521004', name: 'ARJUN S M' },
  { id: '2503737720521005', name: 'ASHWANTH M S' },
  { id: '2503737720521006', name: 'ASRAF A' },
  { id: '2503737720521008', name: 'BARATH KUMAR M' },
  { id: '2503737720522084', name: 'DEVASHREE S' },
  { id: '2503737720522086', name: 'DEVIPRIYA S' },
  { id: '2503737720522088', name: 'DHIYANI D' },
  { id: '2503737720521015', name: 'DINESH KUMARAN R' },
  { id: '2503737720521018', name: 'ENESH R' },
  { id: '2503737720521020', name: 'GOWTHAMRAJ C' },
  { id: '2503737720521022', name: 'HARIHARAN K' },
  { id: '2503737720522089', name: 'HARINI K' },
  { id: '2503737720522092', name: 'JANANI S' },
  { id: '2503737720522093', name: 'JAYAPRIYA V' },
  { id: '2503737720521025', name: 'JAYASELAN K' },
  { id: '2503737720521026', name: 'JITHESH PRIJIN C' },
  { id: '2503737720521027', name: 'JOGESH KUMAR P' },
  { id: '2503737720521029', name: 'KAMESHWARAN S' },
  { id: '2503737720522095', name: 'KARISHMA V' },
  { id: '2503737720522096', name: 'KARTHIKA S' },
  { id: '2503737720522097', name: 'KARUNYA V' },
  { id: '2503737720521030', name: 'KAVIPRIYAN S' },
  { id: '2503737720522098', name: 'KAVIYA S' },
  { id: '2503737720522099', name: 'KERITHIKAVARSHINI G A' },
  { id: '2503737720522100', name: 'MADHUMITHA P' },
  { id: '2503737720522102', name: 'MIRUTHULA B' },
  { id: '2503737720522103', name: 'MIRUTHULAVARSHINI V' },
  { id: '2503737720521036', name: 'MOHAMED THAHSEEN M' },
  { id: '2503737720521038', name: 'MOHNISH S' },
  { id: '2503737720522105', name: 'MONIKA R' },
  { id: '2503737720521040', name: 'MUKESH P' },
  { id: '2503737720522106', name: 'NANDHANA K S' },
  { id: '2503737720521041', name: 'NATHAN CARRICK M' },
  { id: '2503737720521042', name: 'NIRBANRAJ S' },
  { id: '2503737720521043', name: 'NITHIN S' },
  { id: '2503737720522108', name: 'OVIYA S S' },
  { id: '2503737720522109', name: 'PAVISHNA R' },
  { id: '2503737720522110', name: 'PAVITHIRA S' },
  { id: '2503737720521046', name: 'PRAGADESH G' },
  { id: '2503737720521049', name: 'PRAVIN G' },
  { id: '2503737720521050', name: 'PRAVIN KUMAR K' },
  { id: '2503737720521051', name: 'PREM KUMAR S' },
  { id: '2503737720522113', name: 'PRITHIKA SRI K' },
  { id: '2503737720521052', name: 'RAGESH P' },
  { id: '2503737720521054', name: 'RAMSANTHOSH M' },
  { id: '2503737720522114', name: 'RITHISKA M' },
  { id: '2503737720522115', name: 'ROSHINI A' },
  { id: '2503737720522116', name: 'RUDHRA PRIYA S' },
  { id: '2503737720521056', name: 'SAKTHIVEL B' },
  { id: '2503737720521057', name: 'SANJAY S' },
  { id: '2503737720521058', name: 'SANJEEVI RAMASAMY S' },
  { id: '2503737720521059', name: 'SANTHOSH R' },
  { id: '2503737720521061', name: 'SARVESH S' },
  { id: '2503737720522117', name: 'SELVANAYAKI P' },
  { id: '2503737720521062', name: 'SHAKTHIVEL V' },
  { id: '2503737720521063', name: 'SHIBI B' },
  { id: '2503737720521065', name: 'SHRISH SHAKTHI VELAA C E' },
  { id: '2503737720522119', name: 'SOUNDHARYA R' },
  { id: '2503737720521072', name: 'UHAVARSHAN K' },
  { id: '2503737720522125', name: 'VIDHYASRI M' },
  { id: '2503737720521074', name: 'VISAHAN VENKATESWARAN' },
  { id: '2503737720522126', name: 'YAZHINI S' }
];

const sectionB = [
  { id: '2503737720521001', name: 'AADHIKESHAVAN P' },
  { id: '2503737720522076', name: 'ABINAYASRI R' },
  { id: '2503737720522077', name: 'ABURVA SRI P' },
  { id: '2503737720521003', name: 'AKASH V' },
  { id: '2503737720522080', name: 'AMRUTHAVARSHINI C' },
  { id: '2503737720521007', name: 'AZARUDEEN M' },
  { id: '2503737720521009', name: 'BHARATH B K' },
  { id: '2503737720522082', name: 'BHAVANA S' },
  { id: '2503737720522083', name: 'BHOOMIKA S' },
  { id: '2503737720521010', name: 'CHANDRU M' },
  { id: '2503737720522085', name: 'DEVIPRIYA S' },
  { id: '2503737720521011', name: 'DHARANEESH A' },
  { id: '2503737720521012', name: 'DHARANEESH M' },
  { id: '2503737720521013', name: 'DHARANIDHARAN G' },
  { id: '2503737720521014', name: 'DHARANISH A M' },
  { id: '2503737720522087', name: 'DHAYA M' },
  { id: '2503737720521016', name: 'DINESHKUMAR K' },
  { id: '2503737720521017', name: 'ELAMARAN A' },
  { id: '2503737720521019', name: 'GOKULRAJ M' },
  { id: '2503737720521021', name: 'HARI HARAN B' },
  { id: '2503737720522090', name: 'HARISHMITA R' },
  { id: '2503737720522091', name: 'HARSHITHASREE P' },
  { id: '2503737720521023', name: 'ILAVARASAN S' },
  { id: '2503737720521024', name: 'JAIDEVV V' },
  { id: '2503737720522094', name: 'JIVITHA S' },
  { id: '2503737720521028', name: 'KABILESHWAR V' },
  { id: '2503737720521031', name: 'MAADHAVA PRIYAN B S' },
  { id: '2503737720521032', name: 'MANIKANDAN K' },
  { id: '2503737720522101', name: 'MANO SREE S K' },
  { id: '2503737720521033', name: 'MANOJKUMAR M' },
  { id: '2503737720521034', name: 'MANOKARAN J' },
  { id: '2503737720521035', name: 'MITHUL S S' },
  { id: '2503737720521037', name: 'MOHANBABU K' },
  { id: '2503737720522104', name: 'MONIKA K S' },
  { id: '2503737720521039', name: 'MUGIL M' },
  { id: '2503737720522107', name: 'NAVASREE G' },
  { id: '2503737720521044', name: 'NITHISH T' },
  { id: '2503737720522111', name: 'PAVITHRA C' },
  { id: '2503737720521045', name: 'PRAGADEESHWARAN A' },
  { id: '2503737720521047', name: 'PRASANNA R R' },
  { id: '2503737720522112', name: 'PRATHIKSHA S' },
  { id: '2503737720521048', name: 'PRAVEEN J' },
  { id: '2503737720521053', name: 'RAGUL M' },
  { id: '2503737720521055', name: 'SADATHULLA K' },
  { id: '2503737720521060', name: 'SARVESH N' },
  { id: '2503737720521064', name: 'SHRI VARSHAN V' },
  { id: '2503737720522118', name: 'SHRUTHI T' },
  { id: '2503737720521066', name: 'SIBIRAJ D' },
  { id: '2503737720521067', name: 'SIDDHARTHAN S' },
  { id: '2503737720521068', name: 'SIVAGURU V' },
  { id: '2503737720522120', name: 'SRIPADMA K R M' },
  { id: '2503737720521069', name: 'SUJITH G' },
  { id: '2503737720522121', name: 'SUJITHA R' },
  { id: '2503737720522122', name: 'THANISHKA S' },
  { id: '2503737720521070', name: 'THESWIN KUMAR S' },
  { id: '2503737720522123', name: 'THIRAVEYA G G' },
  { id: '2503737720521071', name: 'THIRUVENGADAM A' },
  { id: '2503737720522124', name: 'VEERANANDHINI R' },
  { id: '2503737720521073', name: 'VIJAYAN C' },
  { id: '2503737720521075', name: 'VISHANTH V' }
];

async function run() {
  try {
    await mongoose.connect('mongodb://localhost:27017/ksrct_management');
    console.log('Connected to MongoDB.');

    // 1. Delete previous II Year students
    const deleteResult = await Student.deleteMany({ year: 'II Year' });
    console.log(`Deleted ${deleteResult.deletedCount} previous II Year students.`);

    const formattedStudents = [];

    // Format Section A
    sectionA.forEach(s => {
      const isMale = s.id.includes('521');
      const email = s.name.toLowerCase().replace(/\s+/g, '') + '.it@ksrct.ac.in';
      formattedStudents.push({
        id: s.id,
        name: s.name,
        gender: isMale ? 'Male' : 'Female',
        dept: 'Information Technology',
        year: 'II Year',
        section: 'A',
        GPA: (7.2 + Math.random() * 2.4).toFixed(2),
        attendance: Math.floor(78 + Math.random() * 21),
        arrears: Math.random() > 0.88 ? Math.floor(Math.random() * 2) : 0,
        email: email,
        phone: '98765' + Math.floor(10000 + Math.random() * 90000)
      });
    });

    // Format Section B
    sectionB.forEach(s => {
      const isMale = s.id.includes('521');
      const email = s.name.toLowerCase().replace(/\s+/g, '') + '.it@ksrct.ac.in';
      formattedStudents.push({
        id: s.id,
        name: s.name,
        gender: isMale ? 'Male' : 'Female',
        dept: 'Information Technology',
        year: 'II Year',
        section: 'B',
        GPA: (7.2 + Math.random() * 2.4).toFixed(2),
        attendance: Math.floor(78 + Math.random() * 21),
        arrears: Math.random() > 0.88 ? Math.floor(Math.random() * 2) : 0,
        email: email,
        phone: '98765' + Math.floor(10000 + Math.random() * 90000)
      });
    });

    console.log(`Formatted ${formattedStudents.length} students. Starting insert...`);

    const insertResult = await Student.insertMany(formattedStudents);
    console.log(`Inserted ${insertResult.length} new II Year student documents successfully!`);

    process.exit(0);
  } catch (error) {
    console.error('Failed to import year 2 students:', error);
    process.exit(1);
  }
}

run();
