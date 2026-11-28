const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
 
    res.end(`
        <!DOCTYPE html>
        <html lang="vi">
        <head>
            <meta charset="UTF-8">
            <title>Thông tin sinh viên</title>
        </head>
        <body>
            <h1>Xin chào!</h1>
            <h2>Họ tên sinh viên: VÕ THÀNH PHÚC</h2>
            <p>HTTP Server đang hoạt động thành công!</p>
        </body>
        </html>
    `);
});

server.listen(3000, () => {
    console.log('Server đang chạy tại http://localhost:3000');
});