const express = require('express');
const router = express.Router();

const projects = [];
let nextProjectId = 1;

// GET all projects
router.get('/api/projects', (req, res) => {
    res.json(projects);
});

// POST create a project
router.post('/api/projects', (req, res) => {
    const { name, description } = req.body;

    if (!name || !description) {
        return res.status(400).json({
            error: 'Name and description are required',
        });
    }

    const project = {
        id: nextProjectId++,
        name,
        description,
        status: 'in_progress',
    };

    projects.push(project);

    res.status(201).json(project);
});


router.get('/api/projects/:id', (req, res) => {
    const { id } = req.params;
    const projectID = Number(id)


    if (Number.isNaN(projectID)) {
        return res.status(400).json({
            error: 'Project number is invalid',
        })
    }
    const project = projects.find((project) => project.id === projectID);

    if (!project) {
        return res.status(404).json({
            error: 'Project not found',
        })
    }

    res.json(project);

})



router.delete('/api/projects/:id', (req, res) => {
    const { id } = req.params;
    const projectID = Number(id)

    if (Number.isNaN(projectID)) {
        return res.status(400).json({
            error: 'Project ID is invalid',
        });
    }

    const projectIndex = projects.findIndex(
        (project) => project.id === projectID
    )

    if (projectIndex < 0) {
        return res.status(404).json({
            error: 'Project not found',
        })
    } else {
        projects.splice(projectIndex, 1)
        return res.status(200).json({
            message: 'Project deleted successfully',
        });
    }

})

router.put('/api/projects/:id', (req, res) => {
    const { id } = req.params;
    const projectID = Number(id);

    if (Number.isNaN(projectID)) {
        return res.status(400).json({
            error: 'Project ID is invalid',
        });
    }
    const projectIndex = projects.findIndex(
        (project) => project.id === projectID
    );
    if (projectIndex < 0) {
        return res.status(404).json({
            error: 'Project not found',
        });
    }
    const { name, description, status } = req.body;
    if (!name || !description || !status) {
        return res.status(400).json({
            error: 'Name, description and status are required',
        });
    }
    const updatedProject = {
        id: projectID,
        name,
        description,
        status,
    };
    projects[projectIndex] = updatedProject;


    res.status(200).json(updatedProject);
});



module.exports = router;
