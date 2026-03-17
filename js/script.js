// 1. Integration of JavaScript into the project
document.addEventListener("DOMContentLoaded", () => {
    initApp();
});

function initApp() {
     // 5. Interface state management
    const state = {
        searchQuery: "",
        theme: localStorage.getItem("theme") === "css/style.css" ? "dark" : "light"
    };

    const nameInput = document.querySelector("#nameInput");
    const greeting = document.querySelector("#greeting");
    const btn = document.querySelector("#btn");
    const scrollBox = document.querySelector("#scrollBox");
    const scrollMsg = document.querySelector("#scrollMsg");
    const projectList = document.querySelector("#projectList");
    const toggleSkillsBtn = document.querySelector("#toggleSkillsBtn");
    const skillsSection = document.querySelector("#skills");
    const projectContainer = document.querySelector("#projectContainer");
    const projectSearch = document.querySelector("#projectSearch");
    const themeBtn = document.querySelector("#themeBtn");
    const themeStyle = document.querySelector("#themeStyle");

// 4. Working with data (arrays and objects)
    const projects = [
        { title: "Сайт портфоліо", description: "Особистий сайт для демонстрації навичок та проєктів.", url: "https://github.com/Polinaluna1" },
        { title: "Галерея зображень", description: "Веб-галерея з фільтрами та анімаціями.", url: "https://github.com/Polinaluna1" },
        { title: "ToDo App", description: "Проста веб-застосунок для планування завдань.", url: "https://github.com/Polinaluna1" },
        { title: "Міні-гра на JS", description: "Інтерактивна гра для розваги та навчання.", url: "https://github.com/Polinaluna1" }
    ];

    function applyTheme() {
        if (!themeStyle) return;
        themeStyle.setAttribute("href", state.theme === "light" ? "css/style1.css" : "css/style.css");
        localStorage.setItem("theme", themeStyle.getAttribute("href"));
    }

    function loadSettings() {
        applyTheme();
    }
  // 2. Handling user event
    function bindEvents() {
    
        nameInput?.addEventListener("input", () => {
            const val = nameInput.value.trim();
            // 3. Dynamic DOM update
            greeting.innerHTML = val ? `Привіт, <strong>${val}</strong>! 🎉` : "";
        });

     
        btn?.addEventListener("click", () => {
            const val = nameInput.value.trim();
            alert(val ? `Вітаємо на сайті, ${val}! 🎉` : "Вітаємо на сайті!");
        });

  
        toggleSkillsBtn?.addEventListener("click", () => {
            skillsSection?.classList.toggle("hidden");
        });

     
        scrollBox?.addEventListener("scroll", () => {
            const maxScroll = scrollBox.scrollHeight - scrollBox.clientHeight;
            if (maxScroll <= 0) { 
                scrollMsg.textContent = ""; 
                return; 
            }
            // 3. Dynamic DOM update
            const percent = Math.round((scrollBox.scrollTop / maxScroll) * 100);
            scrollMsg.textContent = `Прокручено: ${percent}%`;
        });

      
        themeBtn?.addEventListener("click", () => {
             // 5. Interface state management
            state.theme = state.theme === "light" ? "dark" : "light";
            applyTheme();
        });

        projectSearch?.addEventListener("input", (e) => {
             // 5. Interface state management
            state.searchQuery = e.target.value;
            renderProjects();
        });

        if (projectList) {
            const skills = ["Сайт портфоліо", "Галерея зображень", "ToDo App", "Міні-гра на JS"];
            skills.forEach(skill => {
                const li = document.createElement("li");
                li.textContent = skill;
                li.classList.add("skill-item");
                projectList.appendChild(li);
                li.addEventListener("click", () => li.classList.toggle("highlight"));
            });
        }
    }

    // 3. Dynamic DOM update + 4. Using project data
    function renderProjects() {
        if (!projectContainer) return;
        projectContainer.innerHTML = "";
        const filtered = projects.filter(p =>
            p.title.toLowerCase().includes(state.searchQuery.toLowerCase())
        );
        if (filtered.length === 0) {
            projectContainer.innerHTML = "<p>Проєкти не знайдені</p>";
            return;
        }
        filtered.forEach(proj => {
            const div = document.createElement("div");
            div.classList.add("project-item");
            div.innerHTML = `
                <h3>${proj.title}</h3>
                <p>${proj.description}</p>
               <a href="${proj.url}" target="_blank" class="btn-view">Переглянути →</a>

            `;
            projectContainer.appendChild(div);
        });
    }

    loadSettings();
    bindEvents();
    renderProjects();
}