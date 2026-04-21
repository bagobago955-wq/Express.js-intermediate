const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

// Mock Database
let projects = [
    {
        id: "1710000000000",
        name: "Prodify Ecosystem",
        startDate: "2025-12-01",
        endDate: "2026-03-01",
        duration: "3 Bulan",
        description: "All-in-one student productivity ecosystem featuring an Eisenhower Matrix, deadline tracker, and energy coin management.",
        technologies: ["Node Js", "React Js", "TypeScript"],
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80"
    }
];

// Helper
function getDuration(start, end) {
    let startDate = new Date(start);
    let endDate = new Date(end);
    let diffDays = Math.ceil(Math.abs(endDate - startDate) / (1000 * 60 * 60 * 24));
    let diffMonths = Math.floor(diffDays / 30);
    return diffMonths > 0 ? `${diffMonths} Bulan` : `${diffDays} Hari`;
}

// 1. ROUTE: Home & Contact
app.get('/', (req, res) => res.render('index'));
app.get('/contact', (req, res) => res.render('contact'));

// 2. ROUTE: GET List Project (Read)
app.get('/my-project', (req, res) => {
    res.render('my-project', { projects });
});

// 3. ROUTE: POST Add Project (Create)
app.post('/my-project', (req, res) => {
    const { projectName, startDate, endDate, description, technologies } = req.body;
    
    // Validasi checkbox
    let techArray = [];
    if (technologies) {
        techArray = Array.isArray(technologies) ? technologies : [technologies];
    }

    const newProject = {
        id: Date.now().toString(),
        name: projectName,
        startDate,
        endDate,
        duration: getDuration(startDate, endDate),
        description,
        technologies: techArray,
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80" // Dummy image
    };

    projects.unshift(newProject);
    res.redirect('/my-project');
});

// 4. ROUTE: GET Project Detail
app.get('/project/:id', (req, res) => {
    const { id } = req.params;
    const project = projects.find(p => p.id === id);

    if (!project) {
        return res.status(404).send("Project tidak ditemukan");
    }

    res.render('project-detail', { project });
});

// 5. ROUTE: POST Delete Project (Delete)
app.post('/delete-project/:id', (req, res) => {
    const { id } = req.params;
    projects = projects.filter(p => p.id !== id);

    res.redirect('/my-project');
});

app.listen(port, () => console.log(`Server berjalan di http://localhost:${port}`));