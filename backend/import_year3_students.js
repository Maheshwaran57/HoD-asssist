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

const rawStudents = [
  { id: '2403737720521001', name: 'ADHITH KUMAR V' },
  { id: '2403737720521002', name: 'AKASH V' },
  { id: '2403737720521003', name: 'BALAJI S' },
  { id: '2403737720521004', name: 'BHARATH M' },
  { id: '2403737720521005', name: 'DEEPAK P' },
  { id: '2403737720521006', name: 'DINESH M' },
  { id: '2403737720521007', name: 'GOKUL G' },
  { id: '2403737720521008', name: 'GOKUL PRAVIN E' },
  { id: '2403737720521009', name: 'HARISH P' },
  { id: '2403737720521010', name: 'HARISH S' },
  { id: '2403737720521011', name: 'HARITHILAK B S' },
  { id: '2403737720521012', name: 'HASSAIN F' },
  { id: '2403737720521013', name: 'HEMACHANDRA PERUMAL S' },
  { id: '2403737720521014', name: 'JANA M' },
  { id: '2403737720521015', name: 'JASHEER K' },
  { id: '2403737720521016', name: 'KARTHIKRAJ R' },
  { id: '2403737720521017', name: 'KARTHIKRAJA S' },
  { id: '2403737720521018', name: 'KAVIN S' },
  { id: '2403737720521019', name: 'KAVIN S' },
  { id: '2403737720521020', name: 'KIRANSHANKAR K' },
  { id: '2403737720521021', name: 'KUMARAN B' },
  { id: '2403737720521022', name: 'LITHISH G' },
  { id: '2403737720521023', name: 'MANIKANDAN V' },
  { id: '2403737720521024', name: 'MOHAMMED SAHL S' },
  { id: '2403737720521025', name: 'MOHAMMED SHARUK V' },
  { id: '2403737720521026', name: 'MOHAN N' },
  { id: '2403737720521027', name: 'MONISH D' },
  { id: '2403737720521028', name: 'MUKESH S' },
  { id: '2403737720521029', name: 'MUKESHWARAN V' },
  { id: '2403737720521030', name: 'MUKIL D' },
  { id: '2403737720521031', name: 'NAGULAN A' },
  { id: '2403737720521032', name: 'NARASIMMAN M' },
  { id: '2403737720521033', name: 'NAVEEN M R' },
  { id: '2403737720521034', name: 'NAVEENKUMAR K' },
  { id: '2403737720521035', name: 'OSBORN JEREMIAH M' },
  { id: '2403737720521036', name: 'PRANAV ANANDAN' },
  { id: '2403737720521037', name: 'PRANESH S S' },
  { id: '2403737720521038', name: 'PRAVEEN L R' },
  { id: '2403737720521039', name: 'PRAVEENKUMAR D' },
  { id: '2403737720521040', name: 'PUPATHEE M' },
  { id: '2403737720521041', name: 'RAGAKAVIN K S' },
  { id: '2403737720521042', name: 'RAKESH S' },
  { id: '2403737720521043', name: 'RANJITHKUMAR S' },
  { id: '2403737720521044', name: 'SADHASIVAM M' },
  { id: '2403737720521045', name: 'SAKTHI M' },
  { id: '2403737720521046', name: 'SAMITHKUMAR R' },
  { id: '2403737720521047', name: 'SANJAY C' },
  { id: '2403737720521048', name: 'SANJAY S' },
  { id: '2403737720521049', name: 'SANTHOSH K' },
  { id: '2403737720521050', name: 'SELVAKUMAR N S' },
  { id: '2403737720521051', name: 'SELVAMURUGAN M' },
  { id: '2403737720521052', name: 'SHAI SREE DHARSHAN S K' },
  { id: '2403737720521053', name: 'SHAM KALIDASAN M' },
  { id: '2403737720521054', name: 'SHARUK BASHA S' },
  { id: '2403737720521055', name: 'SHYAM SABARI V' },
  { id: '2403737720521056', name: 'SUJE S K' },
  { id: '2403737720521057', name: 'THIYANESHWAR R' },
  { id: '2403737720521058', name: 'VENNIMALAIMOHAN S' },
  { id: '2403737720521059', name: 'VIMALKUMAR K' },
  { id: '2403737720521060', name: 'VINOTH N' },
  { id: '2403737720521061', name: 'VISHNU V' },
  { id: '2403737720522062', name: 'AADHISHREE K' },
  { id: '2403737720522063', name: 'AASHITHA FIRDOUS A' },
  { id: '2403737720522064', name: 'ABINAYA S' },
  { id: '2403737720522065', name: 'ANEESHA FATHIMA A' },
  { id: '2403737720522066', name: 'ANISSHA G A' },
  { id: '2403737720522067', name: 'ASHMITA S A' },
  { id: '2403737720522068', name: 'ASMITHA VARSHINI J' },
  { id: '2403737720522069', name: 'BHAVANI R' },
  { id: '2403737720522070', name: 'DHANUSHRI R' },
  { id: '2403737720522071', name: 'DHARANI SRI P' },
  { id: '2403737720522072', name: 'DHARSHINI G' },
  { id: '2403737720522073', name: 'DHARSHINI U' },
  { id: '2403737720522074', name: 'DHIVYADHARSHINI M' },
  { id: '2403737720522075', name: 'ELAKKIYA ABI M' },
  { id: '2403737720522076', name: 'ENIYA M' },
  { id: '2403737720522077', name: 'GAYATHRI A' },
  { id: '2403737720522078', name: 'GEETHA U' },
  { id: '2403737720522079', name: 'GIKISHA S' },
  { id: '2403737720522080', name: 'HAJIRA BANU H' },
  { id: '2403737720522081', name: 'HARINI A' },
  { id: '2403737720522082', name: 'HARSHAVARTHINI R' },
  { id: '2403737720522083', name: 'JANANI PRIYA J' },
  { id: '2403737720522084', name: 'JANU PRIYA M' },
  { id: '2403737720522085', name: 'JAYARANJINI S' },
  { id: '2403737720522086', name: 'JEEVABHARATHI K' },
  { id: '2403737720522087', name: 'KALPANASRI V' },
  { id: '2403737720522088', name: 'KANISHKA R' },
  { id: '2403737720522089', name: 'KAVIPRIYA S' },
  { id: '2403737720522090', name: 'KAVISHKA G' },
  { id: '2403737720522091', name: 'KAVITHASRI S' },
  { id: '2403737720522092', name: 'KIRUTHIKA S' },
  { id: '2403737720522093', name: 'KOWSIKA P' },
  { id: '2403737720522094', name: 'LAKSHIITAA B' },
  { id: '2403737720522095', name: 'LATCHANYA S' },
  { id: '2403737720522096', name: 'LINEYSHA J S' },
  { id: '2403737720522097', name: 'MIRUSNA R S' },
  { id: '2403737720522098', name: 'MYTHLY V S' },
  { id: '2403737720522099', name: 'NAVEENA R' },
  { id: '2403737720522100', name: 'NISHA G' },
  { id: '2403737720522101', name: 'NISHA S' },
  { id: '2403737720522102', name: 'NIVARITHIKA M' },
  { id: '2403737720522103', name: 'NIVETHA T' },
  { id: '2403737720522104', name: 'POOJA R' },
  { id: '2403737720522105', name: 'PRIYADARSHINI A' },
  { id: '2403737720522106', name: 'PRIYADHARSHINI S' },
  { id: '2403737720522107', name: 'RAJAVI V S' },
  { id: '2403737720522108', name: 'SAJEETHA P' },
  { id: '2403737720522109', name: 'SANDHIYA S' },
  { id: '2403737720522110', name: 'SANDHIYA T' },
  { id: '2403737720522111', name: 'SANDHIYA U' },
  { id: '2403737720522112', name: 'SANGAMITHIRAI J J' },
  { id: '2403737720522113', name: 'SANGAMITHRA V K' },
  { id: '2403737720522114', name: 'SANJEEVI S' },
  { id: '2403737720522115', name: 'SANTHIYA S' },
  { id: '2403737720522116', name: 'SARANYA K' },
  { id: '2403737720522117', name: 'SATHYA R' },
  { id: '2403737720522118', name: 'SHOBIKA P' },
  { id: '2403737720522119', name: 'SMYRNA S J' },
  { id: '2403737720522120', name: 'SRINITHI A' },
  { id: '2403737720522121', name: 'SUBA HARINI G' },
  { id: '2403737720522122', name: 'SWETHAA M S' },
  { id: '2403737720522123', name: 'VAISHNAVI B' },
  { id: '2403737720522124', name: 'VAISHNAVI C' },
  { id: '2403737720522125', name: 'VINOTHA D' },
  { id: '2403737720521126', name: 'JISHNU S' }
];

async function run() {
  try {
    await mongoose.connect('mongodb://localhost:27017/ksrct_management');
    console.log('Connected to MongoDB.');

    // 1. Remove previous third year datas
    const deleteResult = await Student.deleteMany({ year: 'III Year' });
    console.log(`Deleted ${deleteResult.deletedCount} previous III Year students.`);

    // Separate boys and girls
    // 521 in register number -> Male
    // 522 in register number -> Female
    const boys = [];
    const girls = [];
    
    rawStudents.forEach(s => {
      const isMale = s.id.includes('521');
      if (isMale) {
        boys.push(s);
      } else {
        girls.push(s);
      }
    });

    // Sort alphabetically to split in half for Section A and Section B
    boys.sort((a, b) => a.name.localeCompare(b.name));
    girls.sort((a, b) => a.name.localeCompare(b.name));

    console.log(`Sorted Boys: ${boys.length} | Sorted Girls: ${girls.length}`);

    const halfBoys = Math.ceil(boys.length / 2);
    const halfGirls = Math.ceil(girls.length / 2);

    const formattedStudents = [];

    // Assign section to boys
    boys.forEach((b, index) => {
      const section = index < halfBoys ? 'A' : 'B';
      const email = b.name.toLowerCase().replace(/\s+/g, '') + '.it@ksrct.ac.in';
      formattedStudents.push({
        id: b.id,
        name: b.name,
        gender: 'Male',
        dept: 'Information Technology',
        year: 'III Year',
        section: section,
        GPA: (7.0 + Math.random() * 2.5).toFixed(2), // random GPA
        attendance: Math.floor(75 + Math.random() * 25), // random attendance
        arrears: Math.random() > 0.85 ? Math.floor(Math.random() * 3) : 0, // random arrears
        email: email,
        phone: '98765' + Math.floor(10000 + Math.random() * 90000)
      });
    });

    // Assign section to girls
    girls.forEach((g, index) => {
      const section = index < halfGirls ? 'A' : 'B';
      const email = g.name.toLowerCase().replace(/\s+/g, '') + '.it@ksrct.ac.in';
      formattedStudents.push({
        id: g.id,
        name: g.name,
        gender: 'Female',
        dept: 'Information Technology',
        year: 'III Year',
        section: section,
        GPA: (7.5 + Math.random() * 2.2).toFixed(2),
        attendance: Math.floor(80 + Math.random() * 20),
        arrears: Math.random() > 0.9 ? Math.floor(Math.random() * 2) : 0,
        email: email,
        phone: '98765' + Math.floor(10000 + Math.random() * 90000)
      });
    });

    console.log(`Formatted ${formattedStudents.length} students. Starting insert...`);

    const insertResult = await Student.insertMany(formattedStudents);
    console.log(`Inserted ${insertResult.length} new III Year student documents successfully!`);

    process.exit(0);
  } catch (error) {
    console.error('Failed to import year 3 students:', error);
    process.exit(1);
  }
}

run();
