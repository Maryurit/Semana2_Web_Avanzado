const http = require("http");
const repo = require("./repository/studentsRepository");

const PORT = 4000;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  const { method, url } = req;

  // RUTA: GET /students
  if (url === "/students" && method === "GET") {
    res.statusCode = 200;
    res.end(JSON.stringify(repo.getAll()));
  }

  // RUTA: GET /students/:id
  else if (url.startsWith("/students/") && method === "GET") {
    const id = parseInt(url.split("/")[2]);
    const student = repo.getById(id);

    if (student) {
      res.statusCode = 200;
      res.end(JSON.stringify(student));
    } else {
      res.statusCode = 404;
      res.end(JSON.stringify({ error: "Estudiante no encontrado" }));
    }
  }

  // RUTA: POST /students (crear estudiante con validación)
  else if (url === "/students" && method === "POST") {
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", () => {
      try {
        const data = JSON.parse(body);
        const newStudent = repo.create(data);
        if (newStudent.error) {
          res.statusCode = 400; // Bad Request
          res.end(JSON.stringify(newStudent));
        } else {
          res.statusCode = 201; // Created
          res.end(JSON.stringify(newStudent));
        }
      } catch (error) {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: "JSON inválido" }));
      }
    });
  }

  // RUTA: PUT /students/:id (actualizar estudiante)
  else if (url.startsWith("/students/") && method === "PUT") {
    const id = parseInt(url.split("/")[2]);
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", () => {
      try {
        const updated = repo.update(id, JSON.parse(body));
        if (updated) {
          res.statusCode = 200;
          res.end(JSON.stringify(updated));
        } else {
          res.statusCode = 404;
          res.end(JSON.stringify({ error: "Estudiante no encontrado" }));
        }
      } catch (error) {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: "JSON inválido" }));
      }
    });
  }

  // RUTA: DELETE /students/:id (eliminar estudiante)
  else if (url.startsWith("/students/") && method === "DELETE") {
    const id = parseInt(url.split("/")[2]);
    const deleted = repo.remove(id);

    if (deleted) {
      res.statusCode = 200;
      res.end(JSON.stringify(deleted));
    } else {
      res.statusCode = 404;
      res.end(JSON.stringify({ error: "Estudiante no encontrado" }));
    }
  }

  // RUTA EXTRA: POST /ListByStatus
  else if (url === "/ListByStatus" && method === "POST") {
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", () => {
      try {
        const { status } = JSON.parse(body);
        if (!status) {
          res.statusCode = 400;
          res.end(JSON.stringify({ error: "El campo 'status' es requerido" }));
        } else {
          res.statusCode = 200;
          res.end(JSON.stringify(repo.listByStatus(status)));
        }
      } catch (error) {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: "JSON inválido" }));
      }
    });
  }

  // RUTA EXTRA: POST /ListByGrade
  else if (url === "/ListByGrade" && method === "POST") {
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", () => {
      try {
        const { grade } = JSON.parse(body);
        if (grade === undefined || grade === null) {
          res.statusCode = 400;
          res.end(JSON.stringify({ error: "El campo 'grade' es requerido" }));
        } else {
          res.statusCode = 200;
          res.end(JSON.stringify(repo.listByGrade(parseFloat(grade))));
        }
      } catch (error) {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: "JSON inválido" }));
      }
    });
  }

  // Ruta no encontrada
  else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: "Ruta no encontrada" }));
  }
});

server.listen(PORT, () => {
  console.log(`API corriendo en http://localhost:${PORT}`);
});