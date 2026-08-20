// Navigation Switcher
function navigate(viewName) {
  const views = document.querySelectorAll('.tool-view');
  views.forEach((v) => v.classList.remove('active'));

  const navBtns = document.querySelectorAll('.nav-btn');
  navBtns.forEach((btn) => btn.classList.remove('active'));

  const targetView = document.getElementById(`view-${viewName}`);
  if (targetView) targetView.classList.add('active');

  const activeBtn = Array.from(navBtns).find((btn) =>
    btn.textContent.toLowerCase().includes(viewName)
  );
  if (activeBtn) activeBtn.classList.add('active');
}

// Display Output Helper
function displayOutput(text) {
  const wrapper = document.getElementById('outputWrapper');
  const textarea = document.getElementById('editableOutput');
  textarea.value = text;
  wrapper.style.display = 'block';
  wrapper.scrollIntoView({ behavior: 'smooth' });
}

function closeOutput() {
  document.getElementById('outputWrapper').style.display = 'none';
}

function copyOutputText() {
  const textarea = document.getElementById('editableOutput');
  textarea.select();
  navigator.clipboard.writeText(textarea.value);
  alert('✨ Copied editable draft to clipboard!');
}

// 1. Smart Email Generator
function generateSmartEmail() {
  const audience = document.getElementById('emailAudience').value;
  const tone = document.getElementById('emailTone').value;
  const topic = document.getElementById('emailTopic').value.trim();
  const keyPoints = document.getElementById('emailKeyPoints').value.trim();

  if (!topic) {
    alert('⚠️ Please provide an email topic/subject!');
    return;
  }

  const emailDraft = 
`Subject: ${topic}

Dear ${audience === 'Client / External Stakeholder' ? 'Valued Client' : audience === 'Manager / Executive' ? 'Management Team' : 'Team'},

I hope you are well.

I am writing regarding ${topic}. Specifically:
${keyPoints ? `• ${keyPoints}\n` : '• Please review the proposed project deliverables and timeline.\n'}
Please let me know if any further clarification is required. I look forward to your confirmation.

Kind Regards,
[Your Name]
[Your Role / Title]
(Adapted for: ${audience} | Tone: ${tone})`;

  displayOutput(emailDraft);
}

// 2. Meeting Notes Summarizer
function generateNotesSummary() {
  const title = document.getElementById('notesTitle').value.trim() || 'Workplace Meeting Summary';
  const notes = document.getElementById('rawNotesInput').value.trim();

  if (!notes) {
    alert('⚠️ Please paste raw notes or transcript text to summarize!');
    return;
  }

  const summaryDraft = 
`📝 MEETING SUMMARY: ${title.toUpperCase()}

📌 Context & Overview:
${notes.slice(0, 160)}...

✨ Key Discussion Points & Decisions:
• Strategic priorities and project dependencies reviewed.
• Confirmed timeline milestones and resource allocations.

⚡ Highlighted Responsibilities & Deadlines:
1. Operational Lead: Complete initial documentation by Thursday close of business.
2. Compliance Specialist: Review audit logs and verify standards before final submission.
3. Project Manager: Schedule weekly review check-in for next Monday.`;

  displayOutput(summaryDraft);
}

// 3. AI Task Planner / Scheduler
function generateTaskPlan() {
  const goal = document.getElementById('taskMainGoal').value.trim();
  const scope = document.getElementById('taskScope').value;
  const priority = document.getElementById('taskPriority').value;

  if (!goal) {
    alert('⚠️ Please provide a primary goal or focus area!');
    return;
  }

  const planDraft = 
`📅 ${scope.toUpperCase()}: ${goal}

🔥 Priority Level: ${priority}
⚡ Optimization Strategy: Employ 90-minute deep-focus work blocks to minimize context switching.

✨ Structured Milestones:
[ ] Phase 1: Requirement Gathering & Asset Preparation (Block: 09:00 - 10:30)
[ ] Phase 2: Core Execution & Iteration Review (Block: 11:00 - 13:00)
[ ] Phase 3: Validation, Formatting & Sign-off (Block: 14:00 - 15:30)

💡 Productivity Tip: Tackle Phase 1 first before checking incoming communications.`;

  displayOutput(planDraft);
}

// 4. AI Research Assistant
function generateResearchInsight() {
  const topic = document.getElementById('researchTopic').value.trim();
  const type = document.getElementById('researchType').value;

  if (!topic) {
    alert('⚠️ Please enter a research topic or query!');
    return;
  }

  const researchDraft = 
`🔍 RESEARCH ANALYSIS: ${topic}
🎯 Output Format: ${type}

📊 Key Insights:
• Implementing standardized digital workflows directly reduces human error and reporting lag.
• Compliance frameworks emphasize proactive auditing and structured logging.

💡 Strategic Recommendations:
1. Integrate automated checklists to standardize repetitive operational tasks.
2. Establish continuous monitoring and scheduled stakeholder progress updates.
3. Validate data integrity through periodic secondary reviews.

✅ Summary Verdict:
Targeted adoption of this framework ensures compliance, enhances productivity, and supports scalable operations.`;

  displayOutput(researchDraft);
}

// 5. AI Chatbot Interface & Multimodal Voice Support
function handleChatSubmit() {
  const input = document.getElementById('chatInput');
  const message = input.value.trim();
  if (!message) return;

  const feed = document.getElementById('chatFeed');

  // Append user bubble
  const userMsg = document.createElement('div');
  userMsg.className = 'chat-bubble user';
  userMsg.innerText = message;
  feed.appendChild(userMsg);

  input.value = '';

  // Append AI bubble
  setTimeout(() => {
    const aiMsg = document.createElement('div');
    aiMsg.className = 'chat-bubble ai';
    const reply = `I've analyzed "${message}". You can also use our specialized modules in the sidebar to generate formal email drafts, summaries, or structured task schedules.`;
    aiMsg.innerText = `Workplace AI: ${reply}`;
    feed.appendChild(aiMsg);
    feed.scrollTop = feed.scrollHeight;

    speakResponse(reply);
  }, 350);
}

function checkChatEnter(e) {
  if (e.key === 'Enter') handleChatSubmit();
}

function startVoiceInput() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    alert("Voice recognition is not supported in this browser. Try Chrome or Edge!");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = 'en-US';
  recognition.start();

  const chatInput = document.getElementById('chatInput');
  chatInput.placeholder = "Listening... 🎤";

  recognition.onresult = function(event) {
    const transcript = event.results[0][0].transcript;
    chatInput.value = transcript;
    chatInput.placeholder = "Ask your workplace assistant...";
    handleChatSubmit();
  };

  recognition.onerror = function() {
    chatInput.placeholder = "Ask your workplace assistant...";
    alert("Couldn't capture voice input. Please try again!");
  };
}

function speakResponse(text) {
  if ('speechSynthesis' in window) {
    const cleanText = text.replace(/[^\w\s.,?!]/gi, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    utterance.pitch = 1.05;
    window.speechSynthesis.speak(utterance);
  }
}
