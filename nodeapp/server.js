const http = require('node:http');

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');

    if (req.url === '/health') {
        res.end(JSON.stringify({ status: 'ok', servidor: 'app01' }));
        return;
    }

    res.end(JSON.stringify({
        mensagem: 'Aplicacao publicada pelo pipeline do Jenkins!',
        versao: '2.0',
        servidor: 'app01'
    }));
});

server.listen(3000, '0.0.0.0', () => {
    console.log('Servidor iniciado na porta 3000');
});