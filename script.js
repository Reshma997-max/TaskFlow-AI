
// ==========================================
// TASKFLOW AI - COMPLETE JAVASCRIPT
// ==========================================


// ==========================================
// 1. INITIAL DATA
// ==========================================

const defaultTasks = [
    {
        name: "Complete project design",
        completed: false,
        priority: "High",
        dueDate: ""
    },
    {
        name: "Review daily progress",
        completed: false,
        priority: "Medium",
        dueDate: ""
    },
    {
        name: "Prepare task report",
        completed: true,
        priority: "Low",
        dueDate: ""
    }
];

function loadTasks() {
    try {
        const savedTasks = localStorage.getItem("taskflowTasks");

        if (savedTasks) {
            const parsedTasks = JSON.parse(savedTasks);

            if (Array.isArray(parsedTasks)) {
                return parsedTasks;
            }
        }
    } catch (error) {
        console.error("Task loading error:", error);
    }

    return defaultTasks.map(task => ({ ...task }));
}

let tasks = loadTasks();

let currentFilter = "All";
let taskChart = null;
let dashboardHTML = "";


// ==========================================
// 2. PROFILE DATA
// ==========================================

let profileData = {
    name: "Reshma pr",
    email: "user@example.com",
    role: "Productivity Manager"
};

try {
    const savedProfile = localStorage.getItem("taskflowProfile");

    if (savedProfile) {
        profileData = {
            ...profileData,
            ...JSON.parse(savedProfile)
        };
    }
} catch (error) {
    console.error("Profile loading error:", error);
}


// ==========================================
// 3. SETTINGS DATA
// ==========================================

let settingsData = {
    notifications: true,
    theme: "Light",
    language: "English",
    privacy: true
};

try {
    const savedSettings = localStorage.getItem("taskflowSettings");

    if (savedSettings) {
        settingsData = {
            ...settingsData,
            ...JSON.parse(savedSettings)
        };
    }
} catch (error) {
    console.error("Settings loading error:", error);
}


// ==========================================
// 4. COMMON FUNCTIONS
// ==========================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}


function saveTasksToStorage() {
    localStorage.setItem("taskflowTasks", JSON.stringify(tasks));
}


function showTaskNotification(message) {
    alert(message);
}


function getPriorityClass(priority) {
    return String(priority || "Low").toLowerCase();
}


function getCompletedCount() {
    return tasks.filter(task => task.completed).length;
}


function getPendingCount() {
    return tasks.filter(task => !task.completed).length;
}


function getProductivity() {
    if (tasks.length === 0) {
        return 0;
    }

    return Math.round((getCompletedCount() / tasks.length) * 100);
}


// ==========================================
// 5. PAGE NAVIGATION
// ==========================================

function showPage(page, element) {

    const pageContent = document.getElementById("pageContent");

    if (!pageContent) {
        return;
    }

    document.querySelectorAll(".sidebar nav a, .bottom-menu a")
        .forEach(link => {
            link.classList.remove("active");
        });

    if (element) {
        element.classList.add("active");
    } else {
        document.querySelectorAll(".sidebar nav a, .bottom-menu a")
            .forEach(link => {
                const onclickText = link.getAttribute("onclick") || "";

                if (onclickText.includes("'" + page + "'")) {
                    link.classList.add("active");
                }
            });
    }

    switch (page) {

        case "dashboard":
            pageContent.innerHTML = dashboardHTML;
            updateDashboardStats();
            break;

        case "tasks":
            renderTasksPage();
            break;

        case "assistant":
            renderAssistant();
            break;

        case "analytics":
            renderAnalytics();
            break;

        case "profile":
            renderProfile();
            break;

        case "settings":
            renderSettings();
            break;

        case "support":
            renderSupport();
            break;

        case "upgrade":
            renderUpgrade();
            break;

        default:
            pageContent.innerHTML = dashboardHTML;
            updateDashboardStats();
    }
}


// ==========================================
// 6. DASHBOARD
// ==========================================

function updateDashboardStats() {

    const total = tasks.length;
    const completed = getCompletedCount();
    const pending = getPendingCount();
    const productivity = getProductivity();

    const totalElement = document.getElementById("dashboardTotal");
    const completedElement = document.getElementById("dashboardCompleted");
    const pendingElement = document.getElementById("dashboardPending");
    const productivityElement = document.getElementById("dashboardProductivity");

    if (totalElement) {
        totalElement.textContent = total;
    }

    if (completedElement) {
        completedElement.textContent = completed;
    }

    if (pendingElement) {
        pendingElement.textContent = pending;
    }

    if (productivityElement) {
        productivityElement.textContent = productivity + "%";
    }

    renderRecentTasks();
}


function renderRecentTasks() {

    const recentTasks = document.getElementById("recentTasks");

    if (!recentTasks) {
        return;
    }

    if (tasks.length === 0) {

        recentTasks.innerHTML = `
            <tr>
                <td colspan="4">No tasks available.</td>
            </tr>
        `;

        return;
    }

    recentTasks.innerHTML = tasks.slice(0, 5).map(task => {

        return `
            <tr>
                <td>${escapeHTML(task.name)}</td>

                <td>
                    <span class="status ${task.completed ? "completed" : "pending"}">
                        ${task.completed ? "Completed" : "Pending"}
                    </span>
                </td>

                <td>${escapeHTML(task.dueDate || "-")}</td>

                <td>
                    <span class="priority ${getPriorityClass(task.priority)}">
                        ${escapeHTML(task.priority)}
                    </span>
                </td>
            </tr>
        `;

    }).join("");
}


// ==========================================
// 7. TASK MANAGEMENT PAGE
// ==========================================

function renderTasksPage() {

    const pageContent = document.getElementById("pageContent");

    pageContent.innerHTML = `

        <div class="page-heading">
            <h1>My Tasks</h1>
            <p>Manage your daily activities and tasks.</p>
        </div>

        <div class="task-container">

            <div class="task-header">
                <h2>☑ Task Management</h2>

                <button onclick="showTaskInput()">
                    + Add New Task
                </button>
            </div>

            <div id="taskInputArea" style="display:none;">

                <h3>Add New Task</h3>

                <input
                    type="text"
                    id="newTaskName"
                    placeholder="Enter task name..."
                    maxlength="150"
                >

                <select id="newTaskPriority">
                    <option value="High">High Priority</option>
                    <option value="Medium" selected>Medium Priority</option>
                    <option value="Low">Low Priority</option>
                </select>

                <input type="date" id="newTaskDate">

                <button onclick="saveTask()">Save Task</button>
                <button onclick="closeTaskInput()">Cancel</button>

            </div>

            <div class="task-controls">

                <input
                    type="text"
                    id="taskSearch"
                    placeholder="Search tasks..."
                    oninput="renderTasks()"
                >

                <select id="taskFilter" onchange="changeFilter(this.value)">
                    <option value="All">All Tasks</option>
                    <option value="Completed">Completed</option>
                    <option value="Pending">Pending</option>
                </select>

            </div>

            <div id="taskList"></div>

        </div>
    `;

    renderTasks();
}


function showTaskInput() {

    const area = document.getElementById("taskInputArea");

    if (area) {
        area.style.display = "block";
        document.getElementById("newTaskName").focus();
    }
}


function closeTaskInput() {

    const area = document.getElementById("taskInputArea");

    if (area) {
        area.style.display = "none";
    }
}


function addNewTask(name, priority, dueDate) {

    if (!name.trim()) {
        showTaskNotification("Please enter a task name.");
        return false;
    }

    tasks.unshift({
        name: name.trim(),
        completed: false,
        priority: priority,
        dueDate: dueDate
    });

    saveTasksToStorage();

    return true;
}


function saveTask() {

    const name = document.getElementById("newTaskName").value;
    const priority = document.getElementById("newTaskPriority").value;
    const dueDate = document.getElementById("newTaskDate").value;

    if (addNewTask(name, priority, dueDate)) {

        showTaskNotification("Task added successfully!");

        renderTasksPage();

        updateDashboardStats();
    }
}


function changeFilter(filter) {

    currentFilter = filter;

    renderTasks();
}


function renderTasks() {

    const taskList = document.getElementById("taskList");

    if (!taskList) {
        return;
    }

    const searchElement = document.getElementById("taskSearch");

    const searchText = searchElement
        ? searchElement.value.toLowerCase()
        : "";

    let filteredTasks = tasks.filter(task => {

        const matchesSearch =
            task.name.toLowerCase().includes(searchText) ||
            task.priority.toLowerCase().includes(searchText);

        let matchesFilter = true;

        if (currentFilter === "Completed") {
            matchesFilter = task.completed;
        }

        if (currentFilter === "Pending") {
            matchesFilter = !task.completed;
        }

        return matchesSearch && matchesFilter;
    });


    if (filteredTasks.length === 0) {

        taskList.innerHTML = `
            <p style="padding:20px;">
                No tasks found.
            </p>
        `;

        return;
    }


    taskList.innerHTML = filteredTasks.map(task => {

        const realIndex = tasks.indexOf(task);

        return `

            <div class="task-item">

                <div class="task-info">

                    <input
                        type="checkbox"
                        ${task.completed ? "checked" : ""}
                        onchange="toggleTask(${realIndex})"
                    >

                    <span style="${task.completed ? "text-decoration:line-through;opacity:0.6;" : ""}">
                        ${escapeHTML(task.name)}
                    </span>

                </div>

                <div class="task-details">

                    <span class="priority ${getPriorityClass(task.priority)}">
                        ${escapeHTML(task.priority)}
                    </span>

                    <span>
                        ${escapeHTML(task.dueDate || "No due date")}
                    </span>

                    <span>
                        ${task.completed ? "Completed" : "Pending"}
                    </span>

                </div>

                <div class="task-actions">

                    <button onclick="editTask(${realIndex})">
                        ✏️ Edit
                    </button>

                    <button onclick="deleteTask(${realIndex})">
                        🗑️ Delete
                    </button>

                </div>

            </div>

        `;

    }).join("");
}


function toggleTask(index) {

    if (!tasks[index]) {
        return;
    }

    tasks[index].completed = !tasks[index].completed;

    saveTasksToStorage();

    renderTasks();

    updateDashboardStats();
}


function deleteTask(index) {

    if (!tasks[index]) {
        return;
    }

    const confirmDelete = confirm("Are you sure you want to delete this task?");

    if (!confirmDelete) {
        return;
    }

    tasks.splice(index, 1);

    saveTasksToStorage();

    renderTasks();

    updateDashboardStats();

    showTaskNotification("Task deleted successfully!");
}


function editTask(index) {

    if (!tasks[index]) {
        return;
    }

    const task = tasks[index];

    const newName = prompt("Edit task name:", task.name);

    if (newName === null) {
        return;
    }

    if (!newName.trim()) {
        showTaskNotification("Task name cannot be empty.");
        return;
    }

    const newPriority = prompt(
        "Enter priority: High, Medium or Low",
        task.priority
    );

    if (newPriority === null) {
        return;
    }

    const validPriority = ["High", "Medium", "Low"];

    const selectedPriority = validPriority.find(
        value => value.toLowerCase() === newPriority.trim().toLowerCase()
    );

    if (!selectedPriority) {
        showTaskNotification("Please enter High, Medium or Low.");
        return;
    }

    tasks[index].name = newName.trim();
    tasks[index].priority = selectedPriority;

    saveTasksToStorage();

    renderTasks();

    updateDashboardStats();

    showTaskNotification("Task updated successfully!");
}


// ==========================================
// 8. AI ASSISTANT PAGE
// ==========================================

function renderAssistant() {

    const pageContent = document.getElementById("pageContent");

    pageContent.innerHTML = `

        <div class="page-heading">
            <h1>✧ AI Assistant</h1>
            <p>Your personal AI productivity assistant.</p>
        </div>

        <div class="ai-assistant-container">

            <div class="ai-chat-header">
                <h2>🤖 TaskFlow AI</h2>
                <p>Ask questions and get help with your tasks.</p>
            </div>

            <div id="chatMessages" class="chat-messages">

                <div class="ai-message">
                    Hello! 👋 I am your TaskFlow AI assistant.
                    How can I help you today?
                </div>

            </div>

            <div class="ai-input-area">

                <input
                    type="text"
                    id="aiInput"
                    placeholder="Ask your question..."
                    maxlength="3000"
                >

                <button
                    id="sendAIButton"
                    onclick="sendAIMessage()"
                >
                    Send ➤
                </button>

            </div>

        </div>

    `;

    const input = document.getElementById("aiInput");

    input.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            sendAIMessage();
        }

    });
}


function createTaskSummary() {

    if (tasks.length === 0) {
        return "The user currently has no tasks.";
    }

    return tasks.slice(0, 15).map(task => {

        return `${task.name} | ${task.completed ? "Completed" : "Pending"} | Priority: ${task.priority} | Due: ${task.dueDate || "Not set"}`;

    }).join("\n");
}


// ==========================================
// UPDATED GEMINI API FUNCTION
// ==========================================

async function askGemini(message) {

    const taskSummary = createTaskSummary();

    const prompt = `
You are TaskFlow AI, a helpful productivity assistant.

Help the user manage tasks, improve productivity,
plan their work and answer general questions.

Current task information:

${taskSummary}

User question:
${message}
`;

    const response = await fetch("/api/chat", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            message: prompt.slice(0, 3900)
        })

    });


    // Read the response as text first

    const responseText = await response.text();

    let data;

    try {

        data = JSON.parse(responseText);

    } catch (error) {

        console.error("Invalid server response:", responseText);

        throw new Error(
            "Server returned an invalid response. Please check the terminal."
        );

    }


    // Check server error

    if (!response.ok) {

        throw new Error(
            data.error || "AI service error. Status: " + response.status
        );

    }


    // Check AI reply

    if (!data.reply) {

        throw new Error("AI server did not return a reply.");

    }

    return data.reply;
}


async function sendAIMessage() {

    const input = document.getElementById("aiInput");
    const button = document.getElementById("sendAIButton");
    const chatMessages = document.getElementById("chatMessages");

    if (!input || !button || !chatMessages) {
        return;
    }

    const message = input.value.trim();

    if (!message) {
        return;
    }

    if (message.length > 3000) {
        alert("Please enter a shorter message.");
        return;
    }


    const userMessage = document.createElement("div");

    userMessage.className = "user-message";

    userMessage.textContent = message;

    chatMessages.appendChild(userMessage);


    input.value = "";

    button.disabled = true;

    button.textContent = "Thinking...";


    const loading = document.createElement("div");

    loading.className = "ai-message";

    loading.textContent = "AI is thinking...";

    chatMessages.appendChild(loading);


    chatMessages.scrollTop = chatMessages.scrollHeight;


    try {

        const reply = await askGemini(message);

        loading.textContent = reply;

    } catch (error) {

        loading.textContent = error.message;

        console.error("AI Assistant error:", error);

    } finally {

        button.disabled = false;

        button.textContent = "Send ➤";

        chatMessages.scrollTop = chatMessages.scrollHeight;

        input.focus();
    }
}


// ==========================================
// 9. DASHBOARD AI ASSISTANT
// ==========================================

async function sendDashboardAIMessage() {

    const input = document.getElementById("dashboardAIInput");
    const responseElement = document.getElementById("dashboardAIResponse");

    if (!input || !responseElement) {
        return;
    }

    const message = input.value.trim();

    if (!message) {
        alert("Please enter a question.");
        return;
    }

    responseElement.textContent = "AI is thinking...";

    input.disabled = true;

    try {

        const reply = await askGemini(message);

        responseElement.textContent = reply;

    } catch (error) {

        responseElement.textContent = error.message;

        console.error("Dashboard AI error:", error);

    } finally {

        input.disabled = false;

        input.focus();
    }
}


// ==========================================
// 10. ANALYTICS PAGE
// ==========================================

function renderAnalytics() {

    const pageContent = document.getElementById("pageContent");

    pageContent.innerHTML = `

        <div class="page-heading">
            <h1>▥ Analytics</h1>
            <p>Track your productivity and task performance.</p>
        </div>

        <div class="stats">

            <div class="stat-card purple">
                <h3>Total Tasks</h3>
                <h2 id="analyticsTotal">0</h2>
            </div>

            <div class="stat-card green">
                <h3>Completed</h3>
                <h2 id="analyticsCompleted">0</h2>
            </div>

            <div class="stat-card orange">
                <h3>Pending</h3>
                <h2 id="analyticsPending">0</h2>
            </div>

            <div class="stat-card blue">
                <h3>Completion Rate</h3>
                <h2 id="completionRate">0%</h2>
            </div>

        </div>

        <div class="chart-card">
            <h2>Task Priority Overview</h2>
            <canvas id="taskChart"></canvas>
        </div>

        <div class="recent-card">
            <h2>Task Performance</h2>
            <p id="analyticsMessage"></p>
        </div>

    `;

    updateAnalytics();
}


function updateAnalytics() {

    const total = tasks.length;

    const completed = getCompletedCount();

    const pending = getPendingCount();

    const rate = getProductivity();


    const totalElement = document.getElementById("analyticsTotal");
    const completedElement = document.getElementById("analyticsCompleted");
    const pendingElement = document.getElementById("analyticsPending");
    const rateElement = document.getElementById("completionRate");
    const messageElement = document.getElementById("analyticsMessage");


    if (totalElement) {
        totalElement.textContent = total;
    }

    if (completedElement) {
        completedElement.textContent = completed;
    }

    if (pendingElement) {
        pendingElement.textContent = pending;
    }

    if (rateElement) {
        rateElement.textContent = rate + "%";
    }

    if (messageElement) {

        messageElement.textContent =
            `You have completed ${completed} out of ${total} tasks. Your productivity rate is ${rate}%.`;
    }


    const canvas = document.getElementById("taskChart");

    if (!canvas || typeof Chart === "undefined") {
        return;
    }

    if (taskChart) {
        taskChart.destroy();
    }


    const high = tasks.filter(task => task.priority === "High").length;

    const medium = tasks.filter(task => task.priority === "Medium").length;

    const low = tasks.filter(task => task.priority === "Low").length;


    taskChart = new Chart(canvas, {

        type: "bar",

        data: {

            labels: ["High", "Medium", "Low"],

            datasets: [{

                label: "Number of Tasks",

                data: [high, medium, low],

                backgroundColor: [
                    "#ff6384",
                    "#ffcd56",
                    "#36a2eb"
                ],

                borderRadius: 8

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: true,

            scales: {

                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }
                }

            }

        }

    });
}


// ==========================================
// 11. PROFILE PAGE
// ==========================================

function renderProfile() {

    const pageContent = document.getElementById("pageContent");

    pageContent.innerHTML = `

        <div class="page-heading">
            <h1>♙ Profile</h1>
            <p>Manage your personal information.</p>
        </div>

        <div class="profile-card">

            <div class="profile-avatar">👩</div>

            <h2>My Profile</h2>

            <label>Full Name</label>

            <input
                type="text"
                id="profileName"
                placeholder="Enter your name"
            >

            <label>Email Address</label>

            <input
                type="email"
                id="profileEmail"
                placeholder="Enter your email"
            >

            <label>Role</label>

            <input
                type="text"
                id="profileRole"
                placeholder="Enter your role"
            >

            <button onclick="saveProfile()">
                Save Profile
            </button>

        </div>

        <div class="profile-card">

            <h2>🔐 Change Password</h2>

            <input
                type="password"
                id="currentPassword"
                placeholder="Current password"
            >

            <input
                type="password"
                id="newPassword"
                placeholder="New password"
            >

            <input
                type="password"
                id="confirmPassword"
                placeholder="Confirm new password"
            >

            <button onclick="changePassword()">
                Change Password
            </button>

            <p>
                Demo only: password changes are not connected to an authentication system.
            </p>

        </div>

    `;

    loadProfile();
}


function loadProfile() {

    const name = document.getElementById("profileName");
    const email = document.getElementById("profileEmail");
    const role = document.getElementById("profileRole");

    if (name) {
        name.value = profileData.name || "";
    }

    if (email) {
        email.value = profileData.email || "";
    }

    if (role) {
        role.value = profileData.role || "";
    }
}


function saveProfile() {

    const name = document.getElementById("profileName").value.trim();

    const email = document.getElementById("profileEmail").value.trim();

    const role = document.getElementById("profileRole").value.trim();


    if (!name || !email) {

        alert("Please enter your name and email.");

        return;
    }


    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        alert("Please enter a valid email address.");

        return;
    }


    profileData = {
        name,
        email,
        role
    };


    localStorage.setItem(
        "taskflowProfile",
        JSON.stringify(profileData)
    );


    alert("Profile saved successfully!");
}


// ==========================================
// 12. SETTINGS PAGE
// ==========================================

function renderSettings() {

    const pageContent = document.getElementById("pageContent");

    pageContent.innerHTML = `

        <div class="page-heading">
            <h1>⚙ Settings</h1>
            <p>Customize your TaskFlow AI experience.</p>
        </div>

        <div class="settings-card">

            <h2>General Settings</h2>

            <label>Theme</label>

            <select id="themeSelect">
                <option value="Light">Light</option>
                <option value="Dark">Dark</option>
            </select>

            <label>Language</label>

            <select id="languageSelect">
                <option value="English">English</option>
                <option value="Malayalam">Malayalam</option>
            </select>

            <h3>Notifications</h3>

            <label>
                <input
                    type="checkbox"
                    id="notificationsToggle"
                >
                Enable Notifications
            </label>

            <h3>Privacy</h3>

            <label>
                <input
                    type="checkbox"
                    id="privacyToggle"
                >
                Enable Privacy Protection
            </label>

            <button onclick="saveSettings()">
                Save Settings
            </button>

        </div>

    `;

    loadSettings();
}


function loadSettings() {

    const theme = document.getElementById("themeSelect");

    const language = document.getElementById("languageSelect");

    const notifications = document.getElementById("notificationsToggle");

    const privacy = document.getElementById("privacyToggle");


    if (theme) {
        theme.value = settingsData.theme || "Light";
    }

    if (language) {
        language.value = settingsData.language || "English";
    }

    if (notifications) {
        notifications.checked = settingsData.notifications;
    }

    if (privacy) {
        privacy.checked = settingsData.privacy;
    }


    applyTheme();
}


function saveSettings() {

    settingsData.theme =
        document.getElementById("themeSelect").value;

    settingsData.language =
        document.getElementById("languageSelect").value;

    settingsData.notifications =
        document.getElementById("notificationsToggle").checked;

    settingsData.privacy =
        document.getElementById("privacyToggle").checked;


    localStorage.setItem(
        "taskflowSettings",
        JSON.stringify(settingsData)
    );


    applyTheme();


    alert("Settings saved successfully!");

}


function applyTheme() {

    const darkMode =
        String(settingsData.theme).toLowerCase() === "dark";

    document.body.classList.toggle("dark-theme", darkMode);
}


// ==========================================
// 13. SUPPORT PAGE
// ==========================================

function renderSupport() {

    const pageContent = document.getElementById("pageContent");

    pageContent.innerHTML = `

        <div class="page-heading">
            <h1>ⓘ Support</h1>
            <p>We are here to help you.</p>
        </div>

        <div class="support-card">

            <h2>Contact Support</h2>

            <label>Subject</label>

            <input
                type="text"
                id="supportSubject"
                placeholder="Enter subject"
            >

            <label>Your Message</label>

            <textarea
                id="supportMessage"
                placeholder="Describe your issue..."
                rows="5"
            ></textarea>

            <button onclick="submitSupport()">
                Submit Request
            </button>

        </div>

        <div class="support-card">

            <h2>Frequently Asked Questions</h2>

            <details>
                <summary>How do I add a task?</summary>
                <p>Open the Tasks page and click Add New Task.</p>
            </details>

            <details>
                <summary>How do I track my productivity?</summary>
                <p>Open the Analytics page to view your productivity statistics.</p>
            </details>

            <details>
                <summary>How does the AI Assistant work?</summary>
                <p>The AI Assistant uses the configured Gemini API service.</p>
            </details>

        </div>

    `;
}


function submitSupport() {

    const subject =
        document.getElementById("supportSubject").value.trim();

    const message =
        document.getElementById("supportMessage").value.trim();


    if (!subject || !message) {

        alert("Please fill in all fields.");

        return;
    }


    let supportRequests = [];

    try {

        supportRequests = JSON.parse(
            localStorage.getItem("taskflowSupport") || "[]"
        );

        if (!Array.isArray(supportRequests)) {
            supportRequests = [];
        }

    } catch (error) {

        supportRequests = [];
    }


    supportRequests.push({

        subject,

        message,

        date: new Date().toLocaleString()

    });


    localStorage.setItem(
        "taskflowSupport",
        JSON.stringify(supportRequests)
    );


    alert("Your support request has been saved successfully!");

    document.getElementById("supportSubject").value = "";

    document.getElementById("supportMessage").value = "";
}


// ==========================================
// 14. PASSWORD CHANGE DEMO
// ==========================================

function changePassword() {

    const currentPassword =
        document.getElementById("currentPassword").value;

    const newPassword =
        document.getElementById("newPassword").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;


    if (!currentPassword || !newPassword || !confirmPassword) {

        alert("Please fill in all password fields.");

        return;
    }


    if (newPassword.length < 6) {

        alert("New password must contain at least 6 characters.");

        return;
    }


    if (newPassword !== confirmPassword) {

        alert("New passwords do not match.");

        return;
    }


    alert(
        "Password change demo completed. Real password changes require an authentication backend."
    );


    document.getElementById("currentPassword").value = "";

    document.getElementById("newPassword").value = "";

    document.getElementById("confirmPassword").value = "";
}


// ==========================================
// 15. UPGRADE PAGE
// ==========================================

function showUpgrade() {

    showPage("upgrade");
}


function renderUpgrade() {

    const pageContent = document.getElementById("pageContent");

    pageContent.innerHTML = `

        <div class="page-heading">
            <h1>🚀 Upgrade to Pro</h1>
            <p>Unlock more productivity features.</p>
        </div>

        <div class="upgrade-card">

            <h2>TaskFlow AI Pro</h2>

            <h1>Coming Soon</h1>

            <p>More powerful productivity tools are on the way!</p>

            <ul>
                <li>Advanced Task Management</li>
                <li>Detailed Analytics</li>
                <li>AI Productivity Assistance</li>
                <li>More Customization</li>
            </ul>

            <button onclick="showPage('dashboard')">
                Back to Dashboard
            </button>

        </div>

    `;
}


// ==========================================
// 16. LOGOUT
// ==========================================

function logout() {

    const confirmLogout = confirm(
        "Are you sure you want to logout?"
    );

    if (!confirmLogout) {
        return;
    }

    alert("Logout demo completed.");

    location.reload();
}


// ==========================================
// 17. GLOBAL SEARCH
// ==========================================

function globalSearch() {

    const searchInput = document.getElementById("globalSearch");

    if (!searchInput) {
        return;
    }

    const searchText = searchInput.value.trim().toLowerCase();

    if (!searchText) {
        return;
    }


    const matchingTasks = tasks.filter(task => {

        return (
            task.name.toLowerCase().includes(searchText) ||
            task.priority.toLowerCase().includes(searchText)
        );

    });


    if (matchingTasks.length === 0) {

        alert("No matching tasks found.");

        return;
    }


    showPage("tasks");

    const taskSearch = document.getElementById("taskSearch");

    if (taskSearch) {

        taskSearch.value = searchText;

        renderTasks();
    }

}


function setupGlobalSearch() {

    const searchInput = document.getElementById("globalSearch");

    if (!searchInput) {
        return;
    }

    searchInput.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            globalSearch();

        }

    });
}


// ==========================================
// 18. NOTIFICATIONS
// ==========================================

function showNotifications() {

    if (!settingsData.notifications) {

        alert("Notifications are disabled in Settings.");

        return;
    }


    const pending = getPendingCount();


    if (pending === 0) {

        alert("🎉 Great! You have no pending tasks.");

    } else {

        alert(
            "🔔 You have " + pending + " pending task(s)."
        );

    }

}


// ==========================================
// 19. INITIALIZE APPLICATION
// ==========================================

function initializeApp() {

    const pageContent = document.getElementById("pageContent");

    if (!pageContent) {
        console.error("Page content element not found.");
        return;
    }


    // Save original dashboard HTML

    dashboardHTML = pageContent.innerHTML;


    // Apply saved settings

    applyTheme();


    // Update dashboard

    updateDashboardStats();


    // Set up global search

    setupGlobalSearch();


    console.log("TaskFlow AI initialized successfully!");

}


// ==========================================
// 20. START APPLICATION
// ==========================================

if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", initializeApp);

} else {

    initializeApp();

}
