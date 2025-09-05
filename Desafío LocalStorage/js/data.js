const dato = localStorage.getItem("datoGuardado");
document.getElementById("data").textContent = dato || "No hay dato guardado.";