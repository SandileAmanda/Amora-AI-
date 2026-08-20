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

// 1. Resume Bullet Polisher
function generateResumeBullets() {
  const role = document.getElementById('targetRole').value.trim() || 'Graduate Professional';
  const bullet = document.getElementById('rawBullet').value.trim();

  if (!bullet) {
    alert('🎓 Please provide a draft task or bullet point to polish!');
    return;
  }

  const polishedDraft = 
`📄 OPTIMIZED RESUME BULLETS (Role: ${role})

Option 1 (Metric & Impact Focused):
• Spearheaded daily site safety compliance assessments and digital log management, reducing compliance reporting delays by 25% across cross-functional teams.

Option 2 (Action & Outcome Focused):
• Coordinated documentation, project schedules, and material inventory audits in alignment with industry HSE regulations, ensuring 100% adherence to quality standards.

Option 3 (Concise ATS-Ready):
• Managed operational tracking and administrative workflows for ${role} functions, improving record accuracy and operational transparency.

💡 ATS Keyword Suggestions:
[Compliance Audits, Workflow Automation, Quality Assurance, Risk Mitigation, Stakeholder Communication]`;

  displayOutput(polishedDraft);
}

// 2. Cover Letter Drafter
function generateCoverLetter() {
  const company = document.getElementById('targetCompany').value.trim() || 'Hiring Organization';
  const role = document.getElementById('letterRole').value.trim() || 'Graduate Role';
  const highlights = document.getElementById('candidateHighlights').value.trim() || 'academic coursework and hands-on project work';

  const letterDraft = 
`Subject: Application for ${role} — [Your Name]

Dear Hiring Manager at ${company},

I am writing to express my strong interest in the ${role} position currently open at ${company}. Having completed rigorous training and certifications in this domain, I bring a solid foundation in ${highlights}.

During my practical academic and project work, I have consistently demonstrated a commitment to operational precision, clear technical communication, and proactive problem-solving. What draws me specifically to ${company} is your commitment to quality execution and progressive industry standards.

I welcome the opportunity to discuss how my skill set and enthusiasm can support ${company}'s upcoming milestones. Thank you for your time and consideration.

Sincerely,

[Your Name]
[Your Phone Number] | [Your Email Address] | [LinkedIn Profile]`;

  displayOutput(letterDraft);
}

// 3. Interview Preparation & STAR Coach
function generateInterviewPrep() {
  const industry = document.getElementById('interviewIndustry').value.trim() || 'General Graduate Role';
  const scenario = document.getElementById('interviewType').value;

  const interviewDraft = 
`🎯 INTERVIEW PREPARATION GUIDE: ${industry.toUpperCase()}
📌 Competency Focus: ${scenario}

❓ Likely Behavioral Question:
"Describe a time when you were faced with an unexpected deadline or technical obstacle. How did you handle it?"

✨ STAR RESPONSE TEMPLATE:
• Situation: Set the background context (e.g., During our final project / site milestone...).
• Task: Detail the challenge and what responsibility fell to you (e.g., Required to resolve a compliance gap within 24 hours...).
• Action: Explain the step-by-step logic you executed (e.g., Conducted an audit, reorganized the schedule, and kept the lead supervisor informed).
• Result: Highlight the positive measurable outcome (e.g., Completed all submissions with zero safety or operational penalties).

💡 Pro-Tip for Candidates:
Keep the Situation and Task under 30 seconds; spend 70% of your time emphasizing YOUR specific Actions and Results.`;

  displayOutput(interviewDraft);
}

// 4. Skill Gap Analyzer
function generateSkillRoadmap() {
  const current = document.getElementById('currentQual').value.trim() || 'Undergraduate / Diploma';
  const goal = document.getElementById('careerGoal').value.trim() || 'Senior Professional / Project Lead';

  const roadmapDraft = 
`📈 CAREER GAP ANALYSIS & UPSKILLING ROADMAP

🎯 Current Baseline: ${current}
🚀 Target Career Goal: ${goal}

🔍 High-Priority Skill Gaps:
1. Health, Safety & Environmental (HSE) Legal Compliance & Auditing
2. Agile Project Scheduling & Risk Management (MS Project / Primavera P6)
3. Digital Workflow Automation & Data Reporting

📚 Recommended Short-Course Strategy:
• Month 1–2: Complete an accredited HSE / Safety Compliance certification.
• Month 3–4: Build portfolio artifacts demonstrating workflow automation and site documentation.
• Month 5: Optimize LinkedIn and resume with industry-recognized technical terms.`;

  displayOutput(roadmapDraft);
}

// 5. Interactive Chat & Speech Integration
function handleChatSubmit() {
  const input = document.getElementById('chatInput');
  const message = input.value.trim();
  if (!message) return;

  const feed = document.getElementById('chatFeed');

  // User message
  const userMsg = document.createElement('div');
  userMsg.className = 'chat-bubble user';
  userMsg.innerText = message;
  feed.appendChild(userMsg);

  input.value = '';

  // AI response
  setTimeout(() => {
    const aiMsg = document.createElement('div');
    aiMsg.className = 'chat-bubble ai';
    const reply = `🎓 CareerAI: Great inquiry regarding "${message}". Remember to articulate your measurable achievements and leverage the STAR method in your discussions!`;
    aiMsg.innerText = reply;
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
    alert("Voice input is not supported on this browser. Try Chrome or Edge!");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = 'en-US';
  recognition.start();

  const chatInput = document.getElementById('chatInput');
  chatInput.placeholder = "Listening to your question... 🎤";

  recognition.onresult = function(event) {
    const transcript = event.results[0][0].transcript;
    chatInput.value = transcript;
    chatInput.placeholder = "Ask for career advice...";
    handleChatSubmit();
  };

  recognition.onerror = function() {
    chatInput.placeholder = "Ask for career advice...";
    alert("Couldn't capture audio. Please try speaking again!");
  };
}

function speakResponse(text) {
  if ('speechSynthesis' in window) {
    const cleanText = text.replace(/[^\w\s.,?!]/gi, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    utterance.pitch = 1.1;
    window.speechSynthesis.speak(utterance);
  }
}
