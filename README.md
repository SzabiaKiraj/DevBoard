# DevBoard

**A centralized project management and development monitoring platform.**

DevBoard is a development-focused platform designed to help developers and teams organize projects, manage tasks, track progress, and analyze development activity.

The long-term vision is to build a unified workspace combining project management, backend services, and data analytics.

## Tech Stack

| Component | Technology |
|---|---|
| Runtime | Node.js |
| Backend | Express.js |
| Database | SQLite |
| Database Driver | better-sqlite3 |
| Frontend | React |
| Data Processing | Python |
| Data Analysis | NumPy, Pandas |
| Communication | REST API, JSON |

## Current Features

### Backend
- Express server configuration
- RESTful API architecture
- Health check endpoint
- Projects CRUD endpoints
- Project data validation
- HTTP status code handling

### Project Management
- Create projects
- Retrieve all projects
- Retrieve individual projects
- Update projects
- Delete projects
- Project status management

### Project Statuses
- `planned`
- `in_progress`
- `completed`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API availability |
| GET | `/api/projects` | Retrieve all projects |
| GET | `/api/projects/:id` | Retrieve a project |
| POST | `/api/projects` | Create a project |
| PUT | `/api/projects/:id` | Update a project |
| DELETE | `/api/projects/:id` | Delete a project |

## Database

The project uses SQLite through `better-sqlite3`.

The initial database structure includes a `projects` table.

| Column | Type | Description |
|---|---|---|
| id | INTEGER | Primary key, auto-increment |
| name | TEXT | Project name |
| description | TEXT | Project description |
| status | TEXT | Project status |

Database integration is currently in progress. The CRUD endpoints still need to be migrated from in-memory storage to SQLite.

## Development Roadmap

### Backend
- [x] Node.js project setup
- [x] Express server
- [x] Health check endpoint
- [x] Projects CRUD API
- [x] Basic input validation
- [x] Initial SQLite connection
- [x] Projects table creation
- [ ] Complete SQLite integration
- [ ] Centralized error handling
- [ ] Automated API testing

### Frontend
- [ ] React application setup
- [ ] Dashboard interface
- [ ] Project management interface
- [ ] Task management interface
- [ ] Backend API integration

### Data Processing
- [ ] Python service setup
- [ ] NumPy integration
- [ ] Pandas integration
- [ ] Project statistics
- [ ] Development analytics

### Additional Features
- [ ] User authentication
- [ ] Authorization and roles
- [ ] Team collaboration
- [ ] Advanced project monitoring

## Architecture

The planned architecture separates the application into three main components:

1. **Backend:** Handles API requests, business logic, authentication, and database operations.
2. **Frontend:** Provides the user interface for project and task management.
3. **Data Processing Service:** Handles statistical calculations, data analysis, and project analytics.

The components will communicate through well-defined interfaces, primarily REST APIs and JSON.

## Development Philosophy

DevBoard is being developed incrementally.

The primary focus is on:
- Maintainable code
- Clear separation of responsibilities
- Reliable data handling
- Scalable architecture
- Proper API design

## License

No license has been selected yet.
