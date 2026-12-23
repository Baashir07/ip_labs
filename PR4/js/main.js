// Практична робота №4
// Варіант 1 — «Система управління курсами»
// Course — назва курсу, список студентів, додавання студентів
// Teacher — ім'я, список курсів, додавання курсів
// Student — ім'я, список курсів, перегляд курсів
// Спільні методи (addTo, getInfo) винесені в базовий Entity
// і успадковуються через ланцюжок прототипів.

// Базовий конструктор зі спільними методами
function Entity(name) {
  this.name = name;
}

Entity.prototype.addTo = function (list, item) {
  list.push(item);
  return this;
};

Entity.prototype.getInfo = function () {
  return this.name;
};

// Course
function Course(title) {
  Entity.call(this, title); // виклик конструктора батька
  this.students = [];
}

Course.prototype = Object.create(Entity.prototype); // наслідування
Course.prototype.constructor = Course;

Course.prototype.addStudent = function (student) {
  this.addTo(this.students, student); // спільний метод з Entity
  student.addTo(student.courses, this); // курс додається і студентові
  return this;
};

Course.prototype.listStudents = function () {
  const names = this.students.map((student) => student.name).join(', ');
  return `Курс «${this.name}»: ${names || 'студентів немає'}`;
};

// Teacher
function Teacher(name) {
  Entity.call(this, name);
  this.courses = [];
}

Teacher.prototype = Object.create(Entity.prototype);
Teacher.prototype.constructor = Teacher;

Teacher.prototype.addCourse = function (course) {
  return this.addTo(this.courses, course); // спільний метод з Entity
};

Teacher.prototype.listCourses = function () {
  const titles = this.courses.map((course) => course.name).join(', ');
  return `Викладач ${this.name}: ${titles || 'курсів немає'}`;
};

// Student
function Student(name) {
  Entity.call(this, name);
  this.courses = [];
}

Student.prototype = Object.create(Entity.prototype);
Student.prototype.constructor = Student;

Student.prototype.viewCourses = function () {
  const titles = this.courses.map((course) => course.name).join(', ');
  return `Студент ${this.name} вивчає: ${titles || 'курсів немає'}`;
};

// Тестові об'єкти
const jsCourse = new Course('JavaScript');
const ipCourse = new Course('Програмування в Internet');

const teacher = new Teacher('Ігор Тупичак');
const student1 = new Student('Олег Коваль');
const student2 = new Student('Марія Шевчук');

// Демонстрація роботи методів
teacher.addCourse(jsCourse).addCourse(ipCourse);

jsCourse.addStudent(student1).addStudent(student2);
ipCourse.addStudent(student1);

console.log('--- Варіант 1: Система управління курсами ---');
console.log(teacher.listCourses());
console.log(jsCourse.listStudents());
console.log(ipCourse.listStudents());
console.log(student1.viewCourses());
console.log(student2.viewCourses());

// Перевірка ланцюжка прототипів
console.log(`student1 instanceof Student: ${student1 instanceof Student}`);
console.log(`student1 instanceof Entity:  ${student1 instanceof Entity}`);
console.log(`Спільний метод addTo успадковано: ${typeof student1.addTo}`);
console.log(`getInfo(): ${student1.getInfo()}`);
