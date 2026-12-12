
const express = require('express');
const router = express.Router();

const projects = [];
let nextProjectId = 1;

const allowedStatuses = [
    'planned',
    'in_progress',
    'completed'
];

function validateProjectData(name, description, status) {
    if (typeof name !== 'string' || typeof description !== 'string' || typeof status !== 'string') {
        return false;
    }

    const cleanName = name.trim();
    const cleanDescription = description.trim();

    return cleanName && cleanDescription && cleanName.length <= 100 && cleanDescription.length <= 1000 && allowedStatuses.includes(status);
}

function findProjectIndex(id, res) {
    const projectID = Number(id);

    if (!Number.isInteger(projectID) || projectID <= 0) {
        res.status(400).json({
            error: 'Project ID is invalid'
        });

        return -1;
    }

    const projectIndex = projects.findIndex(
        (project) => project.id === projectID
    );

    if (projectIndex === -1) {
        res.status(404).json({
            error: 'Project not found'
        });

        return -1;
    }

    return projectIndex;
}

router.get('/', (req, res) => {
    res.json(
        projects
    );
});

router.post('/', (req, res) => {
    let { name, description } = req.body || {};

    if (!validateProjectData(name, description, 'in_progress')) {
        return res.status(400).json({
            error: 'Invalid project data'
        });
    }

    name = name.trim();
    description = description.trim();

    const project = {
        id: nextProjectId++,
        name,
        description,
        status: 'in_progress'
    };

    projects.push(project);

    res.status(201).json(
        project
    );
});

router.get('/:id', (req, res) => {
    const projectIndex = findProjectIndex(req.params.id, res);

    if (projectIndex === -1) {
        return;
    }

    res.json(
        projects[projectIndex]
    );
});

router.delete('/:id', (req, res) => {
    const projectIndex = findProjectIndex(req.params.id, res);

    if (projectIndex === -1) {
        return;
    }

    projects.splice(projectIndex, 1);

    res.status(200).json({
        message: 'Project deleted successfully'
    });
});

router.put('/:id', (req, res) => {
    const projectIndex = findProjectIndex(req.params.id, res);

    if (projectIndex === -1) {
        return;
    }

    let { name, description, status } = req.body || {};

    if (!validateProjectData(name, description, status)) {
        return res.status(400).json({
            error: 'Invalid project data'
        });
    }

    name = name.trim();
    description = description.trim();

    const updatedProject = {
        id: projects[projectIndex].id,
        name,
        description,
        status
    };

    projects[projectIndex] = updatedProject;

    res.status(200).json(
        updatedProject
    );
});

module.exports = router;
