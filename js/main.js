
const apiMedicos = 'http://localhost:3000/medicos';
const apiPacientes = 'http://localhost:3000/pacientes';


const medicoForm = document.getElementById('medicoForm');
const idMedicoInput = document.getElementById('idMedico');
const identificacionInput = document.getElementById('identificacion');
const nombresInput = document.getElementById('nombres');
const telefonoInput = document.getElementById('telefono');
const correoInput = document.getElementById('correo');
const tablaMedicosBody = document.getElementById('tablaMedicosBody');


const pacienteForm = document.getElementById('pacienteForm');
const idPacienteInput = document.getElementById('idPaciente');
const identificacionPacienteInput = document.getElementById('identificacionPaciente');
const nombresPacienteInput = document.getElementById('nombresPaciente');
const telefonoPacienteInput = document.getElementById('telefonoPaciente');
const correoPacienteInput = document.getElementById('correoPaciente');
const tablaPacientesBody = document.getElementById('tablaPacientesBody');

window.onload = () => {
    cargarMedicos();
    cargarPacientes();
};


function cargarMedicos() {
    fetch(apiMedicos)
        .then(res => res.json())
        .then(data => {
            tablaMedicosBody.innerHTML = '';
            data.forEach(medico => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${medico.idMedico}</td>
                    <td>${medico.identificacion}</td>
                    <td>${medico.nombres}</td>
                    <td>${medico.telefono}</td>
                    <td>${medico.correo}</td>
                    <td>
                        <button class="edit-btn" onclick="editarMedico('${medico.idMedico}')">Editar</button>
                        <button class="delete-btn" onclick="eliminarMedico('${medico.idMedico}')">Eliminar</button>
                    </td>
                `;
                tablaMedicosBody.appendChild(tr);
            });
        })
        .catch(err => alert('Error cargando médicos: ' + err));
}

medicoForm.addEventListener('submit', e => {
    e.preventDefault();

    const idMedico = idMedicoInput.value.trim();
    const identificacion = identificacionInput.value.trim();
    const nombres = nombresInput.value.trim();
    const telefono = telefonoInput.value.trim();
    const correo = correoInput.value.trim();

    if (!idMedico || !identificacion || !nombres || !telefono || !correo) {
        alert('Por favor complete todos los campos.');
        return;
    }

    const medicoData = { idMedico, identificacion, nombres, telefono, correo };

    const metodo = existeMedico(idMedico) ? 'PUT' : 'POST';
    const url = metodo === 'POST' ? apiMedicos : `${apiMedicos}/${idMedico}`;

    fetch(url, {
        method: metodo,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(medicoData),
    })
        .then(res => {
            if (!res.ok) return res.json().then(e => Promise.reject(e.error));
            return res.json();
        })
        .then(() => {
            alert(metodo === 'POST' ? 'Médico agregado' : 'Médico actualizado');
            limpiarFormularioMedicos();
            cargarMedicos();
        })
        .catch(err => alert('Error: ' + err));
});


function existeMedico(idMedico) {
    return Array.from(tablaMedicosBody.children).some(
        row => row.children[0].textContent === idMedico
    );
}


function editarMedico(idMedico) {
    fetch(apiMedicos)
        .then(res => res.json())
        .then(data => {
            const medico = data.find(m => m.idMedico === idMedico);
            if (!medico) {
                alert('Médico no encontrado');
                return;
            }

            idMedicoInput.value = medico.idMedico;
            identificacionInput.value = medico.identificacion;
            nombresInput.value = medico.nombres;
            telefonoInput.value = medico.telefono;
            correoInput.value = medico.correo;
        });
}


function eliminarMedico(idMedico) {
    if (!confirm('¿Seguro que quieres eliminar este médico?')) return;

    fetch(`${apiMedicos}/${idMedico}`, { method: 'DELETE' })
        .then(res => {
            if (!res.ok) throw new Error('Error al eliminar médico');
            return res.json();
        })
        .then(() => {
            alert('Médico eliminado');
            cargarMedicos();
        })
        .catch(err => alert(err));
}

function limpiarFormularioMedicos() {
    idMedicoInput.value = '';
    identificacionInput.value = '';
    nombresInput.value = '';
    telefonoInput.value = '';
    correoInput.value = '';
}


function cargarPacientes() {
    fetch(apiPacientes)
        .then(res => res.json())
        .then(data => {
            tablaPacientesBody.innerHTML = '';
            data.forEach(paciente => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${paciente.idPacientes}</td>
                    <td>${paciente.identificacion}</td>
                    <td>${paciente.nombres}</td>
                    <td>${paciente.telefono}</td>
                    <td>${paciente.correo}</td>
                    <td>
                        <button class="edit-btn" onclick="editarPaciente('${paciente.idPacientes}')">Editar</button>
                        <button class="delete-btn" onclick="eliminarPaciente('${paciente.idPacientes}')">Eliminar</button>
                    </td>
                `;
                tablaPacientesBody.appendChild(tr);
            });
        })
        .catch(err => alert('Error cargando pacientes: ' + err));
}


pacienteForm.addEventListener('submit', e => {
    e.preventDefault();

    const idPacientes = idPacienteInput.value.trim();
    const identificacion = identificacionPacienteInput.value.trim();
    const nombres = nombresPacienteInput.value.trim();
    const telefono = telefonoPacienteInput.value.trim();
    const correo = correoPacienteInput.value.trim();

    if (!idPacientes || !identificacion || !nombres || !telefono || !correo) {
        alert('Por favor complete todos los campos.');
        return;
    }

    const pacienteData = { idPacientes, identificacion, nombres, telefono, correo };

    const metodo = existePaciente(idPacientes) ? 'PUT' : 'POST';
    const url = metodo === 'POST' ? apiPacientes : `${apiPacientes}/${idPacientes}`;

    fetch(url, {
        method: metodo,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pacienteData),
    })
        .then(res => {
            if (!res.ok) return res.json().then(e => Promise.reject(e.error));
            return res.json();
        })
        .then(() => {
            alert(metodo === 'POST' ? 'Paciente agregado' : 'Paciente actualizado');
            limpiarFormularioPacientes();
            cargarPacientes();
        })
        .catch(err => alert('Error: ' + err));
});


function existePaciente(idPacientes) {
    return Array.from(tablaPacientesBody.children).some(
        row => row.children[0].textContent === idPacientes
    );
}


function editarPaciente(idPacientes) {
    fetch(apiPacientes)
        .then(res => res.json())
        .then(data => {
            const paciente = data.find(p => p.idPacientes === idPacientes);
            if (!paciente) {
                alert('Paciente no encontrado');
                return;
            }
            idPacienteInput.value = paciente.idPacientes;
            identificacionPacienteInput.value = paciente.identificacion;
            nombresPacienteInput.value = paciente.nombres;
            telefonoPacienteInput.value = paciente.telefono;
            correoPacienteInput.value = paciente.correo;
        });
}


function eliminarPaciente(idPacientes) {
    if (!confirm('¿Seguro que deseas eliminar este paciente?')) return;

    fetch(`${apiPacientes}/${idPacientes}`, { method: 'DELETE' })
        .then(res => {
            if (!res.ok) throw new Error('Error al eliminar paciente');
            return res.json();
        })
        .then(() => {
            alert('Paciente eliminado');
            cargarPacientes();
        })
        .catch(err => alert(err));
}


function limpiarFormularioPacientes() {
    idPacienteInput.value = '';
    identificacionPacienteInput.value = '';
    nombresPacienteInput.value = '';
    telefonoPacienteInput.value = '';
    correoPacienteInput.value = '';
}
