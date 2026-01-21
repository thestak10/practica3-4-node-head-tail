var http = require('http');
var fs = require('fs'); 
var port = process.env.PORT || 8080; 

http.createServer(function (req, res) {
    // ELIMINADO AQUÍ: res.writeHead(200... 
    // No podemos decir "OK" antes de saber si el archivo existe.

    var url = req.url;

    if (url === "/") {
        fs.readFile("head.html", function (err, pgres) {
            if (err) {
                // Si falla, avisamos y cerramos
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                res.write("HEAD.HTML NOT FOUND");
                res.end();
            } else {
                // AQUÍ SÍ: Enviamos la cabecera justo antes del contenido
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.write(pgres);
                res.end();
            }
        });
    }
    else if (url === "/tailPage") {
        fs.readFile("tail.html", function (err, pgres) {
            if (err) {
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                res.write("TAIL.HTML NOT FOUND");
                res.end();
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.write(pgres);
                res.end();
            }
        });
    }
    // Añadido por seguridad: Si la URL no es ninguna de las dos
    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end("Pagina no encontrada");
    }

}).listen(port, function () {
    console.log("SERVER STARTED PORT: 8080");
});
