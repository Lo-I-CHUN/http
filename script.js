// 簡單的互動邏輯
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. 導覽列捲動陰影 (維持原有功能)
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
            navbar.style.background = 'rgba(15, 23, 42, 0.95)'; // 捲動時增加背景濃度
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.background = 'rgba(15, 23, 42, 0.9)';
        }
    });

    // 2. 通用的平滑捲動邏輯 (適用於導覽列及 Hero 按鈕)
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // 取得導覽列高度，避免滾動後標題被導覽列擋住
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    console.log("Navigation with Smooth Scroll ready.");
});

const SKILLS = {
    "Programming": ["Verilog", "Python", "MATLAB", "C/C++"], //
    "AI / ML": ["PyTorch", "Computer Vision", "Image Dehazing", "U-Net"], //
    "Web": ["HTML5", "CSS3", "JavaScript (Vanilla)"],
    "Tools": ["VCS", "Verdi", "Innovus", "MPLAB", "Git"] //
};

const PROJECTS = [
    {
        title: "Sobel Filter & Line Buffer 硬體實作", //
        tagline: "基於 SRAM 控制的 512x512 影像邊緣檢測器", //
        description: "使用 Verilog 實作 Sobel 濾波器，包含 $128 \times 32$ SRAM 模組的資料打包與控制邏輯，解決 bit-width 匹配與多 SRAM 串接問題。", //
        tech: ["Verilog", "SRAM Control", "VCS", "Verdi"], //
        github: "https://github.com/jerry/sobel-filter-rtl",
        demo: "#",
        status: "Completed" //
    },
    {
        title: "UAV 高空影像去霧研究", //
        tagline: "結合物理模型與深度學習的遙測影像優化", //
        description: "研究高空大氣光對 UAV 影像的影響，對比傳統 Dark Channel Prior 與 DehazeFormer、U-Net 等模型在遙測影像上的去霧表現。", //
        tech: ["Python", "PyTorch", "U-Net", "Digital Image Processing"], //
        github: "https://github.com/jerry/uav-dehazing",
        demo: "#",
        status: "In Progress" //
    },
    {
        title: "Microchip SAM D21 驅動開發", //
        tagline: "SERCOM 與 SPI 通訊協定配置實作", //
        description: "在 MPLAB 環境下針對 SAMD21G17 進行底層開發，完成 PA16-PA19 等引腳的 SPI 功能配置與除錯。", //
        tech: ["C", "MPLAB", "SAM D21", "SPI"], //
        github: "https://github.com/jerry/samd21-spi-driver",
        demo: "#",
        status: "Completed" //
    }
];

const COURSES = [
    {
        name: "數位電路設計",
        semester: "2025 Fall",
        category: "IC Design", //
        link: "https://sea.cc.ntpu.edu.tw/pls/dev_stud/course_query.queryGuide?g_serial=U4343&g_year=114&g_term=2&show_info=part",
        skills: ["Verilog", "RTL Coding", "FSM Design"], //
        description: "掌握從邏輯閘層級到暫存器傳輸層級 (RTL) 的硬體描述技術。"
    },
    {
        name: "電腦視覺導論",
        semester: "2025 Spring",
        category: "Artificial Intelligence", //
        link: "#",
        skills: ["MATLAB", "Feature Extraction", "CNN"], //
        description: "學習基礎影像處理演算法與現代深度學習模型的視覺應用。" //
    },
    {
        name: "電腦組成架構",
        semester: "2024 Fall",
        category: "Computer Science",
        link: "#",
        skills: ["MIPS/RISC-V", "Pipeline", "Memory Hierarchy"],
        description: "深入了解處理器管線化設計與記憶體系統優化。"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    // 渲染技能
    const skillsContainer = document.getElementById('skills-container');
    Object.keys(SKILLS).forEach(category => {
        const tags = SKILLS[category].map(s => `<span class="tag">${s}</span>`).join('');
        skillsContainer.innerHTML += `
            <div class="skill-category">
                <h3>${category}</h3>
                <div class="skill-tags">${tags}</div>
            </div>`;
    });

    // 渲染專案
    const projectsContainer = document.getElementById('projects-container');
    PROJECTS.forEach(p => {
        const tags = p.tech.map(t => `<span class="tag">${t}</span>`).join('');
        projectsContainer.innerHTML += `
            <div class="card">
                <div class="meta"><span>${p.status}</span></div>
                <h3>${p.title}</h3>
                <p class="desc"><strong>${p.tagline}</strong><br>${p.desc}</p>
                <div class="skill-tags" style="margin-bottom:1rem">${tags}</div>
                <div class="card-links"><a href="${p.github}">GitHub</a></div>
            </div>`;
    });

    // 渲染課程
    const coursesContainer = document.getElementById('courses-container');
    
    // 除錯紀錄：如果沒找到容器，會在控制台顯示訊息
    if (!coursesContainer) {
        console.error("找不到 id='courses-container' 的元素，請檢查 index.html");
    } else {
        // 清空容器（防止重複渲染）
        coursesContainer.innerHTML = ''; 

        COURSES.forEach(c => {
            // 處理連結：如果有網址就加超連結，沒有就顯示純文字
            const titleHtml = (c.link && c.link !== "#") 
                ? `<a href="${c.link}" target="_blank" style="color: inherit; text-decoration: none;">${c.name} ↗</a>` 
                : c.name;

            coursesContainer.innerHTML += `
                <div class="card">
                    <div class="meta">
                        <span>${c.semester}</span>
                        <span>${c.cat}</span>
                    </div>
                    <h3>${titleHtml}</h3>
                    <p class="desc">${c.desc}</p>
                </div>`;
        });
        console.log("Courses 渲染成功！");
    }

    // 原有的 Scroll 邏輯...
});
