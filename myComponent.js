// ==========================================
// 1. THE NEW RESOURCES DATABASE
// Replace the URLs with your actual Google Drive links!
// ==========================================
const resourcesData = [
    // --- Revit ---
    { title: "Link Villa Structural Model", tool: "Revit", project: "Link Villa", type: "3D Model (.rvt)", icon: "picture/Skills/autodesk-revit.png", url: "#link-to-drive" },
    { title: "Twin Villa Framing Setup", tool: "Revit", project: "Twin Villa", type: "3D Model (.rvt)", icon: "picture/Skills/autodesk-revit.png", url: "#link-to-drive" },
    { title: "Queen Villa Structural Model", tool: "Revit", project: "Queen Villa", type: "3D Model (.rvt)", icon: "picture/Skills/autodesk-revit.png", url: "#link-to-drive" },
    { title: "Standard Structural Columns Family", tool: "Revit", project: "General", type: "Revit Family (.rfa)", icon: "picture/Skills/autodesk-revit.png", url: "#link-to-drive" },

    // --- AutoCAD ---
    { title: "Link Villa Shop Drawings", tool: "AutoCAD", project: "Link Villa", type: "CAD Drawing (.dwg)", icon: "picture/Skills/autodesk-autocad.png", url: "#link-to-drive" },
    { title: "Twin Villa Shop Drawings", tool: "AutoCAD", project: "Twin Villa", type: "CAD Drawing (.dwg)", icon: "picture/Skills/autodesk-autocad.png", url: "#link-to-drive" },
    { title: "Shop House Grand Drawings", tool: "AutoCAD", project: "Shop House Grand", type: "CAD Drawing (.dwg)", icon: "picture/Skills/autodesk-autocad.png", url: "#link-to-drive" },
    { title: "Queen Villa Detailing", tool: "AutoCAD", project: "Queen Villa", type: "CAD Drawing (.dwg)", icon: "picture/Skills/autodesk-autocad.png", url: "#link-to-drive" },
    { title: "Standard Rebar Detailing Blocks", tool: "AutoCAD", project: "General", type: "CAD Block (.dwg)", icon: "picture/Skills/autodesk-autocad.png", url: "#link-to-drive" },

    // --- Navisworks ---
    { title: "Multi-discipline Clash Report", tool: "Navisworks", project: "General", type: "Navisworks (.nwd)", icon: "picture/Skills/autodesk-navisworks.png", url: "#link-to-drive" },

    // --- RSA ---
    { title: "Link Villa Framing Analysis", tool: "RSA", project: "Link Villa", type: "Analysis File (.rtd)", icon: "picture/Skills/autodesk-rsa.png", url: "#link-to-drive" },
    { title: "Twin Villa Load Simulation", tool: "RSA", project: "Twin Villa", type: "Analysis File (.rtd)", icon: "picture/Skills/autodesk-rsa.png", url: "#link-to-drive" },
    { title: "Queen Villa Load Simulation", tool: "RSA", project: "Queen Villa", type: "Analysis File (.rtd)", icon: "picture/Skills/autodesk-rsa.png", url: "#link-to-drive" },

    // --- Inventor ---
    { title: "Custom Formwork Model", tool: "Inventor", project: "General", type: "3D Part (.ipt)", icon: "picture/Skills/inventor.png", url: "#link-to-drive" },

    // --- Dynamo ---
    { title: "Automated Rebar Tagging Script", tool: "Dynamo", project: "General", type: "Script (.dyn)", icon: "picture/Skills/dynamo.png", url: "#link-to-drive" },

    // --- ETAB ---
    { title: "Concrete Frame Analysis", tool: "ETAB", project: "General", type: "ETABS Model (.edb)", icon: "picture/Skills/ETAB.png", url: "#link-to-drive" },

    // --- Mathcad Prime & Mathcad15 ---
    { title: "Link Villa Base Calculations", tool: "Mathcad Prime", project: "Link Villa", type: "Mathcad File (.mcdx)", icon: "picture/Skills/mathcad-prime.png", url: "#link-to-drive" },
    { title: "Twin Villa Base Calculations", tool: "Mathcad Prime", project: "Twin Villa", type: "Mathcad File (.mcdx)", icon: "picture/Skills/mathcad-prime.png", url: "#link-to-drive" },
    { title: "Queen Villa Base Calculations", tool: "Mathcad Prime", project: "Queen Villa", type: "Mathcad File (.mcdx)", icon: "picture/Skills/mathcad-prime.png", url: "#link-to-drive" },
    { title: "Wind Load Hand Calculations", tool: "Mathcad Prime", project: "General", type: "Mathcad File (.mcdx)", icon: "picture/Skills/mathcad-prime.png", url: "#link-to-drive" },
    { title: "Legacy Beam Design Checks", tool: "Mathcad15", project: "General", type: "Mathcad File (.mcd)", icon: "picture/Skills/mathcad15.png", url: "#link-to-drive" },

    // --- Microsoft Office Suite ---
    { title: "QA/QC Manual Drafting", tool: "MS Word", project: "General", type: "Document (.docx)", icon: "picture/Skills/microsoftword.png", url: "#link-to-drive" },
    
    { title: "Link Villa Load Calculation Table", tool: "MS Excel", project: "Link Villa", type: "Spreadsheet (.xlsx)", icon: "picture/Skills/microsoftexcel.png", url: "#link-to-drive" },
    { title: "Twin Villa Load Calculation Table", tool: "MS Excel", project: "Twin Villa", type: "Spreadsheet (.xlsx)", icon: "picture/Skills/microsoftexcel.png", url: "#link-to-drive" },
    { title: "Shop House Grand Material List", tool: "MS Excel", project: "Shop House Grand", type: "Spreadsheet (.xlsx)", icon: "picture/Skills/microsoftexcel.png", url: "#link-to-drive" },
    { title: "Queen Villa Load Calculation Table", tool: "MS Excel", project: "Queen Villa", type: "Spreadsheet (.xlsx)", icon: "picture/Skills/microsoftexcel.png", url: "#link-to-drive" },
    { title: "Concrete Mix Design Tracker", tool: "MS Excel", project: "General", type: "Template (.xlsx)", icon: "picture/Skills/microsoftexcel.png", url: "#link-to-drive" },

    { title: "Project Status Presentation", tool: "MS Powerpoint", project: "General", type: "Presentation (.pptx)", icon: "picture/Skills/microsoftpowerpoint.png", url: "#link-to-drive" },
    { title: "Construction Phase Planning", tool: "MS Project", project: "General", type: "Schedule (.mpp)", icon: "picture/Skills/microsoftproject.png", url: "#link-to-drive" },

    // --- Web Dev & Programming ---
    { title: "Portfolio Semantic Structure", tool: "HTML5", project: "General", type: "Source Code (.html)", icon: "picture/Skills/html.png", url: "#link-to-drive" },
    { title: "Portfolio Custom Styling", tool: "CSS3", project: "General", type: "Stylesheet (.css)", icon: "picture/Skills/css.png", url: "#link-to-drive" },
    { title: "Automated File Renamer", tool: "Python", project: "General", type: "Script (.py)", icon: "picture/Skills/python.png", url: "#link-to-drive" },
    { title: "Console Calculator App", tool: "Java", project: "General", type: "Source Code (.java)", icon: "https://img.icons8.com/color/48/000000/java-coffee-cup-logo--v1.png", url: "#link-to-drive" },
    
    // --- 3D & Others ---
    { title: "Architectural Concept Render", tool: "Blender", project: "General", type: "3D Scene (.blend)", icon: "picture/Skills/blender.png", url: "#link-to-drive" }
];


// ==========================================
// 2. PROJECT DATA (Synced alt tags with skill names)
// ==========================================
const projectsData = {
    'linkVilla': {
        title: "Link Villa",
        headerBg: "bg-gray-400/80",
        location: "Choam Chao, Porsenchey, Phnom Penh",
        status: "Under Construction",
        startDate: "June 2025",
        description: `This link villa has a <span class="font-bold">modern three-story design</span> with a stylish <span class="font-bold">white-and-gray exterior</span>. It features <span class="font-bold">4 bedrooms and 5 bathrooms</span>. The building has a <span class="font-bold">semi-attached layout</span>.`,
        img1: "picture/Projects/lv-str.png",
        img2: "picture/Projects/lv-render.png",
        responsibilities: [
            { title: "Structural Framing Analysis", items: ["Load Calculation Table", "Modeling Structure Framing on RSA", "Reanalysis framing and panel due to reduce material cost."] },
            { title: "Modeler", items: ["Model Structure by using Autodesk Revit.", "Coordination structure with Architect and MEP."] },
            { title: "Shop Drawing", items: ["Create Construction drawing (shop drawing)", "Material Standard for structure material."] },
            { title: "Site Spot Check", items: ["Spot check issues on site", "Tracking progress and support site team."] }
        ],
        programs: [
            { alt: "Revit", src: "picture/Skills/autodesk-revit.png" },
            { alt: "AutoCAD", src: "picture/Skills/autodesk-autocad.png" },
            { alt: "RSA", src: "picture/Skills/autodesk-rsa.png" },
            { alt: "MS Excel", src: "picture/Skills/microsoftexcel.png" },
            { alt: "Mathcad Prime", src: "picture/Skills/mathcad-prime.png" }
        ],
        viewMoreBtnBg: "bg-gray-500/80 hover:bg-gray-600", 
        href:"https://drive.google.com/file/d/1Icvhkar1zypJAyLtEEtncx-aCU3qm_re/view?usp=sharing",
    },
    'twinVilla': {
        title: "Twin Villa",
        headerBg: "bg-amber-600/80",
        location: "Choam Chao, Porsenchey, Phnom Penh",
        status: "Under Construction",
        startDate: "June 2025",
        description: `This twin villa has a <span class="font-bold">modern three-story design</span> with a <span class="font-bold">warm orange and white exterior</span>.`,
        img1: "picture/Projects/tw-str.png",
        img2: "picture/Projects/tw-render.png",
        responsibilities: [
            { title: "Structural Framing Analysis", items: ["Load Calculation Table", "Modeling Structure Framing on RSA"] },
            { title: "Modeler", items: ["Model Structure by using Autodesk Revit."] }
        ],
        programs: [
            { alt: "Revit", src: "picture/Skills/autodesk-revit.png" },
            { alt: "AutoCAD", src: "picture/Skills/autodesk-autocad.png" },
            { alt: "RSA", src: "picture/Skills/autodesk-rsa.png" },
            { alt: "MS Excel", src: "picture/Skills/microsoftexcel.png" },
            { alt: "Mathcad Prime", src: "picture/Skills/mathcad-prime.png" }
        ],
        viewMoreBtnBg: "bg-amber-600/80 hover:bg-amber-700",
        href: "https://drive.google.com/file/d/1Icvhkar1zypJAyLtEEtncx-aCU3qm_re/view?usp=sharing",
    },
    'shopHouse': {
        title: "Shop House Grand",
        headerBg: "bg-amber-600/80",
        location: "Choam Chao, Porsenchey, Phnom Penh",
        status: "Under Construction",
        startDate: "2025",
        description: `This shophouse grand has a <span class="font-bold">classic three-story design</span> with a bright <span class="font-bold">yellow and white facade</span>.`,
        img1: "picture/Projects/shg-str.png",
        img2: "picture/Projects/shg-render.png",
        responsibilities: [
            { title: "Modeler", items: ["Model Structure by using Autodesk Revit."] },
            { title: "Shop Drawing", items: ["Create Construction drawing (shop drawing)"] }
        ],
        programs: [
            { alt: "AutoCAD", src: "picture/Skills/autodesk-autocad.png" },
            { alt: "MS Excel", src: "picture/Skills/microsoftexcel.png" }
        ],
        viewMoreBtnBg: "bg-amber-600/80 hover:bg-amber-700",
        href: "https://drive.google.com/file/d/1Icvhkar1zypJAyLtEEtncx-aCU3qm_re/view?usp=sharing",
    },
    'queenVilla': {
        title: "Queen Villa",
        headerBg: "bg-amber-600/80",
        location: "Choam Chao, Porsenchey, Phnom Penh",
        status: "Under Construction",
        startDate: "June 2025",
        description: `This Queen villa has a <span class="font-bold">modern three-story design</span> with a <span class="font-bold">warm orange and white exterior</span>.`,
        img1: "picture/Projects/qv-str.png",
        img2: "picture/Projects/qv-render.png",
        responsibilities: [
            { title: "Structural Framing Analysis", items: ["Load Calculation Table"] },
            { title: "Modeler", items: ["Model Structure by using Autodesk Revit."] }
        ],
        programs: [
            { alt: "Revit", src: "picture/Skills/autodesk-revit.png" },
            { alt: "AutoCAD", src: "picture/Skills/autodesk-autocad.png" },
            { alt: "RSA", src: "picture/Skills/autodesk-rsa.png" },
            { alt: "MS Excel", src: "picture/Skills/microsoftexcel.png" },
            { alt: "Mathcad Prime", src: "picture/Skills/mathcad-prime.png" }
        ],
        viewMoreBtnBg: "bg-amber-600/80 hover:bg-amber-700",
        href: "https://drive.google.com/file/d/1Icvhkar1zypJAyLtEEtncx-aCU3qm_re/view?usp=sharing",
    }
};


// ==========================================
// 3. PROJECT MODAL FUNCTION
// ==========================================
function showProjectModal(projectKey) {
    const project = projectsData[projectKey];
    if (!project) return;

    let respHTML = '';
    project.responsibilities.forEach(resp => {
        let itemsHTML = '';
        resp.items.forEach(item => {
            itemsHTML += `<li class="list-disc pl-6 space-y-1 mt-1">${item}</li>`;
        });
        respHTML += `
            <div>
                <span class="font-semibold">${resp.title}:</span>
                <ul class="list-disc pl-6 space-y-1 mt-1">${itemsHTML}</ul>
            </div>
        `;
    });

    let programsHTML = '';
    project.programs.forEach(prog => {
        programsHTML += `
            <img src="${prog.src}" 
                 alt="${prog.alt}" 
                 class="rounded w-12 h-12 object-contain p-1 bg-white/10 cursor-pointer hover:bg-white transition hover:scale-110" 
                 title="Click to view ${prog.alt} resources for ${project.title}"
                 onclick="openResourceLibrary('${prog.alt}', '${project.title}')">
        `;
    });

    const modalBodyHTML = `
        <div class="flex justify-center mb-6">
            <div class="inline-block ${project.headerBg} text-white py-3 px-10 rounded-full shadow-lg">
                <h1 class="text-3xl font-bold">${project.title}</h1>
            </div>
        </div>

        <div class="text-center text-gray-700 mb-6">
            <p>Location: <span class="font-semibold">${project.location}</span></p>
            <p>Status: <span class="font-semibold">${project.status}</span></p>
            <p>Construction start at <span class="font-semibold">${project.startDate}</span></p>
        </div>

        <div class="max-w-3xl mx-auto text-center mb-8">
            <h3 class="text-xl font-bold text-gray-800 mb-2">PROJECT DESCRIPTION</h3>
            <p class="text-gray-700 leading-relaxed">${project.description}</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-start mb-8">
            <div class="detail-card rounded-2xl shadow-lg p-2">
                <img src="${project.img1}" alt="${project.title} Structure" class="w-full h-auto object-cover rounded-lg">
            </div>
            <div class="detail-card rounded-2xl shadow-lg p-2">
                <img src="${project.img2}" alt="${project.title} Render" class="w-full h-auto object-cover rounded-lg">
            </div>
        </div>

        <div class="key-resp-card rounded-2xl shadow-inner p-6 max-w-5xl mx-auto">
            <h3 class="text-xl font-bold text-gray-800 mb-4 text-center">KEY RESPONSIBILITY</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 text-gray-700">
                ${respHTML}
            </div>
        </div>

        <div class="flex flex-col md:flex-row justify-between items-center mt-8 gap-6">
            <div class="flex flex-col items-center">
                <span class="text-xs text-blue-600 font-bold mb-1 uppercase tracking-wider">Click icons to view files</span>
                <div class="flex gap-2 p-2 border-2 border-green-500 rounded-lg bg-green-50">
                    ${programsHTML}
                </div>
            </div>
            <a href="${project.href || '#'}" target="_blank" class="${project.viewMoreBtnBg} text-white py-3 px-8 rounded-lg shadow-md transition-colors inline-block text-center hover:text-white">
                View More Resources
            </a>
        </div>
        `;

    $('#project-modal-body').html(modalBodyHTML);
    $('#project-modal').fadeIn(300);
    $('body').css('overflow', 'hidden'); 
}

function closeProjectModal() {
    $('#project-modal').fadeOut(300, function() {
        $('#project-modal-body').empty(); 
    });
    $('body').css('overflow', 'auto'); 
}


// ==========================================
// 4. RESOURCE LIBRARY FUNCTIONS
// ==========================================
function openResourceLibrary(toolFilter = 'All', projectFilter = null) {
    let subtitleText = "";
    if (projectFilter) {
        subtitleText = `Filtered by Project: <span class="text-blue-600 font-bold">${projectFilter}</span>`;
    } else {
        subtitleText = `Showing all resources`;
    }
    $('#resource-library-subtitle').html(subtitleText);

    const uniqueTools = ['All', ...new Set(resourcesData.map(res => res.tool))];
    let filtersHTML = '';
    
    uniqueTools.forEach(tool => {
        const isActive = tool === toolFilter ? 'filter-btn-active' : 'bg-white text-gray-600 hover:bg-gray-100';
        const projectArg = projectFilter ? `'${projectFilter}'` : `null`;
        
        filtersHTML += `
            <button onclick="openResourceLibrary('${tool}', ${projectArg})" 
                    class="px-4 py-2 rounded-full border border-gray-300 font-semibold text-sm transition shadow-sm ${isActive}">
                ${tool}
            </button>
        `;
    });
    $('#resource-library-filters').html(filtersHTML);

    let filteredData = resourcesData;
    if (toolFilter !== 'All') {
        filteredData = filteredData.filter(res => res.tool === toolFilter);
    }
    if (projectFilter) {
        filteredData = filteredData.filter(res => res.project === projectFilter);
    }

    const $grid = $('#resource-library-grid');
    const $emptyState = $('#resource-empty-state');
    
    $grid.empty();
    
    if (filteredData.length === 0) {
        $emptyState.removeClass('hidden');
    } else {
        $emptyState.addClass('hidden');
        
        filteredData.forEach(res => {
            $grid.append(`
                <div class="resource-card bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden flex flex-col h-full">
                    <div class="p-5 flex-grow flex items-start gap-4">
                        <div class="w-16 h-16 shrink-0 bg-gray-50 rounded-lg p-2 flex items-center justify-center border border-gray-100">
                            <img src="${res.icon}" alt="${res.tool}" class="max-w-full max-h-full object-contain" onerror="this.src='https://placehold.co/48/E5E7EB/A1A1AA?text=File'">
                        </div>
                        <div>
                            <span class="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-md font-bold mb-2">${res.tool}</span>
                            <h3 class="text-lg font-bold text-gray-800 leading-tight">${res.title}</h3>
                            <p class="text-sm text-gray-500 mt-1"><i class="fas fa-tag mr-1"></i>${res.type}</p>
                            <p class="text-sm text-gray-500 mt-1"><i class="fas fa-building mr-1"></i>Project: ${res.project}</p>
                        </div>
                    </div>
                    <div class="bg-gray-50 p-4 border-t border-gray-100">
                        <a href="${res.url}" target="_blank" class="block w-full text-center bg-gray-800 hover:bg-gray-900 text-white font-bold py-2 rounded-lg transition shadow-sm">
                            <i class="fas fa-external-link-alt mr-2"></i> View File
                        </a>
                    </div>
                </div>
            `);
        });
    }

    $('#project-modal').fadeOut(200);
    $('#skill-modal').fadeOut(200);
    
    $('#resource-library-modal').fadeIn(300);
    $('body').css('overflow', 'hidden');
}

function closeResourceLibrary() {
    $('#resource-library-modal').fadeOut(300);
    $('body').css('overflow', 'auto');
}



// ==========================================
// 5. DOCUMENT READY (Initialization)
// ==========================================
$(document).ready(function () {
    
    // FULL 18 SKILLS RESTORED HERE
    const skillsData = [
        { name: "Revit", icon: "picture/Skills/autodesk-revit.png", proficiency: 80, creativity: 90,
          description: "Proficiency in Autodesk Revit for BIM modeling, focusing on structural drawing, documentation, and coordination. Experienced in creating complex structural models, families, and drawing sheets compliant with international standards.",
          projects: ["High-rise Residential Tower Structural Model (Self Growing Project)", "Residential Villa", "Custom Revit Family Development"]
        },
        { name: "AutoCAD", icon: "picture/Skills/autodesk-autocad.png", proficiency: 80, creativity: 90,
          description: "Highly skilled in 2D drafting and detailing using AutoCAD. Proficient in producing construction drawings, structural plans, and section details accurately and efficiently for QA/QC submission.",
          projects: ["Shop Drawing", "As-Built Drawing Documentation"]
        },
        { name: "Navisworks", icon: "picture/Skills/autodesk-navisworks.png", proficiency: 50, creativity: 50,
          description: "Foundational knowledge in Navisworks for model aggregation, clash detection, and project review. Capable of preparing models for 4D scheduling and generating coordinated project views.",
          projects: ["Multi-discipline Model Clash Detection Report", "4D Construction Simulation Preparation"]
        },
        { name: "RSA", icon: "picture/Skills/autodesk-rsa.png", proficiency: 80, creativity: 70,
          description: "Strong ability to use Autodesk Robot Structural Analysis (RSA) for advanced structural modeling and load analysis, including static, dynamic, and seismic analysis of various building types.",
          projects: ["Concrete Frame Structure", "Steel Truss Optimization Study"]
        },
        { name: "Inventor", icon: "picture/Skills/inventor.png", proficiency: 20, creativity: 70,
          description: "Basic experience in Autodesk Inventor for mechanical design and 3D part modeling, primarily focusing on civil engineering components and fixtures.",
          projects: ["Mechanical Fixture Design", "Custom Formwork Modeling"]
        },
        { name: "Dynamo", icon: "picture/Skills/dynamo.png", proficiency: 40, creativity: 40,
          description: "Basic skills in visual programming with Dynamo for automating repetitive BIM tasks, generating complex geometry, and integrating data flows between Revit and Excel, significantly boosting workflow efficiency.",
          projects: ["Automated Rebar Tagging Script", "Parametric Façade Generation Tool", "BIM Data Extraction and Reporting"]
        },
        { name: "ETAB", icon: "picture/Skills/ETAB.png", proficiency: 80, creativity: 70,
          description: "Experienced in structural analysis and design using CSI ETABS for concrete and steel buildings, including gravity and lateral load analysis.",
          projects: ["Concrete Frame Structure", "Steel Truss Optimization Study"]
        },
        { name: "Mathcad Prime", icon: "picture/Skills/mathcad-prime.png", proficiency: 80, creativity: 80,
          description: "Used Mathcad Prime for engineering calculations, technical documentation, and unit management, ensuring traceable and verifiable design documentation.",
          projects: ["Automative Wind Load Calculation", "Manual Beam, Column, Slab Design Check Calculations"]
        },
        { name: "Mathcad15", icon: "picture/Skills/mathcad15.png", proficiency: 50, creativity: 80,
          description: "Used Mathcad 15 for legacy engineering calculations and maintaining standard design checks across older templates.",
          projects: ["Automative Wind Load Calculation", "Manual Beam, Column, Slab Design Check Calculations"]
        },
        { name: "MS Word", icon: "picture/Skills/microsoftword.png", proficiency: 90, creativity: 100,
          description: "Proficient in generating professional technical reports, proposals, and project documentation with complex formatting and cross-references.",
          projects: ["QA/QC Manual Drafting", "Monthly Progress Reports"]
        },
        { name: "MS Excel", icon: "picture/Skills/microsoftexcel.png", proficiency: 90, creativity: 100,
          description: "Custom formula creation, and template development for engineering design checks, material tracking, and cost estimations.",
          projects: ["Concrete Mix Design Spreadsheet", "Formwork Material Take-off"]
        },
        { name: "MS Powerpoint", icon: "picture/Skills/microsoftpowerpoint.png", proficiency: 90, creativity: 100,
          description: "Skilled in creating engaging presentations for project pitches, internal training sessions, and design review meetings.",
          projects: ["Project Status Presentations", "Safety Training Slides"]
        },
        { name: "MS Project", icon: "picture/Skills/microsoftproject.png", proficiency: 75, creativity: 75,
          description: "Basic knowledge of Microsoft Project for construction scheduling, task dependency, and resource management planning.",
          projects: ["Construction Phase Planning"]
        },
        { name: "HTML5", icon: "picture/Skills/html.png", proficiency: 20, creativity: 90,
          description: "Solid command of HTML5 for structuring web content, ensuring semantic correctness and accessibility. Highly experienced in building responsive, well-organized website layouts.",
          projects: ["Personal Portfolio Website (This Site)", "E-commerce Front-end Structure", "Responsive Landing Page Templates"]
        },
        { name: "CSS3", icon: "picture/Skills/css.png", proficiency: 20, creativity: 90,
          description: "Proficient in modern CSS3, including Flexbox, Grid, and Tailwind CSS framework for responsive and aesthetic web design. Skilled in creating custom animations and maintaining clean, scalable stylesheets.",
          projects: ["Custom Tailwind Components", "Responsive Portfolio Design", "CSS Animation Experiments"]
        },
        { name: "Python", icon: "picture/Skills/python.png", proficiency: 20, creativity: 90,
          description: "Familiar with Python for scripting, data processing, and basic web development tasks, often used for automating file processing in engineering contexts.",
          projects: ["Simple Data Scraping Script", "Automated File Renamer"]
        },
        { name: "Java", icon: "https://img.icons8.com/color/48/000000/java-coffee-cup-logo--v1.png", proficiency: 20, creativity: 90,
          description: "Introductory experience with Java programming for object-oriented concepts and basic application development, focused on foundational logic.",
          projects: ["Console-based Calculator App"]
        },
        { name: "Blender", icon: "picture/Skills/blender.png", proficiency: 20, creativity: 90,
          description: "Creative skills in 3D modeling and rendering using Blender for architectural visualization, concept modeling, and presentations of structural solutions.",
          projects: ["Architectural Concept Renderings", "Structural Connection Visualization"]
        }
    ];
    
    const skillsMap = skillsData.reduce((acc, skill) => { acc[skill.name] = skill; return acc; }, {});

    $('#menu-btn').click(function () {
        $('#mobile-menu').toggleClass('hidden');
        $(this).find('i').toggleClass('fa-bars fa-times');
    });

    $('#mobile-menu a').click(function() {
        $('#mobile-menu').addClass('hidden');
        $('#menu-btn').find('i').removeClass('fa-times').addClass('fa-bars');
    });

    $('.nav-link').on('click', function(e) {
        e.preventDefault();
        const targetId = $(this).attr('href');
        const target = $(targetId);
        if(target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - $('#header').outerHeight()
            }, 800);
        }
    });

    $(window).on('scroll', function() {
        let scrollPos = $(document).scrollTop();
        $('section').each(function() {
            let currLink = $(this);
            if (currLink.position().top - $(window).scrollTop() <= $('#header').outerHeight() + 50 && currLink.position().top + currLink.height() > $(window).scrollTop()) {
                $('.nav-link').removeClass('nav-active');
                $(`.nav-link[href="#${$(this).attr('id')}"]`).addClass('nav-active');
            }
        });
    });

    if ($(".typing-text").length) {
        new Typed(".typing-text", { strings: ["Structure Engineer", "Draftsman", "QA/QC Engineer"], loop: true, typeSpeed: 50, backSpeed: 25, backDelay: 500 });
    }
    if ($(".role-text").length) {
        new Typed(".role-text", { strings: ["Structure Engineer", "Draftsman", "QA/QC Engineer"], loop: true, typeSpeed: 50, backSpeed: 25, backDelay: 500 });
    }

    particlesJS('particles-js', {
        "particles": { "number": { "value": 80, "density": { "enable": true, "value_area": 800 } }, "color": { "value": "#a1a1aa" }, "shape": { "type": "star" }, "opacity": { "value": 0.5 }, "size": { "value": 3, "random": true }, "line_linked": { "enable": true, "distance": 150, "color": "#a1a1aa", "opacity": 0.4, "width": 1 }, "move": { "enable": true, "speed": 6, "direction": "none" } },
        "interactivity": { "detect_on": "canvas", "events": { "onhover": { "enable": true, "mode": "repulse" }, "onclick": { "enable": true, "mode": "push" }, "resize": true }, "modes": { "repulse": { "distance": 100 }, "push": { "particles_nb": 4 } } },
        "retina_detect": true
    });

    VanillaTilt.init(document.querySelectorAll(".home .tilt, .about .tilt"), { max: 25, speed: 400, glare: true, "max-glare": 0.5 });
    const sr = ScrollReveal({ origin: 'top', distance: '60px', duration: 2000, delay: 200 });
    sr.reveal('.home .text-3x1, .home .text-2xl, .about .md\\:w-2\\/3', {});
    sr.reveal('.home .inline-block, .about .md\\:w-1\\/3', { delay: 400 });

    let skillsHTML = '';
    skillsData.forEach(skill => {
        skillsHTML += `
            <div class="skill-card tilt" data-skill-name="${skill.name}">
                <div class="skill-card-content">
                    <div class="flex items-center h-full">
                        <div class="flex-shrink-0 mr-4 text-center w-1/3">
                            <div class="bg-gray-800 bg-opacity-50 p-2 rounded-lg inline-block">
                                <img src="${skill.icon}" alt="${skill.name}" class="h-12 w-12" onerror="this.src='https://placehold.co/48x48/718096/FFFFFF?text=${skill.name.substring(0,2)}'; this.onerror=null;"/>
                            </div>
                            <h3 class="mt-2 text-lg font-bold">${skill.name}</h3>
                        </div>
                        <div class="flex-grow space-y-2 w-2/3">
                            <div>
                                <h4 class="font-semibold text-md">Proficiency</h4>
                                <div class="skill-progress-bar mt-1"><div class="skill-progress" style="width: ${skill.proficiency}%;">${skill.proficiency}%</div></div>
                            </div>
                            <div>
                                <h4 class="font-semibold text-md">Creativity</h4>
                                <div class="skill-progress-bar mt-1"><div class="skill-progress" style="width: ${skill.creativity}%;">${skill.creativity}%</div></div>
                            </div>
                        </div>
                    </div>
                </div>
                <button class="view-details-btn" data-skill-name="${skill.name}">View Details</button>
            </div>
        `;
    });
    $('#skillsContainer').html(skillsHTML);
    VanillaTilt.init(document.querySelectorAll(".skills .tilt"), { max: 25, speed: 400, glare: true, "max-glare": 0.5 });
    sr.reveal('#skillsContainer .skill-card', { interval: 200 }); 

    const $skillModal = $('#skill-modal'); 
    $('#skillsContainer').on('click', '.skill-card, .view-details-btn', function() {
        const skillName = $(this).closest('.skill-card').data('skill-name');
        const skill = skillsMap[skillName];

        if (skill) {
            $('#modal-skill-name').text(skill.name);
            $('#modal-skill-icon').attr('src', skill.icon);
            $('#modal-skill-description').text(skill.description);
            $('#modal-skill-proficiency').css('width', skill.proficiency + '%').text(skill.proficiency + '%');
            $('#modal-skill-creativity').css('width', skill.creativity + '%').text(skill.creativity + '%');

            const $projectsList = $('#modal-skill-projects');
            $projectsList.empty();
            if (skill.projects && skill.projects.length > 0) {
                skill.projects.forEach(project => { $projectsList.append(`<li>${project}</li>`); });
                $('#modal-skill-projects-container').show();
            } else {
                $projectsList.append('<li>No specific projects listed for this skill yet.</li>');
                $('#modal-skill-projects-container').show();
            }

            // Update the "View Resources" button to pass the correct tool name!
            $('#modal-view-resources-button').attr('onclick', `openResourceLibrary('${skill.name}', null)`);

            $skillModal.fadeIn(300);
            $('body').css('overflow', 'hidden'); 
        }
    });

    $('#modal-close-btn, #modal-back-button').on('click', function() {
        $skillModal.fadeOut(300, function() { $('body').css('overflow', 'auto'); });
    });

    $('.project-modal-close-btn, .project-modal-back-btn').on('click', function() {
        closeProjectModal();
    });
});