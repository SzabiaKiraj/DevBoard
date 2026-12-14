
const express = require('express');
const router = express.Router();

const db = require('../database/database');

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

    return Boolean(cleanName && cleanDescription && cleanName.length <= 100 && cleanDescription.length <= 1000 && allowedStatuses.includes(status));
}

function findProject(id, res) {
    const projectID = Number(id);

    if (!Number.isInteger(projectID) || projectID <= 0) {
        res.status(400).json({
            error: 'Project ID is invalid'
        });

        return null;
    }

    const project = db.prepare('SELECT * FROM projects WHERE id = ?').get(projectID);

    if (!project) {
        res.status(404).json({
            error: 'Project not found'
        });

        return null;
    }

    return project;
}

router.get('/', (req, res) => {
    const projects = db.prepare('SELECT * FROM projects').all();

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

    const result = db.prepare('INSERT INTO projects (name, description, status) VALUES (?, ?, ?)').run(
        name,
        description,
        'in_progress'
    );

    const project = db.prepare('SELECT * FROM projects WHERE id = ?').get(result.lastInsertRowid);

    res.status(201).json(
        project
    );
});

router.get('/:id', (req, res) => {
    const project = findProject(req.params.id, res);

    if (!project) {
        return;
    }

    res.json(
        project
    );
});

router.delete('/:id', (req, res) => {
    const project = findProject(req.params.id, res);

    if (!project) {
        return;
    }

    db.prepare('DELETE FROM projects WHERE id = ?').run(project.id);

    res.status(200).json({
        message: 'Project deleted successfully'
    });
});

router.put('/:id', (req, res) => {
    const project = findProject(req.params.id, res);

    if (!project) {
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

    db.prepare('UPDATE projects SET name = ?, description = ?, status = ? WHERE id = ?').run(
        name,
        description,
        status,
        project.id
    );

    const updatedProject = db.prepare('SELECT * FROM projects WHERE id = ?').get(project.id);

    res.status(200).json(
        updatedProject
    );
});

module.exports = router;
