const http = require("http");
const { Pool } = require("pg");

// เชื่อมต่อ PostgreSQL
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

const port = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/html; charset=utf-8",
  });

  try {
    const client = await pool.connect();

    const result = await client.query(
      "SELECT * FROM students ORDER BY student_id"
    );

    client.release();

    let rows = "";

    result.rows.forEach((row, index) => {
      rows += `
      <tr>
        <td>${index + 1}</td>
        <td>${row.student_id}</td>
        <td>${row.student_name}</td>
      </tr>
      `;
    });

    res.end(`
<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="UTF-8">
<title>ระบบฐานข้อมูลนักศึกษา</title>

<style>

body{
    margin:0;
    background:#f4f7fb;
    font-family:Arial;
}

.header{
    background:#2563eb;
    color:white;
    padding:25px;
    text-align:center;
}

.container{
    width:90%;
    max-width:1000px;
    margin:30px auto;
}

.card{
    background:white;
    border-radius:12px;
    padding:20px;
    box-shadow:0 5px 15px rgba(0,0,0,.1);
    margin-bottom:20px;
}

table{
    width:100%;
    border-collapse:collapse;
}

th{
    background:#2563eb;
    color:white;
    padding:15px;
}

td{
    padding:15px;
    text-align:center;
    border-bottom:1px solid #ddd;
}

tr:nth-child(even){
    background:#f8fafc;
}

tr:hover{
    background:#e0f2fe;
}

</style>

</head>

<body>

<div class="header">
<h1>🎓 ระบบฐานข้อมูลนักศึกษา</h1>
<p>Student Database System</p>
</div>

<div class="container">

<div class="card">

<h2>จำนวนนักศึกษาทั้งหมด ${result.rows.length} คน</h2>

<table>

<tr>
<th>ลำดับ</th>
<th>รหัสนักศึกษา</th>
<th>ชื่อ-นามสกุล</th>
</tr>

${rows}

</table>

</div>

</div>

</body>
</html>
`);
  } catch (err) {
    console.error(err);

    res.end(`
    <h1>เกิดข้อผิดพลาด</h1>
    <pre>${err.message}</pre>
    `);
  }
});

server.listen(port, () => {
  console.log("Server running on port " + port);
});
