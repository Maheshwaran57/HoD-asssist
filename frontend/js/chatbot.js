/* ==========================================================================
   HOD ASSIST - FLOATING AI CHATBOT CONTROLLER (chatbot.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Inject the floating chatbot widget HTML into the page dynamically
  injectChatbotWidget();

  // Initialize Chatbot Event Listeners
  initChatbotActions();
});

/**
 * Appends the floating chatbot HTML elements directly to the body.
 * Keeps our HTML files DRY and modular.
 */
function injectChatbotWidget() {
  const widgetHtml = `
    <!-- Floating Trigger Action Button -->
    <button class="chatbot-trigger-btn" id="chatbotTriggerBtn" title="Ask HOD Assist AI">
      <i class="fa-solid fa-robot"></i>
    </button>

    <!-- Floating Chat Box Container -->
    <div class="chatbot-container-box" id="chatbotContainerBox">
      <div class="chatbot-window-wrapper">
        <!-- Header -->
        <div class="chatbot-header-bar">
          <div class="chatbot-bot-profile">
            <div class="chatbot-bot-avatar">
              <i class="fa-solid fa-robot"></i>
              <div class="online-badge"></div>
            </div>
            <div class="chatbot-bot-info">
              <h4>HOD Assist AI</h4>
              <span>Academic Virtual Assistant</span>
            </div>
          </div>
          <button class="chatbot-close-btn" id="chatbotCloseBtn" title="Minimize Chat">&times;</button>
        </div>

        <!-- Messages Area -->
        <div class="chatbot-messages-area" id="chatbotMessagesArea">
          <!-- Rendered dynamically -->
        </div>

        <!-- Scrollable Suggestion Prompt Chips -->
        <div class="chatbot-chips-row" id="chatbotChipsRow" style="display: none;">
        </div>

        <!-- Input Footer -->
        <div class="chatbot-input-footer">
          <div class="chat-input-field-wrapper">
            <input type="text" id="chatbotInputField" placeholder="Ask HOD Assist AI (e.g. attendance below 75%)...">
          </div>
          <button class="chat-send-btn" id="chatbotSendBtn">
            <i class="fa-regular fa-paper-plane"></i>
          </button>
        </div>
      </div>
    </div>
  `;

  const div = document.createElement('div');
  div.innerHTML = widgetHtml;
  document.body.appendChild(div);
}

/**
 * Setup chatbot click events and initial messages.
 */
function initChatbotActions() {
  const triggerBtn = document.getElementById('chatbotTriggerBtn');
  const chatBox = document.getElementById('chatbotContainerBox');
  const closeBtn = document.getElementById('chatbotCloseBtn');
  const inputField = document.getElementById('chatbotInputField');
  const sendBtn = document.getElementById('chatbotSendBtn');
  const messagesArea = document.getElementById('chatbotMessagesArea');
  const chips = document.querySelectorAll('.chat-chip');

  if (!triggerBtn || !chatBox) return;

  // Toggle open / minimize chatbox
  triggerBtn.addEventListener('click', () => {
    chatBox.classList.toggle('active');
    triggerBtn.classList.toggle('active');
    if (chatBox.classList.contains('active')) {
      inputField.focus();
      // Render welcome msg on first load
      if (messagesArea.children.length === 0) {
        renderWelcomeMessage();
      }
    }
  });

  closeBtn.addEventListener('click', () => {
    chatBox.classList.remove('active');
    triggerBtn.classList.remove('active');
  });

  // Handle Send Button click
  sendBtn.addEventListener('click', handleUserSendMessage);

  // Handle Enter keypress
  inputField.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      handleUserSendMessage();
    }
  });

  // Handle Suggestion Chips click
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      inputField.value = chip.dataset.query;
      handleUserSendMessage();
    });
  });
}

/**
 * Render welcome message bubble on load.
 */
function renderWelcomeMessage() {
  const welcomeText = `Hello! I am your HOD Assist AI helper. I can help you search student credentials, extract attendance metrics, check pending leave requests, or audit class marks scorecards. Type your query below to get started!`;
  appendMessageBubble('bot', welcomeText);
}

/**
 * Handle sending user message, triggering typing bounce, and parsing queries.
 */
function handleUserSendMessage() {
  const inputField = document.getElementById('chatbotInputField');
  const queryText = inputField.value.trim();
  if (!queryText) return;

  // Render User bubble
  appendMessageBubble('user', queryText);
  inputField.value = '';

  // Render typing indicator animation bubble
  const typingBubble = appendTypingIndicator();

  // Process matching replies with simulated API lag
  setTimeout(async () => {
    // Clear typing bubble
    typingBubble.remove();
    
    // Parse simulated NLP response query
    await processChatbotNLP(queryText);
  }, 1000);
}

/**
 * Appends a bubble to the messages log container.
 */
function appendMessageBubble(sender, contentHtml) {
  const messagesArea = document.getElementById('chatbotMessagesArea');
  if (!messagesArea) return;

  const row = document.createElement('div');
  row.className = `chat-row chat-row-${sender}`;

  const today = new Date();
  const timeStr = today.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  if (sender === 'bot') {
    row.innerHTML = `
      <div class="chatbot-bot-avatar" style="width:28px; height:28px; font-size:0.9rem; margin-top:2px;">
        <i class="fa-solid fa-robot"></i>
      </div>
      <div class="chat-bubble chat-bubble-bot">
        <div>${contentHtml}</div>
        <span class="chat-timestamp">${timeStr}</span>
      </div>
    `;
  } else {
    row.innerHTML = `
      <div class="chat-bubble chat-bubble-user">
        <div>${contentHtml}</div>
        <span class="chat-timestamp">${timeStr}</span>
      </div>
    `;
  }

  messagesArea.appendChild(row);
  messagesArea.scrollTop = messagesArea.scrollHeight;
}

/**
 * Appends the bouncing dot typing indicator.
 */
function appendTypingIndicator() {
  const messagesArea = document.getElementById('chatbotMessagesArea');
  const row = document.createElement('div');
  row.className = 'chat-row chat-row-bot';
  row.innerHTML = `
    <div class="chatbot-bot-avatar" style="width:28px; height:28px; font-size:0.9rem; margin-top:2px;">
      <i class="fa-solid fa-robot"></i>
    </div>
    <div class="typing-bubble-container">
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    </div>
  `;
  messagesArea.appendChild(row);
  messagesArea.scrollTop = messagesArea.scrollHeight;
  return row;
}

/* ==========================================================================
   AI CHATBOT NLP / SIMULATED SPRING BOOT BACKEND API LAYER
   ========================================================================== */

/**
 * Simulates calling a Spring Boot REST API.
 * In a real deployment, this would use fetch('/api/v1/chatbot?' + queryParameters)
 */
async function callSpringBootAPI(endpoint, params = {}) {
  console.log(`[AI Backend API Call] HTTP GET -> http://localhost:5000/api/v1/${endpoint}`, params);
  try {
    const response = await fetch(`http://localhost:5000/api/v1/${endpoint}?` + new URLSearchParams(params));
    if (!response.ok) throw new Error("API status error");
    return await response.json();
  } catch (e) {
    console.error(`Error connecting to backend for ${endpoint}:`, e);
    // Fallback to local storage
    if (endpoint === 'students') {
      return JSON.parse(localStorage.getItem('db_students')) || [];
    }
    if (endpoint === 'faculty') {
      return JSON.parse(localStorage.getItem('db_faculty')) || [];
    }
    if (endpoint === 'leaves') {
      return JSON.parse(localStorage.getItem('db_leaves')) || [];
    }
    if (endpoint === 'announcements') {
      return JSON.parse(localStorage.getItem('db_announcements')) || [];
    }
    return [];
  }
}

// Conversational context memory
let chatContext = {
  year: null,
  section: null
};

/**
 * Advanced NLP Parser for HOD requests.
 */
async function processChatbotNLP(query) {
  const originalQuery = query.trim();
  let norm = query.toLowerCase().trim();

  // Load database collections from REST APIs
  const students = await callSpringBootAPI('students');
  const faculty = await callSpringBootAPI('faculty');
  const leaves = await callSpringBootAPI('leaves');
  const announcements = await callSpringBootAPI('announcements');

  // ==========================================
  // NLP NORMALIZATION & SYNONYMS
  // ==========================================
  // Number words to digits
  const numberWords = {
    'zero': '0', 'one': '1', 'two': '2', 'three': '3', 'four': '4', 
    'five': '5', 'six': '6', 'seven': '7', 'eight': '8', 'nine': '9', 'ten': '10'
  };
  Object.keys(numberWords).forEach(word => {
    const regex = new RegExp(`\\b${word}\\b`, 'g');
    norm = norm.replace(regex, numberWords[word]);
  });

  // Normalize comparisons and terminology
  norm = norm.replace(/\bless than\b/g, 'below');
  norm = norm.replace(/\bunder\b/g, 'below');
  norm = norm.replace(/\bgreater than\b/g, 'above');
  norm = norm.replace(/\bmore than\b/g, 'above');
  norm = norm.replace(/\bbacklogs\b/g, 'arrears');
  norm = norm.replace(/\bcurrent arrears\b/g, 'arrears');
  norm = norm.replace(/\bstaff\b/g, 'faculty');
  norm = norm.replace(/\bteacher\b/g, 'faculty');
  // Keep professor intact to support Assistant/Associate Professor filters
  norm = norm.replace(/\bteach\b/g, 'handles');
  norm = norm.replace(/\bteaching\b/g, 'handles');

  // ==========================================
  // ENTITY EXTRACTION: YEAR & SECTION
  // ==========================================
  let yearFound = null;
  if (norm.includes('i year') || norm.includes('first year') || norm.includes('1st year') || norm.includes(' 1 year')) yearFound = 'I Year';
  else if (norm.includes('ii year') || norm.includes('second year') || norm.includes('2nd year') || norm.includes(' 2 year')) yearFound = 'II Year';
  else if (norm.includes('iii year') || norm.includes('third year') || norm.includes('3rd year') || norm.includes(' 3 year')) yearFound = 'III Year';
  else if (norm.includes('iv year') || norm.includes('fourth year') || norm.includes('4th year') || norm.includes(' 4 year')) yearFound = 'IV Year';

  let sectionFound = null;
  if (norm.includes('a section') || norm.includes('section a') || norm.includes('sec a')) sectionFound = 'A';
  else if (norm.includes('b section') || norm.includes('section b') || norm.includes('sec b')) sectionFound = 'B';

  // Update memory context if explicitly specified in query
  if (yearFound) {
    chatContext.year = yearFound;
  }
  if (sectionFound) {
    chatContext.section = sectionFound;
  }

  // Clear context command
  if (norm.includes('all years') || norm.includes('all students') || norm.includes('clear context') || norm.includes('reset')) {
    chatContext.year = null;
    chatContext.section = null;
  }

  // Active contextual filters
  const activeYear = chatContext.year;
  const activeSection = chatContext.section;

  // ==========================================
  // INTENT 1: FACULTY QUERIES
  // ==========================================
  const isFacultyQuery = norm.includes('faculty') || norm.includes('professor') || norm.includes('handles') || norm.includes('handling') || norm.includes('specializ') || norm.includes('specialty') || norm.includes('lecturer') || norm.includes('teacher') || norm.includes('subject') || norm.includes('email') || norm.includes('mail') || norm.includes('details') || norm.includes('who is');
  if (isFacultyQuery) {
    // 1. Direct Search by ID or Name
    let targetFac = null;
    for (const f of faculty) {
      const fName = (f.facultyName || f.name || '').toLowerCase();
      const fId = (f.facultyId || f.id || '').toLowerCase();
      
      // Match ID or Name exactly or containing
      if (norm.includes(fId) || norm.includes(fName.replace(/^(dr\.|mr\.|ms\.)/g, '').trim())) {
        targetFac = f;
        break;
      }
      
      // Match Name parts (e.g. Poonkuzhali, Nithya, Sadasivam)
      const nameParts = fName.replace(/^(dr\.|mr\.|ms\.)/g, '').split(/[^a-z]/).filter(p => p.length >= 4);
      for (const part of nameParts) {
        if (norm.includes(part)) {
          targetFac = f;
          break;
        }
      }
      if (targetFac) break;
    }

    if (targetFac) {
      if (norm.includes('email') || norm.includes('mail')) {
        appendMessageBubble('bot', `The email address of <strong>${targetFac.facultyName || targetFac.name}</strong> is <em>${targetFac.email}</em>.`);
      } else {
        const photo = targetFac.profileImage || './assets/logo/hod.png';
        const cHandling = targetFac.courseHandling || targetFac.subject || 'None';
        const yHandling = targetFac.yearHandling || targetFac.year || 'None';
        const cardHtml = `
          <div class="chat-profile-card" style="background: rgba(255, 255, 255, 0.05); border-radius: 12px; padding: 16px; border: 1.5px solid var(--border-color); margin-top: 8px;">
            <div style="display: flex; gap: 16px; align-items: center; margin-bottom: 12px;">
              <img src="${photo}" style="width: 70px; height: 70px; border-radius: 50%; object-fit: cover; border: 2px solid var(--primary-color);">
              <div>
                <h4 style="margin: 0; color: #FFFFFF;">${targetFac.facultyName || targetFac.name}</h4>
                <span style="font-size: 0.85rem; color: var(--primary-color); font-weight: 600; text-transform: uppercase;">${targetFac.designation || 'Assistant Professor'}</span>
              </div>
            </div>
            <div style="font-size: 0.88rem; display: flex; flex-direction: column; gap: 6px; color: var(--text-primary);">
              <div><strong>Specialization:</strong> ${targetFac.specialization || '—'}</div>
              <div><strong>AICTE Faculty ID:</strong> ${targetFac.AICTEFacultyId || 'N/A'}</div>
              <div><strong>College ID:</strong> ${targetFac.facultyId || targetFac.id}</div>
              <div><strong>Email:</strong> <em>${targetFac.email}</em></div>
              <div><strong>Course Handling:</strong> ${cHandling}</div>
              <div><strong>Year Handling:</strong> ${yHandling}</div>
            </div>
            <div style="margin-top: 12px; display: flex; gap: 12px; font-size: 0.8rem;">
              <a href="${targetFac.linkedinProfile || '#'}" target="_blank" style="color: #0077b5; text-decoration: none;"><i class="fab fa-linkedin"></i> LinkedIn</a>
              <a href="${targetFac.irinsProfile || '#'}" target="_blank" style="color: var(--primary-color); text-decoration: none;"><i class="fa-solid fa-graduation-cap"></i> IRINS Profile</a>
              <a href="${targetFac.profileUrl || '#'}" target="_blank" style="color: #22c55e; text-decoration: none;"><i class="fa-solid fa-file-pdf"></i> Profile URL</a>
            </div>
          </div>
        `;
        appendMessageBubble('bot', cardHtml);
      }
      return;
    }

    // 2. Who handles / specializes in a specific topic
    // Compile a list of common faculty specializations/courses dynamically
    const topics = [
      'machine learning', 'cloud computing', 'quantum computing', 'network security', 
      'data mining', 'mobile adhoc networks', 'wireless sensor networks', 
      'wireless adhoc networks', 'cloud security', 'web mining', 'edge computing', 'python'
    ];
    let matchedTopic = null;
    topics.forEach(t => {
      if (norm.includes(t)) matchedTopic = t;
    });

    if (matchedTopic) {
      const matches = faculty.filter(f => {
        const spec = (f.specialization || '').toLowerCase();
        const course = (f.courseHandling || f.subject || '').toLowerCase();
        return spec.includes(matchedTopic) || course.includes(matchedTopic);
      });

      if (matches.length > 0) {
        let matchHtml = `<p>Faculty members specializing in or handling <strong>${matchedTopic.toUpperCase()}</strong>:</p><ul>`;
        matches.forEach(m => {
          matchHtml += `<li><strong>${m.facultyName || m.name}</strong> (${m.designation}) - Specialization: <em>${m.specialization || '—'}</em></li>`;
        });
        matchHtml += `</ul>`;
        appendMessageBubble('bot', matchHtml);
      } else {
        appendMessageBubble('bot', `No faculty members found specializing in or handling "${matchedTopic.toUpperCase()}".`);
      }
      return;
    }

    // 3. Filter by Designation (Professor / Assistant / Associate)
    let designationFilter = null;
    if (norm.includes('assistant professor') || norm.includes('assistant')) designationFilter = 'Assistant Professor';
    else if (norm.includes('associate professor') || norm.includes('associate')) designationFilter = 'Associate Professor';
    else if (norm.includes('professor')) designationFilter = 'Professor';

    if (designationFilter) {
      // Note: for Professor, exclude "Assistant Professor" and "Associate Professor"
      const matches = faculty.filter(f => {
        const des = (f.designation || '').toLowerCase();
        if (designationFilter === 'Professor') {
          return des === 'professor' || des === 'professor & head';
        }
        return des === designationFilter.toLowerCase();
      });

      if (matches.length > 0) {
        let matchHtml = `<p>List of <strong>${designationFilter}s</strong> (${matches.length}):</p><ul>`;
        matches.forEach(m => {
          matchHtml += `<li><strong>${m.facultyName || m.name}</strong> - Specialization: <em>${m.specialization || '—'}</em></li>`;
        });
        matchHtml += `</ul>`;
        appendMessageBubble('bot', matchHtml);
      } else {
        appendMessageBubble('bot', `No faculty members with designation "${designationFilter}" found.`);
      }
      return;
    }

    // 4. Faculty handling a specific year
    if (yearFound || activeYear) {
      const targetYear = yearFound || activeYear;
      const matches = faculty.filter(f => {
        const y = (f.yearHandling || f.year || '').toLowerCase();
        return y.includes(targetYear.toLowerCase());
      });

      if (matches.length > 0) {
        let list = matches.map(m => `<strong>${m.facultyName || m.name}</strong> (${m.courseHandling || m.subject || '—'})`).join(', ');
        appendMessageBubble('bot', `Faculty members handling <strong>${targetYear}</strong>: ${list}.`);
      } else {
        appendMessageBubble('bot', `No faculty members mapped to handle ${targetYear} in the database.`);
      }
      return;
    }

    // 5. Default: Show all faculty members in a clean table view
    let facHtml = `<p><strong>Faculty Directory Listing (${faculty.length}):</strong></p>
      <div class="chat-table-wrapper" style="margin-top: 8px; max-height: 250px; overflow-y: auto;">
        <table class="chat-custom-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Designation</th>
              <th>Specialization</th>
            </tr>
          </thead>
          <tbody>`;
    faculty.forEach(f => {
      facHtml += `
        <tr>
          <td>${f.facultyId || f.id}</td>
          <td><strong>${f.facultyName || f.name}</strong></td>
          <td>${f.designation || 'Assistant Professor'}</td>
          <td>${f.specialization || '—'}</td>
        </tr>`;
    });
    facHtml += `</tbody></table></div>`;
    appendMessageBubble('bot', facHtml);
    return;
  }

  // ==========================================
  // INTENT 2: DIRECT STUDENT SEARCH (Reg No / Name)
  // ==========================================
  const words = norm.split(/[\s,?.!]+/);
  // Match reg numbers like 23IT001, 23IT034, 2023ITA15, IT2023001, or 16-digit official IDs
  const regNoWord = words.find(w => w.match(/\d+it[a-z]?\d+/) || w.match(/^it\d+$/) || w.match(/^2023it[a-z]?\d+$/) || w.match(/^\d{16}$/));
  
  let targetStudent = null;
  if (regNoWord) {
    if (regNoWord.match(/^\d{16}$/)) {
      targetStudent = students.find(s => s.id === regNoWord);
    } else {
      const numMatch = regNoWord.match(/\d+$/);
      const numStr = numMatch ? numMatch[0] : '';
      const cleanNum = parseInt(numStr) || 0;
      const paddedNum = cleanNum < 10 ? '0' + cleanNum : cleanNum.toString();
      
      targetStudent = students.find(s => {
        const dbIdNorm = s.id.toLowerCase();
        return dbIdNorm === regNoWord || dbIdNorm.endsWith(paddedNum);
      });
    }
  }

  // Fallback to name match
  if (!targetStudent) {
    const sortedStudents = [...students].sort((a, b) => b.name.length - a.name.length);
    const matchedByName = sortedStudents.find(s => norm.includes(s.name.toLowerCase()));
    if (matchedByName) {
      targetStudent = matchedByName;
    } else {
      const searchKeywords = words.filter(w => w.length > 3 && !['show', 'find', 'biodata', 'profile', 'student', 'topper', 'details'].includes(w));
      if (searchKeywords.length > 0) {
        targetStudent = students.find(s => {
          return searchKeywords.some(kw => s.name.toLowerCase().includes(kw));
        });
      }
    }
  }

  if (targetStudent && (norm.includes('biodata') || norm.includes('profile') || norm.includes('show') || norm.includes('find') || norm.includes('who is'))) {
    renderStudentCard(targetStudent);
    return;
  }

  // ==========================================
  // INTENT 3: PLACEMENT ELIGIBILITY QUERIES
  // ==========================================
  const isPlacementQuery = norm.includes('eligible') || norm.includes('placement');
  if (isPlacementQuery) {
    let minCgpa = 6.5;
    if (norm.includes('7.5')) minCgpa = 7.5;
    
    let list = students.filter(s => parseFloat(s.GPA) >= minCgpa && parseInt(s.arrears) === 0 && parseFloat(s.attendance) >= 75.0);
    
    if (activeYear) list = list.filter(s => s.year === activeYear);
    if (activeSection) list = list.filter(s => s.section === activeSection);

    renderStudentListChat(`Placement Eligible Students (CGPA ≥ ${minCgpa}, 0 Arrears, Attn ≥ 75%)`, list);
    return;
  }

  // ==========================================
  // INTENT 4: COMPARISON / RANKINGS
  // ==========================================
  if (norm.includes('highest cgpa') || norm.includes('topper')) {
    let yearList = students;
    if (activeYear) yearList = students.filter(s => s.year === activeYear);
    if (activeSection) yearList = yearList.filter(s => s.section === activeSection);
    
    const sorted = [...yearList].sort((a, b) => parseFloat(b.GPA) - parseFloat(a.GPA));
    const topper = sorted[0];
    if (topper) {
      appendMessageBubble('bot', `
        <p>🏆 <strong>Topper Standings:</strong></p>
        <div class="glass-panel" style="border-left:4px solid var(--secondary-color); padding:16px; border-radius:12px; margin-top:8px; font-size:0.82rem; line-height:1.6; background: rgba(19, 44, 84, 0.4); box-shadow: var(--shadow-soft);">
          <strong>Name:</strong> ${topper.name}<br>
          <strong>Register No:</strong> ${topper.id}<br>
          <strong>Year:</strong> ${topper.year} (Sec ${topper.section})<br>
          <strong>CGPA:</strong> <strong style="color:var(--secondary-color); font-size:1.1rem;">${topper.GPA}</strong><br>
          <strong>Attendance:</strong> ${topper.attendance}%<br>
          <strong>Arrears:</strong> ${topper.arrears}
        </div>
      `);
    } else {
      appendMessageBubble('bot', 'No student records found.');
    }
    return;
  }

  if (norm.includes('lowest attendance')) {
    let yearList = students;
    if (activeYear) yearList = students.filter(s => s.year === activeYear);
    if (activeSection) yearList = yearList.filter(s => s.section === activeSection);

    const sorted = [...yearList].sort((a, b) => parseFloat(a.attendance) - parseFloat(b.attendance));
    const t = sorted[0];
    if (t) {
      appendMessageBubble('bot', `
        <p>⚠️ <strong>Lowest Attendance Profile:</strong></p>
        <div class="glass-panel" style="border-left:4px solid #ef4444; padding:16px; border-radius:12px; margin-top:8px; font-size:0.82rem; line-height:1.6; background: rgba(19, 44, 84, 0.4); box-shadow: var(--shadow-soft);">
          <strong>Name:</strong> ${t.name}<br>
          <strong>Register No:</strong> ${t.id}<br>
          <strong>Year:</strong> ${t.year} (Sec ${t.section})<br>
          <strong>Attendance:</strong> <strong style="color:#ef4444; font-size:1.1rem;">${t.attendance}%</strong><br>
          <strong>CGPA:</strong> ${t.GPA}
        </div>
      `);
    } else {
      appendMessageBubble('bot', 'No student records found.');
    }
    return;
  }

  if (norm.includes('top 10')) {
    let yearList = students;
    if (activeYear) yearList = students.filter(s => s.year === activeYear);
    if (activeSection) yearList = yearList.filter(s => s.section === activeSection);

    const sorted = [...yearList].sort((a, b) => parseFloat(b.GPA) - parseFloat(a.GPA)).slice(0, 10);
    renderStudentListChat("Top 10 Performance Standings", sorted);
    return;
  }

  // ==========================================
  // INTENT 5: STATISTICAL QUERIES (COUNTS)
  // ==========================================
  const isCountQuery = norm.includes('how many') || norm.includes('count of') || norm.includes('number of');
  if (isCountQuery) {
    let list = students;
    if (activeYear) list = list.filter(s => s.year === activeYear);
    if (activeSection) list = list.filter(s => s.section === activeSection);

    if (norm.includes('attendance below 80') || norm.includes('below 80')) {
      const count = list.filter(s => parseFloat(s.attendance) < 80.0).length;
      appendMessageBubble('bot', `There are <strong>${count}</strong> students with attendance below 80%.`);
      return;
    }
    if (norm.includes('arrears') || norm.includes('backlogs')) {
      const count = list.filter(s => parseInt(s.arrears) > 0).length;
      appendMessageBubble('bot', `There are <strong>${count}</strong> students with current arrears.`);
      return;
    }
    if (norm.includes('section a') || norm.includes('a section')) {
      const count = students.filter(s => s.section === 'A').length;
      appendMessageBubble('bot', `There are <strong>${count}</strong> students in Section A.`);
      return;
    }
    if (norm.includes('faculty') || norm.includes('staff')) {
      appendMessageBubble('bot', `There are <strong>${faculty.length}</strong> active faculty members.`);
      return;
    }
  }

  // ==========================================
  // INTENT 6: DYNAMIC MULTI-CONDITION FILTERS
  // ==========================================
  let filteredStudents = students;
  
  if (activeYear) filteredStudents = filteredStudents.filter(s => s.year === activeYear);
  if (activeSection) filteredStudents = filteredStudents.filter(s => s.section === activeSection);

  // 1) Parse CGPA boundaries
  const cgpaBelowRegex = /(?:cgpa|gpa|grade)?\s*(?:below|less than|under|<)\s*(\d+(?:\.\d+)?)/;
  const cgpaAboveRegex = /(?:cgpa|gpa|grade)?\s*(?:above|greater than|more than|>)\s*(\d+(?:\.\d+)?)/;
  const cgpaBetweenRegex = /(?:cgpa|gpa|grade)?\s*(?:between)\s*(\d+(?:\.\d+)?)\s*(?:and|-)\s*(\d+(?:\.\d+)?)/;

  const cgpaBelowMatch = norm.match(cgpaBelowRegex);
  const cgpaAboveMatch = norm.match(cgpaAboveRegex);
  const cgpaBetweenMatch = norm.match(cgpaBetweenRegex);

  if (cgpaBetweenMatch) {
    const min = parseFloat(cgpaBetweenMatch[1]);
    const max = parseFloat(cgpaBetweenMatch[2]);
    filteredStudents = filteredStudents.filter(s => {
      const val = parseFloat(s.GPA) || 0;
      return val >= min && val <= max;
    });
  } else {
    if (cgpaBelowMatch) {
      const limit = parseFloat(cgpaBelowMatch[1]);
      if (limit <= 10.0) filteredStudents = filteredStudents.filter(s => (parseFloat(s.GPA) || 0) < limit);
    }
    if (cgpaAboveMatch) {
      const limit = parseFloat(cgpaAboveMatch[1]);
      if (limit <= 10.0) filteredStudents = filteredStudents.filter(s => (parseFloat(s.GPA) || 0) > limit);
    }
  }

  // 2) Parse Attendance boundaries
  const attnBelowRegex = /(?:attendance|attn|presence)?\s*(?:below|less than|under|<)\s*(\d+(?:\.\d+)?)\s*%/;
  const attnBelowRegexNoPct = /(?:attendance|attn|presence)\s*(?:below|less than|under|<)\s*(\d+(?:\.\d+)?)/;
  const attnAboveRegex = /(?:attendance|attn|presence)?\s*(?:above|greater than|more than|>)\s*(\d+(?:\.\d+)?)\s*%/;
  const attnAboveRegexNoPct = /(?:attendance|attn|presence)\s*(?:above|greater than|more than|>)\s*(\d+(?:\.\d+)?)/;
  const attnBetweenRegex = /(?:attendance|attn|presence)?\s*(?:between)\s*(\d+(?:\.\d+)?)\s*%\s*(?:and|-)\s*(\d+(?:\.\d+)?)\s*%/;
  const attnBetweenRegexNoPct = /(?:attendance|attn|presence)\s*(?:between)\s*(\d+(?:\.\d+)?)\s*(?:and|-)\s*(\d+(?:\.\d+)?)/;

  const attnBelowMatch = norm.match(attnBelowRegex) || norm.match(attnBelowRegexNoPct);
  const attnAboveMatch = norm.match(attnAboveRegex) || norm.match(attnAboveRegexNoPct);
  const attnBetweenMatch = norm.match(attnBetweenRegex) || norm.match(attnBetweenRegexNoPct);

  if (attnBetweenMatch) {
    const min = parseFloat(attnBetweenMatch[1]);
    const max = parseFloat(attnBetweenMatch[2]);
    filteredStudents = filteredStudents.filter(s => {
      const val = parseFloat(s.attendance) || 0;
      return val >= min && val <= max;
    });
  } else {
    if (attnBelowMatch) {
      const limit = parseFloat(attnBelowMatch[1]);
      filteredStudents = filteredStudents.filter(s => (parseFloat(s.attendance) || 0) < limit);
    }
    if (attnAboveMatch) {
      const limit = parseFloat(attnAboveMatch[1]);
      filteredStudents = filteredStudents.filter(s => (parseFloat(s.attendance) || 0) > limit);
    }
  }

  // 3) Parse Arrears boundaries
  if (norm.includes('without arrears') || norm.includes('no arrears') || norm.includes('no backlog') || norm.includes('0 arrears') || norm.includes('zero arrears')) {
    filteredStudents = filteredStudents.filter(s => parseInt(s.arrears) === 0);
  } else if (norm.includes('more than 2 arrears') || norm.includes('arrears > 2')) {
    filteredStudents = filteredStudents.filter(s => parseInt(s.arrears) > 2);
  } else if (norm.includes('arrears') || norm.includes('backlogs') || norm.includes('with arrears')) {
    filteredStudents = filteredStudents.filter(s => parseInt(s.arrears) > 0);
  }

  // Evaluate query triggers
  const hasFilterParams = yearFound || sectionFound || cgpaBelowMatch || cgpaAboveMatch || cgpaBetweenMatch || attnBelowMatch || attnAboveMatch || attnBetweenMatch || norm.includes('arrear') || norm.includes('backlog');

  if (hasFilterParams) {
    let title = "Student Query Search Results";
    if (activeYear) title += ` for ${activeYear}`;
    if (activeSection) title += ` (Sec ${activeSection})`;
    
    renderStudentListChat(title, filteredStudents);
    return;
  }

  // Single name match search fallback
  if (targetStudent) {
    renderStudentCard(targetStudent);
    return;
  }

  // Fallback
  appendMessageBubble('bot', `No matching records found.`);
}

/**
 * Renders complete student profile card.
 */
function renderStudentCard(s) {
  let extraBioHtml = '';
  
  if (s.dob || s.dayscholarHosteller || s.fatherName) {
    extraBioHtml = `
      <div style="margin-top: 10px; padding-top: 10px; border-top: 1px solid rgba(255,255,255,0.08); display: flex; flex-direction: column; gap: 6px; font-size: 0.78rem;">
        <div>📅 <strong>DOB:</strong> ${s.dob || '--'} | 🏠 <strong>Type:</strong> ${s.dayscholarHosteller || '--'}</div>
        <div>👥 <strong>Community:</strong> ${s.community || '--'} (${s.caste || '--'})</div>
        <div>🎓 <strong>Admission:</strong> ${s.modeOfAdmission || '--'} | 🎓 <strong>First Graduate:</strong> ${s.firstGraduate || '--'}</div>
        <div>💸 <strong>Scholarship:</strong> ${s.scholarship || '--'}</div>
        <div>📊 <strong>Cutoff / 12th Mark:</strong> ${s.cutoff || '--'} / ${s.twelfthMark || '--'} (${s.twelfthPercentage || '--'}%)</div>
        <div>🏫 <strong>12th School:</strong> ${s.twelfthSchool || '--'}</div>
        <div>👨‍👩‍👦 <strong>Father:</strong> ${s.fatherName || '--'} (${s.fatherOccupation || '--'}) - ${s.fatherPhone || '--'}</div>
        <div>👩‍👦 <strong>Mother:</strong> ${s.motherName || '--'} (${s.motherOccupation || '--'}) - ${s.motherPhone || '--'}</div>
        <div>📍 <strong>Address:</strong> ${s.address || '--'}</div>
      </div>
    `;
  }

  appendMessageBubble('bot', `
    <p><strong>Student Profile Card:</strong></p>
    <div class="glass-panel" style="border-left:4px solid var(--secondary-color); padding:16px; border-radius:12px; margin-top:8px; font-size:0.82rem; line-height:1.6; background: rgba(19, 44, 84, 0.4); box-shadow: var(--shadow-soft);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; border-bottom:1px solid rgba(255,255,255,0.08); padding-bottom:6px;">
        <span style="font-weight:700; font-size:0.95rem; color:var(--text-white);">${s.name}</span>
        <span style="font-size:0.75rem; background:rgba(255,255,255,0.06); padding:2px 8px; border-radius:12px; color:var(--text-muted); border:1px solid rgba(255,255,255,0.08);">${s.id}</span>
      </div>
      <strong>Department:</strong> ${s.dept}<br>
      <strong>Academic Year:</strong> ${s.year} (Section ${s.section})<br>
      <strong>CGPA Scorecard:</strong> <span style="color:#FFA726; font-weight:600;">${s.GPA} CGPA</span><br>
      <strong>Attendance Record:</strong> <span style="color:#66BB6A; font-weight:600;">${s.attendance}%</span><br>
      <strong>Standing Arrears:</strong> <span style="color:${s.arrears > 0 ? '#EF5350' : '#66BB6A'}; font-weight:600;">${s.arrears} papers</span><br>
      <strong>Email Address:</strong> <em>${s.email}</em><br>
      <strong>Phone:</strong> ${s.phone || '9876543210'}
      ${extraBioHtml}
    </div>
  `);
}

/**
 * Renders lists of students as a professional table or profile card.
 */
function renderStudentListChat(title, list) {
  if (list.length === 0) {
    appendMessageBubble('bot', `No matching records found.`);
    return;
  }

  // If one student is found, display complete biodata profile card
  if (list.length === 1) {
    renderStudentCard(list[0]);
    return;
  }

  // Multiple students table
  let tableHtml = `<p><strong>${title} (${list.length}):</strong></p>
    <div class="chat-table-wrapper" style="margin-top: 8px;">
      <table class="chat-custom-table">
        <thead>
          <tr>
            <th>Register Number</th>
            <th>Student Name</th>
            <th>Year</th>
            <th>Section</th>
            <th>CGPA</th>
            <th>Attendance</th>
            <th>Current Arrears</th>
          </tr>
        </thead>
        <tbody>`;
  list.forEach(s => {
    tableHtml += `
      <tr>
        <td>${s.id}</td>
        <td><strong>${s.name}</strong></td>
        <td>${s.year}</td>
        <td>${s.section}</td>
        <td style="font-weight:600; color:#FFA726;">${s.GPA}</td>
        <td style="font-weight:600; color:#66BB6A;">${s.attendance}%</td>
        <td style="font-weight:600; color:${s.arrears > 0 ? '#EF5350' : '#66BB6A'};">${s.arrears}</td>
      </tr>`;
  });
  tableHtml += `</tbody></table></div>`;
  appendMessageBubble('bot', tableHtml);
}
