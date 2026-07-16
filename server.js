const http = require('http');

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {

    res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8'
    });

    res.end(`
<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>My First Web Server</title>

<style>

*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:"Segoe UI",sans-serif;
}

body{
    height:100vh;
    display:flex;
    justify-content:center;
    align-items:center;
    background:linear-gradient(135deg,#4facfe,#00f2fe,#667eea);
    background-size:300% 300%;
    animation:bgMove 8s ease infinite;
}

@keyframes bgMove{
    0%{background-position:0% 50%;}
    50%{background-position:100% 50%;}
    100%{background-position:0% 50%;}
}

.card{
    width:430px;
    padding:40px;
    border-radius:25px;
    background:rgba(255,255,255,.18);
    backdrop-filter:blur(15px);
    -webkit-backdrop-filter:blur(15px);
    border:1px solid rgba(255,255,255,.3);
    text-align:center;
    color:white;
    box-shadow:0 15px 40px rgba(0,0,0,.25);
    animation:fadeUp 1s ease;
}

@keyframes fadeUp{
    from{
        opacity:0;
        transform:translateY(30px);
    }
    to{
        opacity:1;
        transform:translateY(0);
    }
}

.icon{
    font-size:70px;
    margin-bottom:20px;
}

h1{
    font-size:30px;
    margin-bottom:10px;
}

.subtitle{
    opacity:.9;
    margin-bottom:25px;
}

.student{
    background:rgba(255,255,255,.15);
    padding:18px;
    border-radius:15px;
    margin-bottom:20px;
    line-height:1.8;
    font-size:18px;
}

.status{
    display:inline-block;
    padding:12px 22px;
    border-radius:50px;
    background:#28a745;
    color:white;
    font-weight:bold;
    box-shadow:0 8px 20px rgba(40,167,69,.4);
    margin-bottom:20px;
}

footer{
    font-size:14px;
    opacity:.8;
    margin-top:15px;
}

.time{
    margin-top:20px;
    font-size:15px;
    opacity:.9;
}

</style>

</head>

<body>

<div class="card">

<div class="icon">🚀</div>

<h1>My First Web Server</h1>

<p class="subtitle">
Node.js HTTP Server
</p>

<div class="student">
<b>👨‍🎓 นายกลทีบ์ ศรีบุญเรือง</b><br>
รหัสนักศึกษา : <b>69319011623</b>
</div>

<div class="status">
✅ Server Online
</div>

<div class="time">
📅 ${new Date().toLocaleString('th-TH')}
</div>

<footer>
Made with ❤️ using Node.js | Deploy on Railway
</footer>

</div>

</body>
</html>
`);
});

server.listen(port, () => {
    console.log(\`🚀 Server is running at Port: \${port}\`);
});
