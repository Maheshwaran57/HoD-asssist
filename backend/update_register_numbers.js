const mongoose = require('c:/Users/DHRANISH/Desktop/first/backend/node_modules/mongoose');
const Student = require('c:/Users/DHRANISH/Desktop/first/backend/models/Student');

// Full PDF mapping of Student Names to Register Numbers
const pdfMapping = {
  "AAKASH S": "2303737720521001",
  "AANOOR ELAVARASAN M": "2303737720521002",
  "AATHAVAN G": "2303737720521003",
  "ABDUL KALAM U": "2303737720521004",
  "ABDUL RAHMAN SUDHAISH S": "2303737720521005",
  "ABISHEK V": "2303737720521006",
  "AKILESHWARAN A": "2303737720521007",
  "ANTONY VIJAY P": "2303737720521008",
  "ARUL MURUGAN K": "2303737720521009",
  "ARUL S": "2303737720521010",
  "ARUNACHALAM U": "2303737720521011",
  "BHARANIKUMAR T": "2303737720521012",
  "BOOPATHIRAJA G": "2303737720521013",
  "CHANDRU V": "2303737720521014",
  "DAVIS GAVRIL T": "2303737720521015",
  "DEEPAN S": "2303737720521016",
  "DHANUSH M": "2303737720521017",
  "DHANUSH V": "2303737720521018",
  "DHARANEESHWAR V": "2303737720521019",
  "DILEEP PRASANTH N Y": "2303737720521020",
  "DINESHKUMAR C": "2303737720521021",
  "GIRI PRASATH K": "2303737720521022",
  "GOBINATH C": "2303737720521023",
  "GOKUL KANNAN M": "2303737720521024",
  "GOKULNATH V": "2303737720521025",
  "GOWTHAM P": "2303737720521026",
  "HARI ATHITHYA M K": "2303737720521027",
  "HARIPRASATH R": "2303737720521028",
  "IYAPPAN N": "2303737720521029",
  "JAYASURYA G": "2303737720521030",
  "JEEVANANDAN P": "2303737720521031",
  "KARMUGILAN G R": "2303737720521032",
  "KARTHICK S": "2303737720521033",
  "KARTHIKEYAN R": "2303737720521034",
  "KARUPPANNAN S": "2303737720521035",
  "KISHORKUMAR K": "2303737720521036",
  "KOWSIK M": "2303737720521037",
  "MADHAN RAJ M": "2303737720521038",
  "MAHESHWARAN M": "2303737720521039",
  "MANIKANDAN R K": "2303737720521040",
  "MATHAN KUMAR P": "2303737720521041",
  "MOHAMMED NAJEEP A": "2303737720521042",
  "MOHAN K": "2303737720521043",
  "MUGESH P": "2303737720521044",
  "NAVEEN C": "2303737720521045",
  "NAVEEN S": "2303737720521046",
  "NAVEEN S S": "2303737720521047",
  "NIRANJAN S": "2303737720521048",
  "PRADEEP P": "2303737720521049",
  "PRAVEEN A": "2303737720521050",
  "PRAVEEN KUMAR S": "2303737720521051",
  "PRAVINKUMAR M": "2303737720521052",
  "PREMKUMAR K": "2303737720521053",
  "PRIYADHARSHAN S": "2303737720521054",
  "RAHINTHKUMAR K": "2303737720521055",
  "RANJITH K": "2303737720521056",
  "RIYAS K": "2303737720521057",
  "SABARI GIRI M": "2303737720521058",
  "SAMUEL JEFFINSTON J": "2303737720521059",
  "SANGAMESWARAN E": "2303737720521060",
  "SANJAY M": "2303737720521061",
  "SANJAY S": "2303737720521062",
  "SANTHOSH S": "2303737720521063",
  "SANTHOSHKUMAR J M": "2303737720521064",
  "SARAN SENTHUR SUTHANTHRAN": "2303737720521065",
  "SARATHY M": "2303737720521066",
  "SASIKUMAR P": "2303737720521067",
  "SATHYA NARAYANAN B": "2303737720521068",
  "SHARON T KURIYAKOSE": "2303737720521069",
  "SHIVA HARSITHRAJ V": "2303737720521070",
  "SRINIVASAN M": "2303737720521071",
  "SUJITH S": "2303737720521072",
  "SUNILKARTHICK T": "2303737720521073",
  "THARANI M S": "2303737720521074",
  "THARANISH K S": "2303737720521075",
  "VASANTH T": "2303737720521076",
  "VISHAL S R": "2303737720521077",
  "VISHNUKUMAR S": "2303737720521078",
  "ABINAYA S": "2303737720522079",
  "ABIRAMI K": "2303737720522080",
  "ANOKHADEEKSHITHA G": "2303737720522081",
  "ARTHI D R": "2303737720522082",
  "ASWATHY S": "2303737720522083",
  "BOOMIKA P": "2303737720522084",
  "DHARSHINI K K": "2303737720522085",
  "DHIVYASRI V": "2303737720522086",
  "DURGA S": "2303737720522087",
  "GOWSHIKA R S": "2303737720522088",
  "IYLIN ROSIYA K": "2303737720522089",
  "JAYADURGA S": "2303737720522090",
  "JAYANTHI T": "2303737720522091",
  "JOSHIKA R S": "2303737720522092",
  "KANISHKA T": "2303737720522093",
  "KARI VIKASHINI G": "2303737720522094",
  "KEERTHANA S": "2303737720522095",
  "KIRUBA P": "2303737720522096",
  "LATHIKA J": "2303737720522097",
  "LOKESHWARI C": "2303737720522098",
  "MALATHI P D": "2303737720522099",
  "MANEESHA S": "2303737720522100",
  "MANISHA D": "2303737720522101",
  "MEERA SRI K": "2303737720522102",
  "MOWNIKA K": "2303737720522103",
  "NIKITHA S": "2303737720522104",
  "NIVASHREE A U": "2303737720522105",
  "NIVETHA P": "2303737720522106",
  "PERIYANAYAKAM P": "2303737720522107",
  "POONGULALI G": "2303737720522108",
  "PROMOTHINI T": "2303737720522109",
  "RAKSHA N": "2303737720522110",
  "RESHMA M": "2303737720522111",
  "RITHIKA R": "2303737720522112",
  "RITHIKKA G": "2303737720522113",
  "SANDHIYA R": "2303737720522114",
  "SANGAVI B": "2303737720522115",
  "SANJANA L": "2303737720522116",
  "SRIDARSHINI A": "2303737720522118",
  "VARSHINI S": "2303737720522119",
  "VIBISHAA G": "2303737720522120",
  "VIJAYALAKSHMI R": "2303737720522121",
  "YAMUNARANI R G": "2303737720522122"
};

const manualAlias = {
  "antonyvijay": "ANTONY VIJAY P",
  "saransenthurs": "SARAN SENTHUR SUTHANTHRAN",
  "shakthipriyaa": "MEERA SRI K",
  "sharontkuriakose": "SHARON T KURIYAKOSE"
};

function normalizeName(name) {
  return name.toLowerCase().replace(/[^a-z]/g, '').trim();
}

async function run() {
  try {
    await mongoose.connect('mongodb://localhost:27017/ksrct_management');
    console.log('Connected to MongoDB.');

    const ivStudents = await Student.find({ year: 'IV Year' });
    console.log(`Found ${ivStudents.length} IV Year students in database.`);

    let updatedCount = 0;
    
    // First, resolve the aliases and names in DB to ensure proper mapping
    for (const student of ivStudents) {
      const dbNorm = normalizeName(student.name);
      
      // 1. Resolve Manual spelling alias first
      let searchName = student.name;
      if (manualAlias[dbNorm]) {
        searchName = manualAlias[dbNorm];
        console.log(`Alias mapping: "${student.name}" corrected to "${searchName}"`);
      }

      // 2. Find target official registration number from pdfMapping
      let matchedReg = null;
      let matchedOfficialName = null;
      for (const officialName of Object.keys(pdfMapping)) {
        if (normalizeName(officialName) === normalizeName(searchName)) {
          matchedReg = pdfMapping[officialName];
          matchedOfficialName = officialName;
          break;
        }
      }

      if (matchedReg) {
        const oldId = student.id;
        student.id = matchedReg;
        student.name = matchedOfficialName; // Update to official capitalization/spelling
        
        // Also map Section A and Section B as per official ranges:
        // 1 to 99 are Section A
        // 100 to 121 are Section B
        const lastFour = parseInt(matchedReg.slice(-4));
        if (lastFour <= 2099 || lastFour === 2118) {
          student.section = 'A';
        } else {
          student.section = 'B';
        }

        await student.save();
        console.log(`✓ Updated: "${matchedOfficialName}" | ID: ${oldId} -> ${matchedReg} | Section: ${student.section}`);
        updatedCount++;
      } else {
        console.warn(`✗ Unmatched student name in DB: "${student.name}"`);
      }
    }

    // 3. Handle missing student (SANJAY M)
    const sanjayExists = await Student.findOne({ id: "2303737720521061" });
    if (!sanjayExists) {
      console.log('Inserting missing student: SANJAY M...');
      const newStudent = new Student({
        id: "2303737720521061",
        name: "SANJAY M",
        gender: "Male",
        dept: "Information Technology",
        year: "IV Year",
        section: "B",
        GPA: "8.2",
        attendance: 84.5,
        arrears: 0,
        email: "sanjaym.2005@gmail.com",
        phone: "9876543210"
      });
      await newStudent.save();
      console.log('✓ Inserted SANJAY M successfully!');
      updatedCount++;
    }

    console.log(`\nMigration completed! Successfully updated ${updatedCount} students.`);
    process.exit(0);
  } catch (e) {
    console.error('Migration failed:', e);
    process.exit(1);
  }
}

run();
