# DevBoard

**A centralized project management and development monitoring platform.**

DevBoard is a development-focused platform designed to help developers and teams organize projects, manage development workflows, and monitor project activity from a single dashboard.

The long-term goal is to create a unified workspace combining project management, backend services, data analytics, and development insights.

## Features

### Project Management
- Create and manage development projects.
- Retrieve individual projects or the complete project list.
- Update project information and status.
- Delete projects.
- Validate project data.

### Backend API
- RESTful API built with Node.js and Express.
- Dedicated route handling.
- JSON request and response handling.
- HTTP status codes and error responses.

### Planned Features
- Interactive project dashboard.
- User authentication and authorization.
- Task management.
- Project analytics and statistics.
- Python-based data processing.
- Team collaboration.

## Tech Stack

| Component | Technology |
|---|---|
| Backend | Node.js |
| Backend Framework | Express.js |
| Database | SQLite |
| Database Driver | better-sqlite3 |
| Frontend | React (planned) |
| Data Processing | Python, NumPy, Pandas |
| Communication | REST API, JSON |

The technology stack may evolve as the project develops.

## API Endpoints

The backend currently implements the following project endpoints locally:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API availability |
| GET | `/api/projects` | Retrieve all projects |
| GET | `/api/projects/:id` | Retrieve a project |
| POST | `/api/projects` | Create a project |
| PUT | `/api/projects/:id` | Update a project |
| DELETE | `/api/projects/:id` | Delete a project |

### Project Data Model

Each project contains:

| Field | Type | Description |
|---|---|---|
| id | Integer | Unique project identifier |
| name | String | Project name |
| description | String | Project description |
| status | String | Current project status |

Supported project statuses:

- `planned`
- `in_progress`
- `completed`

New projects default to `in_progress`.

## Development Status

DevBoard is currently under active development.

### Completed Locally
- [x] Initial Node.js setup
- [x] Express server configuration
- [x] Health check endpoint
- [x] Projects API
- [x] Project creation
- [x] Project retrieval
- [x] Project updating
- [x] Project deletion
- [x] Basic request validation
- [x] Initial SQLite connection
- [x] Projects database table creation

### In Progress
- [ ] Migrate project CRUD operations to SQLite
- [ ] Complete database integration
- [ ] Improve error handling
- [ ] Add automated API tests

### Planned
- [ ] User authentication
- [ ] Task management
- [ ] React frontend
- [ ] Dashboard implementation
- [ ] Python data processing service
- [ ] Project analytics
- [ ] Team collaboration

*Note: The locally completed backend features will become available in this repository as their source files are committed and pushed.*

## Project Goals

The main objectives of DevBoard are:

1. Build a maintainable and scalable application architecture.
2. Develop a reliable REST API.
3. Implement persistent database storage.
4. Create an intuitive project management dashboard.
5. Integrate Python-based data processing and analytics.
6. Build a platform that supports collaborative development workflows.

## License

No license has been selected yet.
