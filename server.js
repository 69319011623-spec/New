// สร้างหน้าเว็บ
let html = `
<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>ระบบฐานข้อมูลนักศึกษา</title>

<style>
*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:'Segoe UI',Tahoma,sans-serif;
}

body{
    background:linear-gradient(135deg,#0f172a,#1d4ed8);
    min-height:100vh;
    padding:40px;
}

.container{
    max-width:1100px;
    margin:auto;
}

.header{
    background:rgba(255,255,255,.15);
    backdrop-filter:blur(10px);
    color:white;
    border-radius:20px;
    padding:30px;
    display:flex;
    justify-content:space-between;
    align-items:center;
    margin-bottom:25px;
    box-shadow:0 10px 25px rgba(0,0,0,.2);
}

.header h1{
    font-size:34px;
}

.cards{
    display:grid;
    grid-template-columns:repeat(3,1fr);
    gap:20px;
    margin-bottom:25px;
}

.card{
    background:white;
    border-radius:18px;
    padding:25px;
    text-align:center;
    box-shadow:0 10px 25px rgba(0,0,0,.12);
}

.card h2{
    font-size:34px;
    color:#2563eb;
}

.card p{
    color:#666;
    margin-top:8px;
}

.table-box{
    background:white;
    border-radius:20px;
    overflow:hidden;
    box-shadow:0 10px 25px rgba(0,0,0,.15);
}

table{
    width:100%;
    border-collapse:collapse;
}

th{
    background:#2563eb;
    color:white;
    padding:18px;
}

td{
    padding:16px;
    text-align:center;
    border-bottom:1px solid #eee;
}

tbody tr:nth-child(even){
    background:#f8fafc;
}

tbody tr:hover{
    background:#dbeafe;
    transition:.3s;
}

.footer{
    margin-top:20px;
    text-align:center;
    color:white;
    opacity:.9;
}

@media(max-width:768px){

.cards{
grid-template-columns:1fr;
}

.header{
flex-direction:column;
text-align:center;
gap:10px;
}

}
</style>

</head>

<body>

<div class="container">

<div class="header">

<div>
<h1>🎓 ระบบฐานข้อมูลนักศึกษา</h1>
<p>Student Database Management System</p>
</div>

<div>
📅 ${new Date().toLocaleDateString('th-TH')}
</div>

</div>

<div class="cards">

<div class="card">
<h2>${result.rows.length}</h2>
<p>นักศึกษาทั้งหมด</p>
</div>

<div class="card">
<h2>PostgreSQL</h2>
<p>Database</p>
</div>

<div class="card">
<h2>Online</h2>
<p>Server Status</p>
</div>

</div>

<div class="table-box">

<table>

<thead>
<tr>
<th>ลำดับ</th>
<th>รหัสนักศึกษา</th>
<th>ชื่อ-นามสกุล</th>
</tr>
</thead>

<tbody>
`;

result.rows.forEach((row,index)=>{

html+=`
<tr>
<td>${index+1}</td>
<td>${row.student_id}</td>
<td>${row.student_name}</td>
</tr>
`;

});

html+=`
</tbody>

</table>

</div>

<div class="footer">
© 2026 Student Database System
</div>

</div>

</body>
</html>
`;

res.end(html);
