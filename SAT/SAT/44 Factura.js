// ==================== BRIDGE: Tipo de usuario ====================
class Usuario {
    generarFactura() { return {}; }
}

class UsuarioFisica extends Usuario {
    generarFactura() { return { rfc: randomRFC('fisica'), nombre: randomNombre('fisica') }; }
}

class UsuarioMoral extends Usuario {
    generarFactura() { return { rfc: randomRFC('moral'), nombre: randomNombre('empresa') }; }
}

// ==================== DECORATOR ====================
class Factura { constructor(datos){ this.datos = datos; } generar(){ return this.datos; } }

class FacturaDecorador extends Factura { constructor(f){ super(f.datos); this.factura=f; } generar(){ return this.factura.generar(); } }

class PDFDecorator extends FacturaDecorador { generar(){ descargarPDF(); return super.generar(); } }
class XMLDecorator extends FacturaDecorador { generar(){ descargarXML(); return super.generar(); } }
class JSONDecorator extends FacturaDecorador { generar(){ descargarJSON(); return super.generar(); } }
class TXTDecorator extends FacturaDecorador { generar(){ descargarTXT(); return super.generar(); } }
class QRDecorator extends FacturaDecorador { generar(){ generarYDescargarQR(); return super.generar(); } }
class EmailDecorator extends FacturaDecorador { generar(){ enviarEmail(); return super.generar(); } }

// ==================== DATOS ALEATORIOS ====================
function generarFolio(){ return Math.floor(Math.random()*1000000); }
function generarClave(){ return "FAC-" + Math.floor(Math.random()*999999); }

function randomNombre(tipo='persona'){
    const nombres=["Juan","María","Pedro","Lucía","Carlos","Ana","Luis","Sofía"];
    const apellidos=["Pérez","García","Hernández","López","Martínez","Rodríguez"];
    if(tipo==='empresa') return ["ACME S.A.","TechCorp","Servicios Globales","Innova Ltd.","Soluciones MX"][Math.floor(Math.random()*5)];
    return nombres[Math.floor(Math.random()*nombres.length)]+" "+apellidos[Math.floor(Math.random()*apellidos.length)];
}

function randomRFC(tipo){
    const letras="ABCDEFGHIJKLMNOPQRSTUVWXYZ"; let rfc="";
    if(tipo==='fisica'){ for(let i=0;i<4;i++) rfc+=letras[Math.floor(Math.random()*letras.length)]; }
    else{ for(let i=0;i<3;i++) rfc+=letras[Math.floor(Math.random()*letras.length)]; }
    rfc+=String(Math.floor(Math.random()*1000000)).padStart(6,'0');
    for(let i=0;i<3;i++) rfc+=letras[Math.floor(Math.random()*letras.length)];
    return rfc;
}

// ==================== GENERAR FACTURA ALEATORIAMENTE ====================

function generarFacturaAleatoria() {
    const tipoUsuario = localStorage.getItem("tipoUsuario");
    const usuario = tipoUsuario === 'fisica' ? new UsuarioFisica() : new UsuarioMoral();
    const emisor = usuario.generarFactura();
    const receptor = { rfc: randomRFC('fisica'), nombre: randomNombre() };

    const cantidad = Math.floor(Math.random() * 10 + 1);
    const precio = Math.floor(Math.random() * 500 + 50);
    const importe = cantidad * precio;  
    const subtotal = cantidad * precio;
    const iva = subtotal * 0.16;
    const total = subtotal + iva;

    const datos = {
        rfcEmisor: emisor.rfc, nombreEmisor: emisor.nombre,
        rfcReceptor: receptor.rfc, nombreReceptor: receptor.nombre,
        descripcion: localStorage.getItem("tipoFactura") || "Ingreso",
        cantidad, precio, importe, subtotal, iva, total,
        fecha: new Date().toLocaleString(),
        folio: generarFolio(),
        clave: generarClave()
    };

    localStorage.setItem("factura", JSON.stringify(datos));
    return datos;
}

// ==================== GENERAR FACTURA ====================
window.onload = function(){
    const d = generarFacturaAleatoria(); // genera automáticamente

    document.getElementById("rfcEmisor").innerText = d.rfcEmisor;
    document.getElementById("nombreEmisor").innerText = d.nombreEmisor;
    document.getElementById("rfcReceptor").innerText = d.rfcReceptor;
    document.getElementById("nombreReceptor").innerText = d.nombreReceptor;
    document.getElementById("descripcion").innerText = d.descripcion;
    document.getElementById("cantidad").innerText = d.cantidad;
    document.getElementById("precio").innerText = "$" + d.precio;
    document.getElementById("importe").innerText = "$" + d.importe; 
    document.getElementById("subtotal").innerText = "$" + d.subtotal;
    document.getElementById("iva").innerText = "$" + d.iva;
    document.getElementById("total").innerText = "$" + d.total;
    document.getElementById("fecha").innerText = d.fecha;
    document.getElementById("folio").innerText = d.folio;
    document.getElementById("clave").innerText = d.clave;
}
// ==================== GENERAR DECORADORES ====================
function generarDecoradores(){
    let d = JSON.parse(localStorage.getItem("factura"));
    let factura = new Factura(d);

    const seleccionados = Array.from(document.querySelectorAll("input[type=checkbox]:checked")).map(c=>c.value);
    seleccionados.forEach(op=>{
        switch(op){
            case "pdf": factura = new PDFDecorator(factura); break;
            case "xml": factura = new XMLDecorator(factura); break;
            case "json": factura = new JSONDecorator(factura); break;
            case "txt": factura = new TXTDecorator(factura); break;
            case "qr": factura = new QRDecorator(factura); break;
            case "email": factura = new EmailDecorator(factura); break;
        }
    });

    factura.generar();
    document.getElementById("resultadoDecorador").innerText = `Factura generada y descargada en: ${seleccionados.join(", ").toUpperCase()}`;
}

// ==================== DESCARGA ====================
function descargarArchivo(contenido,nombre,tipo){
    const blob=new Blob([contenido],{type:tipo});
    const a=document.createElement("a");
    a.href=URL.createObjectURL(blob); a.download=nombre; a.click();
}

function descargarXML(){ const d=JSON.parse(localStorage.getItem("factura")); const xml=`<factura><emisor>${d.nombreEmisor}</emisor><rfcEmisor>${d.rfcEmisor}</rfcEmisor><receptor>${d.nombreReceptor}</receptor><rfcReceptor>${d.rfcReceptor}</rfcReceptor><descripcion>${d.descripcion}</descripcion><subtotal>${d.subtotal}</subtotal><iva>${d.iva}</iva><total>${d.total}</total></factura>`; descargarArchivo(xml,"factura.xml","text/xml"); }

function descargarJSON(){ descargarArchivo(localStorage.getItem("factura"),"factura.json","application/json"); }

function descargarTXT(){ const d=JSON.parse(localStorage.getItem("factura")); const txt=`Factura\nEmisor: ${d.nombreEmisor} (${d.rfcEmisor})\nReceptor: ${d.nombreReceptor} (${d.rfcReceptor})\nDescripcion: ${d.descripcion}\nCantidad: ${d.cantidad}\nPrecio: ${d.precio}\nSubtotal: ${d.subtotal}\nIVA: ${d.iva}\nTotal: ${d.total}`; descargarArchivo(txt,"factura.txt","text/plain"); }

function descargarPDF(){ html2pdf().from(document.body).set({margin:5,filename:'factura.pdf',jsPDF:{unit:'mm',format:'a4',orientation:'portrait'}}).save(); }

function generarYDescargarQR() { const d=JSON.parse(localStorage.getItem("factura")); const texto=`Factura SAT\nTipo:${d.descripcion}\nFolio:${d.folio}\nEmisor:${d.nombreEmisor} (${d.rfcEmisor})\nReceptor:${d.nombreReceptor} (${d.rfcReceptor})\nTotal:$${d.total}`; const url=`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(texto)}`; const a=document.createElement("a"); a.href=url; a.download="qr_factura.png"; a.click(); }

function enviarEmail(){ const d=JSON.parse(localStorage.getItem("factura")); const asunto=`Factura SAT - ${d.folio}`; const cuerpo=`Factura tipo ${d.descripcion}\nFolio: ${d.folio}\nEmisor: ${d.nombreEmisor} (${d.rfcEmisor})\nReceptor: ${d.nombreReceptor} (${d.rfcReceptor})\nTotal: $${d.total}`; window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=&su=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`,"_blank"); }