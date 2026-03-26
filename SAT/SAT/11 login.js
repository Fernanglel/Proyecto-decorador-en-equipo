function login() {
    const rfc = document.getElementById("usuario").value.trim().toUpperCase();
    const password = document.getElementById("password").value.trim();

    const regexFisica = /^[A-ZÑ&]{4}\d{6}[A-Z0-9]{3}$/;
    const regexMoral = /^[A-ZÑ&]{3}\d{6}[A-Z0-9]{3}$/;

    if (!regexFisica.test(rfc) && !regexMoral.test(rfc)) {
        alert("RFC inválido.");
        return;
    }

    if (!password) { alert("Debes ingresar una contraseña"); return; }

    const tipoUsuario = regexMoral.test(rfc) ? 'moral' : 'fisica';
    localStorage.setItem("tipoUsuario", tipoUsuario);

    window.location.href = "2 Home.html";
}