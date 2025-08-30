const http = require("http");
const fs = require("fs");
const path = require("path");
const handlebars = require("handlebars");

const PORT = 3000;

// Helper de comparación (para notas > 15)
handlebars.registerHelper("gt", function (a, b) {
  return a > b;
});

// Función para renderizar vistas
function renderView(viewName, data, res) {
  const filePath = path.join(__dirname, "views", viewName + ".hbs");

  fs.readFile(filePath, "utf8", (err, templateData) => {
    if (err) {
      console.error(" Error al leer vista:", err);
      res.statusCode = 500;
      res.end("Error interno del servidor");
      return;
    }
    const template = handlebars.compile(templateData);
    const html = template(data);

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end(html);
  });
}

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    renderView("home", {
      title: "Servidor de Handlebars",
      welcomeMessage: "Bienvenido al laboratorio de Node.js",
      day: new Date().toLocaleDateString("es-PE"),
      students: ["Ana", "Luis", "Pedro", "María"],
    }, res);

  } else if (req.url === "/about") {
    renderView("about", {
      course: "Desarrollo de Aplicaciones Web Avanzado",
      teacher: "Ing. Juan Pérez",
      date: new Date().toLocaleDateString("es-PE"),
    }, res);

  } else if (req.url === "/students") {
    renderView("students", {
      students: [
        { name: "Ana", grade: 18 },
        { name: "Luis", grade: 14 },
        { name: "Pedro", grade: 16 },
        { name: "María", grade: 12 },
      ],
    }, res);

  } else {
    res.statusCode = 404;
    res.end("<h1>404 - Página no encontrada</h1>");
  }
});

server.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
