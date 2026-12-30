# FSD_Sem-3rd

Full Stack Development (Semester 3) lab exercises, experiments (1–10), and assignments.

**Author:** Mohit Kumar  
**Roll No:** `2500321540102`  
**Program / Section:** B.Tech CSE-DS (Sec C)  
**College:** ABES Engineering College  
**GitHub:** [https://github.com/mohitkumar188](https://github.com/mohitkumar188)  
**Repository:** [https://github.com/mohitkumar188/FSD_Sem-3rd](https://github.com/mohitkumar188/FSD_Sem-3rd)

---

## Repository Index

### `Experiments/`

| Item | Path | Description |
| --- | --- | --- |
| Experiment 1 | `Experiments/Experiment-1/` | Node.js `EventEmitter` custom/DOM-like events and event loop execution order |
| Experiment 2 | `Experiments/Experiment-2/` | Node.js `fs` module demos (Sync, Async, Promises) |
| Experiment 3 | `Experiments/Experiment-3/` | Basic Node.js `http` server |
| Experiment 4 | `Experiments/Experiment-4/` | Express + GraphQL API (`/graphql`) |
| Experiment 5 | `Experiments/Experiment-5/` | Node.js `http` CRUD server (`/data`) |
| Experiment 6 | `Experiments/Experiment-6/` | Express multi-page static website (`home.html`, `about.html`, `contact.html`) |
| Experiment 7 | `Experiments/Experiment-7/` | `mongosh` script to create `studentDB.students` |
| Experiment 8 | `Experiments/Experiment-8/` | `mongosh` CRUD operations on `studentDB.students` |
| Experiment 9 | `Experiments/Experiment-9/` | Express + Mongoose Student REST API |
| **Experiment 10 (NexusClubCollege)** | `Experiments/Experiment-10/` | **College Club Event Management Web Application** built using HTML, CSS, JavaScript, and Node.js. Runs locally without MongoDB or cloud deployment. |

---

## Deliberately Excluded Files

The following artifacts are intentionally excluded from this repository:

- `node_modules/` directories across all subprojects
- Temporary runner files (e.g., `tempCodeRunnerFile.js`)

---

## Local Setup

Install dependencies inside the individual subproject you want to run rather than at the repository root.

### Standalone Experiments

```bash
# Example: Experiment 4, 6, or 9
cd "Experiments/Experiment-9"
npm install
node server.js

For MongoDB shell scripts (Experiment-7 and Experiment-8), run with mongosh:
mongosh --file "Experiments/Experiment-8/exp8.js"



Experiment 10 — NexusClubCollege (Experiments/Experiment-10)

1-Navigate to the project folder:

Bash
cd "Experiments/Experiment-10"


2-Install dependencies (if package.json is present):
Bash
npm install


3-Start the local server:

Bash
node server.js
Open the local URL shown in your terminal in a web browser to view the application.
