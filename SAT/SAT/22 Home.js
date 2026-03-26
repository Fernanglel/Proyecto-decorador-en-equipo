function mostrarOpcionesFactura() {
    const tipoUsuario = localStorage.getItem("tipoUsuario");
    const contenedor = document.getElementById("tiposFactura");
    contenedor.innerHTML = '<h3>Seleccione tipo de factura</h3>';

    const opcionesFisica = ['Ingreso', 'Egreso'];
    const opcionesMoral = ['Nómina', 'Ingreso', 'Traslado'];
    const lista = tipoUsuario === 'fisica' ? opcionesFisica : opcionesMoral;

    lista.forEach((op,i)=>{
        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = 'tipoFactura';
        radio.value = op;
        if(i===0) radio.checked = true;

        const label = document.createElement('label');
        label.appendChild(radio);
        label.appendChild(document.createTextNode(' ' + op));
        contenedor.appendChild(label);
        contenedor.appendChild(document.createElement('br'));
    });
}

function irFactura() {
    const seleccion = document.querySelector("input[name='tipoFactura']:checked").value;
    localStorage.setItem("tipoFactura", seleccion);
    window.location.href = "4 Factura.html";
}

// Mostrar opciones al cargar
window.onload = mostrarOpcionesFactura;