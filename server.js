res.end(`
<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="UTF-8">
<title>Student Database</title>

<link href="https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;700&display=swap" rel="stylesheet">

<style>

*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:'Kanit',sans-serif;
}

body{

    background:
    linear-gradient(135deg,#4facfe,#00f2fe);

    min-height:100vh;

    display:flex;
    justify-content:center;
    align-items:center;

    padding:40px;

}

.container{

    width:1000px;

    background:rgba(255,255,255,.15);

    backdrop-filter:blur(18px);

    border-radius:25px;

    overflow:hidden;

    box-shadow:0 20px 60px rgba(0,0,0,.25);

    border:1px solid rgba(255,255,255,.3);

}

.header{

    padding:35px;

    color:white;

    text-align:center;

}

.header h1{

    font-size:42px;

}

.header p{

    opacity:.9;

    margin-top:10px;

}

.top{

    display:flex;

    justify-content:space-between;

    align-items:center;

    padding:20px 35px;

}

.search{

    width:320px;

}

.search input{

    width:100%;

    padding:12px;

    border:none;

    outline:none;

    border-radius:30px;

    padding-left:20px;

    font-size:15px;

}

.total{

    color:white;

    font-size:18px;

    font-weight:bold;

}

table{

    width:100%;

    border-collapse:collapse;

    background:white;

}

th{

    background:#0d6efd;

    color:white;

    padding:18px;

    font-size:17px;

}

td{

    padding:18px;

    text-align:center;

}

tr{

    transition:.25s;

}

tr:nth-child(even){

    background:#f8fbff;

}

tr:hover{

    background:#dbeafe;

    transform:scale(1.01);

}

.footer{

    padding:18px;

    text-align:center;

    color:white;

}

</style>

</head>

<body>

<div class="container">

<div class="header">

<h1>🎓 ระบบฐานข้อมูลนักศึกษา</h1>

<p>Student Management System</p>

</div>

<div class="top">

<div class="total">
👨‍🎓 จำนวนนักศึกษา ${result.rows.length} คน
</div>

<div class="search">

<input type="text" id="search" placeholder="🔍 ค้นหานักศึกษา...">

</div>

</div>

<table id="studentTable">

<thead>

<tr>

<th>ลำดับ</th>

<th>รหัสนักศึกษา</th>

<th>ชื่อ-นามสกุล</th>

</tr>

</thead>

<tbody>

${
result.rows.map((row,index)=>`
<tr>
<td>${index+1}</td>
<td>${row.student_id}</td>
<td>${row.student_name}</td>
</tr>
`).join('')
}

</tbody>

</table>

<div class="footer">

© 2026 Student Database System

</div>

</div>

<script>

const search=document.getElementById("search");

search.addEventListener("keyup",function(){

const filter=this.value.toLowerCase();

const rows=document.querySelectorAll("#studentTable tbody tr");

rows.forEach(row=>{

const text=row.innerText.toLowerCase();

row.style.display=text.includes(filter)?"":"none";

});

});

</script>

</body>
</html>
`);
