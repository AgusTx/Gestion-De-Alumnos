const form = document.getElementById('alumno-form');
const listaAlumnos = document.getElementById('lista-alumnos');
let alumnos = JSON.parse(localStorage.getItem('alumnos')) || [];

// Renderizar la tabla
function renderAlumnos() {
    listaAlumnos.innerHTML = '';
    alumnos.forEach((alumno, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${alumno.legajo}</td>
            <td>${alumno.nombre}</td>
            <td>${alumno.email}</td>
            <td>
                <button class="edit" onclick="editAlumno(${index})">Editar</button>
                <button class="delete" onclick="deleteAlumno(${index})">Borrar</button>
            </td>
        `;
        listaAlumnos.appendChild(row);
    });
    localStorage.setItem('alumnos', JSON.stringify(alumnos));
}

// Agregar o Editar
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('alumno-id').value;
    const nuevoAlumno = {
        nombre: document.getElementById('nombre').value,
        legajo: document.getElementById('legajo').value,
        email: document.getElementById('email').value
    };

    if (id === "") {
        alumnos.push(nuevoAlumno); // Create
    } else {
        alumnos[id] = nuevoAlumno; // Update
        document.getElementById('alumno-id').value = "";
    }

    form.reset();
    renderAlumnos();
});

// Editar (Cargar datos al form)
window.editAlumno = (index) => {
    const alu = alumnos[index];
    document.getElementById('nombre').value = alu.nombre;
    document.getElementById('legajo').value = alu.legajo;
    document.getElementById('email').value = alu.email;
    document.getElementById('alumno-id').value = index;
};

// Borrar (Delete)
window.deleteAlumno = (index) => {
    if(confirm('¿Seguro que deseas eliminar a este alumno?')) {
        alumnos.splice(index, 1);
        renderAlumnos();
    }
};

renderAlumnos();