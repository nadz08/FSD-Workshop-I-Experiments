const http = require('http');

const PORT = 3000;

// In-memory student records (reset when server restarts)
let students = [{ id: 1, name: 'Aarav', age: 20 }];

// Helper to send JSON responses
function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

// Helper to read and parse JSON request body
function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk.toString();
    });
    req.on('end', () => {
      if (!body.trim()) {
        return reject(new Error('Empty request body'));
      }
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const { method, url } = req;

  // Match /students/{id}
  const idMatch = url.match(/^\/students\/(\d+)$/);

  // GET /students -> return all students
  if (method === 'GET' && url === '/students') {
    return sendJSON(res, 200, students);
  }

  // GET /students/:id -> return a single student
  if (method === 'GET' && idMatch) {
    const id = Number(idMatch[1]);
    const student = students.find((s) => s.id === id);
    if (!student) {
      return sendJSON(res, 404, { error: 'Student not found' });
    }
    return sendJSON(res, 200, student);
  }

  // POST /students -> create a new student
  if (method === 'POST' && url === '/students') {
    try {
      const data = await readRequestBody(req);
      if (
        typeof data.name !== 'string' ||
        !data.name.trim() ||
        typeof data.age !== 'number' ||
        Number.isNaN(data.age) ||
        data.age <= 0
      ) {
        return sendJSON(res, 400, { error: 'Valid name (string) and age (positive number) are required' });
      }
      const newStudent = {
        id: Date.now(),
        name: data.name.trim(),
        age: data.age,
      };
      students.push(newStudent);
      return sendJSON(res, 201, newStudent);
    } catch (err) {
      return sendJSON(res, 400, { error: err.message });
    }
  }

  // PUT /students/:id -> update an existing student
  if (method === 'PUT' && idMatch) {
    const id = Number(idMatch[1]);
    const index = students.findIndex((s) => s.id === id);
    if (index === -1) {
      return sendJSON(res, 404, { error: 'Student not found' });
    }
    try {
      const data = await readRequestBody(req);
      const updatedName = data.name !== undefined ? data.name : students[index].name;
      const updatedAge = data.age !== undefined ? data.age : students[index].age;
      if (
        typeof updatedName !== 'string' ||
        !updatedName.trim() ||
        typeof updatedAge !== 'number' ||
        Number.isNaN(updatedAge) ||
        updatedAge <= 0
      ) {
        return sendJSON(res, 400, { error: 'Valid name (string) and age (positive number) are required' });
      }
      students[index] = {
        id,
        name: updatedName.trim(),
        age: updatedAge,
      };
      return sendJSON(res, 200, students[index]);
    } catch (err) {
      return sendJSON(res, 400, { error: err.message });
    }
  }

  // DELETE /students/:id -> delete a student
  if (method === 'DELETE' && idMatch) {
    const id = Number(idMatch[1]);
    const index = students.findIndex((s) => s.id === id);
    if (index === -1) {
      return sendJSON(res, 404, { error: 'Student not found' });
    }
    students.splice(index, 1);
    return sendJSON(res, 200, { message: 'Student deleted' });
  }

  // Unrecognized route
  return sendJSON(res, 404, { error: 'Route not found' });
});

server.listen(PORT, () => {
  console.log(`CRUD server running at http://localhost:${PORT}`);
});
