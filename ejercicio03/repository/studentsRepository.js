let students = [
  { 
    id: 1, 
    name: "Ana", 
    email: "ana@mail.com", 
    career: "Sistemas", 
    phone: "999111222", 
    status: "activo", 
    grade: 18,
    age: 22,
    emailmember: "2293601",
    course: "Diseño y Desarrollo de Software C24",
    year: 3,
    subjects: ["Algoritmos", "Bases de Datos", "Redes"],
    gpa: 3.8,
    admissionDate: "2022-03-01"
  },
  { 
    id: 2, 
    name: "Luis", 
    email: "luis@mail.com", 
    career: "Industrial", 
    phone: "999333444", 
    status: "inactivo", 
    grade: 14,
    age: 24,
    emailmember: "2293602",
    course: "Ingeniería Industrial C24",
    year: 4,
    subjects: ["Estadística", "Producción", "Calidad"],
    gpa: 3.2,
    admissionDate: "2021-05-15"
  }
];

function getAll() {
  return students;
}

function getById(id) {
  return students.find(s => s.id === id);
}

function create(student) {
  // Validar campos obligatorios
  if (!student.name || !student.email || !student.career || !student.phone) {
    return { error: "Faltan campos obligatorios (name, email, career, phone)" };
  }
  
  const newStudent = { 
    id: students.length + 1, 
    name: student.name,
    email: student.email,
    career: student.career,
    phone: student.phone,
    grade: student.grade || 0,
    age: student.age || 0,
    emailmember: student.emailmember || "",
    course: student.course || "",
    year: student.year || 1,
    subjects: student.subjects || [],
    gpa: student.gpa || 0,
    status: student.status || "activo",
    admissionDate: student.admissionDate || new Date().toISOString().split('T')[0]
  };
  
  students.push(newStudent);
  return newStudent;
}

function update(id, updateData) {
  const index = students.findIndex(s => s.id === id);
  if (index !== -1) {
    students[index] = { ...students[index], ...updateData };
    return students[index];
  }
  return null;
}

function remove(id) {
  const index = students.findIndex(s => s.id === id);
  if (index !== -1) {
    return students.splice(index, 1)[0];
  }
  return null;
}

// Endpoints extra
function listByStatus(status) {
  return students.filter(s => s.status === status);
}

function listByGrade(minGrade) {
  return students.filter(s => s.grade >= minGrade);
}

module.exports = { getAll, getById, create, update, remove, listByStatus, listByGrade };