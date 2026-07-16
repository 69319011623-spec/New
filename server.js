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
    background:linear-gradient(135deg,#1f1f1f,#3b3b3b,#5a5a5a);
}

.card{
    width:450px;
    padding:45px;
    border-radius:22px;
    background:rgba(35,35,35,.95);
    border:2px solid #d4af37;
    text-align:center;
    box-shadow:0 0 30px rgba(212,175,55,.35);
    animation:fadeIn .8s ease;
}

@keyframes fadeIn{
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
    color:#d4af37;
    font-size:32px;
    margin-bottom:10px;
}

.subtitle{
    color:#cfcfcf;
    margin-bottom:25px;
}

.student{
    color:white;
    line-height:1.8;
    padding:20px;
    border-radius:15px;
    background:#2d2d2d;
    border:1px solid #555;
}

.status{
    margin-top:25px;
    background:#d4af37;
    color:#222;
    font-weight:bold;
    padding:12px;
    border-radius:30px;
}

footer{
    margin-top:25px;
    color:#bfbfbf;
    font-size:14px;
}

และเปลี่ยนส่วน <body> เป็น

<div class="card">

    <div class="icon">👑</div>

    <h1>My First Web Server</h1>

    <p class="subtitle">
        Node.js HTTP Server
    </p>

    <div class="student">
        <strong>👨‍🎓 นายกลทีบ์ ศรีบุญเรือง</strong><br>
        รหัสนักศึกษา : <strong>69319011623</strong>
    </div>

    <div class="status">
        ✔ SERVER ONLINE
    </div>

    <footer>
        Made with Node.js • Railway Deployment
    </footer>

</div>
