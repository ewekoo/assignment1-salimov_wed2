# Assignment 1 — Tasks API

Salimov Yeskendir · SE-2533 · Student ID last digit 0 · Variant 0

## Run locally

Use Node.js 22 LTS or newer with npm. From the project directory run

```sh
npm install
npm start
```

For automatic restart during development use `npm run dev` instead of `npm start`.
The default port is 3000. Set PORT to override it. No external packages are required.

## Requests

Run these examples in Bash or Git Bash. Replace TASK_ID with the id returned by POST.

| Operation | Example |
| --- | --- |
| API info | `curl -i -X GET 'http://localhost:3000/'` |
| Create task | `curl -i -X POST 'http://localhost:3000/api/tasks' -H 'Content-Type: application/json' -d '{"title":"Prepare slides","status":"todo","description":"Draft"}'` |
| Filter by status | `curl -i -X GET 'http://localhost:3000/api/tasks?status=TODO'` |
| Read task | `curl -i -X GET 'http://localhost:3000/api/tasks/TASK_ID'` |
| Replace task | `curl -i -X PUT 'http://localhost:3000/api/tasks/TASK_ID' -H 'Content-Type: application/json' -d '{"title":"Review slides","status":"in-progress","dueDate":"2027-01-25"}'` |
| Update status | `curl -i -X PATCH 'http://localhost:3000/api/tasks/TASK_ID' -H 'Content-Type: application/json' -d '{"status":"done"}'` |
| Delete task | `curl -i -X DELETE 'http://localhost:3000/api/tasks/TASK_ID'` |

Omit the query string to list all tasks. The status filter uses an exact case-insensitive match.

POST and PUT require a nonblank title (1–100 characters) and a status of `todo`, `in-progress` or `done`.
Optional fields are description (string) and dueDate (YYYY-MM-DD). PUT removes omitted optional fields.
PATCH preserves omitted fields. The server controls id, createdAt and updatedAt and ignores unknown fields.

Records persist in `data/tasks.json`. A missing file is initialized with an empty array on first access.
A single task is returned under data. Lists include count and data. Errors include error.status and error.message.
Validation errors also include error.details. Creation returns 201 with Location. Deletion returns 204 with no body.

## Postman

Import `postman/assignment1.postman_collection.json` as a v2.1 collection.
Run all 11 requests in order. The POST test saves taskId for later requests.
Only the temporary task is deleted. The last four requests expect 400, 400, 404 and 405.
Change the collection variable baseUrl if you use a different port.

## AI usage

OpenAI Codex reviewed the assignment, extended the existing Node.js code, generated sample tasks,
prepared this README and the Postman collection, and tested the API with local HTTP requests.
