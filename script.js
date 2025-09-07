const staffBtn = document.getElementById('staff-btn');
const studentBtn = document.getElementById('student-btn');
const loginForm = document.getElementById('login-form');
const staffRegistrationForm = document.getElementById('staff-registration-form');
const loginMessage = document.getElementById('login-message');
const registrationMessage = document.getElementById('registration-message');
const portalEntry = document.getElementById('portal-entry');
const qaPlatform = document.getElementById('qa-platform');
const postQuestionBtn = document.getElementById('postQuestionBtn');
const questionInput = document.getElementById("questionInput");
const questionsList = document.getElementById("questionsList");
const logoutTopBtn = document.getElementById('logout-top-btn');

const allowedStudents = new Set([
    'student1@example.com', 'student2@example.com', 'student3@example.com'
]);

const staffDb = {
    'staff1@school.edu': { password: 'staffpass123', name: 'Dr. Smith' },
    'staff2@school.edu': { password: 'staffpass456', name: 'Ms. Jones' }
};

const questionsByStaff = {};

let userRole = '';
let loggedInEmail = '';

function showInitialState() {
    portalEntry.classList.remove('hidden');
    qaPlatform.classList.add('hidden');
    loginForm.classList.add('hidden');
    staffRegistrationForm.classList.add('hidden');
    logoutTopBtn.classList.add('hidden');
}

function showLoggedInState(role) {
    portalEntry.classList.add('hidden');
    logoutTopBtn.classList.remove('hidden');
    if (role === 'student') {
        qaPlatform.classList.remove('hidden');
        displayQuestions();
    }
}

function displayQuestions() {
    questionsList.innerHTML = '';
    for (const staffEmail in staffDb) {
        const staffData = staffDb[staffEmail];
        const staffQuestions = questionsByStaff[staffEmail] || [];

        const staffSection = document.createElement('div');
        staffSection.className = 'staff-section';

        const staffNameHeader = document.createElement('h3');
        staffNameHeader.className = 'staff-name';
        staffNameHeader.textContent = `${staffData.name}`;
        staffSection.appendChild(staffNameHeader);

        staffQuestions.forEach(questionText => {
            const div = document.createElement('div');
            div.className = 'question';
            div.textContent = questionText;
            staffSection.appendChild(div);
        });

        questionsList.appendChild(staffSection);
    }
}

staffBtn.addEventListener('click', () => {
    loginForm.classList.add('hidden');
    staffRegistrationForm.classList.remove('hidden');
    userRole = 'staff';
    loginMessage.textContent = '';
});

studentBtn.addEventListener('click', () => {
    staffRegistrationForm.classList.add('hidden');
    loginForm.classList.remove('hidden');
    userRole = 'student';
    registrationMessage.textContent = '';
});

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    let isLoggedIn = false;

    if (userRole === 'student') {
        if (allowedStudents.has(email) && password === 'studentpass') {
            loginMessage.textContent = 'Login successful!';
            loginMessage.className = 'message success';
            isLoggedIn = true;
            loggedInEmail = email;
        } else {
            loginMessage.textContent = 'Incorrect credentials or access denied.';
            loginMessage.className = 'message error';
        }
    } else if (userRole === 'staff') {
        if (staffDb[email] && staffDb[email].password === password) {
            loginMessage.textContent = 'Login successful!';
            loginMessage.className = 'message success';
            isLoggedIn = true;
            loggedInEmail = email;
        } else {
            loginMessage.textContent = 'Invalid staff credentials.';
            loginMessage.className = 'message error';
        }
    }

    if (isLoggedIn) {
        showLoggedInState(userRole);
    }
});

staffRegistrationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('staff-name').value.trim();
    const email = document.getElementById('staff-email').value.trim();
    const password = document.getElementById('staff-password').value.trim();
    staffDb[email] = { password, name };
    registrationMessage.textContent = 'Registration successful! You can now log in.';
    registrationMessage.className = 'message success';
    staffRegistrationForm.reset();
});

postQuestionBtn.addEventListener('click', () => {
    const questionText = questionInput.value.trim();
    if (!questionText) return;

    // Simple logic to post to a specific staff, for example, Dr. Smith
    const staffEmailForQuestion = 'staff1@school.edu';

    if (!questionsByStaff[staffEmailForQuestion]) {
        questionsByStaff[staffEmailForQuestion] = [];
    }
    questionsByStaff[staffEmailForQuestion].push(questionText);

    questionInput.value = "";
    displayQuestions();
});

logoutTopBtn.addEventListener('click', () => {
    userRole = '';
    loggedInEmail = '';
    showInitialState();
    loginMessage.textContent = '';
    registrationMessage.textContent = '';
});

showInitialState();