
const http = require('http');

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {

    res.statusCode = 200;

    res.setHeader('Content-Type', 'text/html; charset=utf-8');

    res.end(`
    <!DOCTYPE html>
    <html lang="th">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">

        <title>My First Web Server</title>

        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
                font-family: "Arial", sans-serif;
            }

            body {
                height: 100vh;
                display: flex;
                justify-content: center;
                align-items: center;
                background: linear-gradient(
                    135deg,
                    #667eea,
                    #764ba2
                );
            }

            .card {
                background: white;
                width: 450px;
                padding: 40px;
                border-radius: 20px;
                text-align: center;
                box-shadow: 0 15px 35px rgba(0,0,0,0.2);
            }

            .icon {
                font-size: 60px;
                margin-bottom: 20px;
            }

            h1 {
                color: #333;
                margin-bottom: 15px;
                font-size: 28px;
            }

            .student {
                color: #555;
                font-size: 18px;
                margin-bottom: 20px;
            }

            .status {
                background: #d4edda;
                color: #155724;
                padding: 12px;
                border-radius: 10px;
                font-weight: bold;
            }

            footer {
                margin-top: 25px;
                font-size: 14px;
                color: #777;
            }

        </style>

    </head>

    <body>

        <div class="card">

            <div class="icon">
                🌐
            </div>

            <h1>
            Web Server ของผม
            </h1>

            <p class="student">
            นายกลทีบ์ ศรีบุญเรือง<br>
            รหัสนักศึกษา 69319011623
            </p>


            <div class="status">
            ✅ Server ทำงานปกติบน Railway
            </div>


            <footer>
            Node.js HTTP Server | My First Project
            </footer>

        </div>

    </body>
    </html>
    `);
});


server.listen(port, () => {
    console.log(
        `Server is running! เปิดใช้งานที่ Port: ${port}`
    );
});
