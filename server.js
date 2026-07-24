*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:'Kanit',sans-serif;
}

body{
    background:#f1f5f9;
    min-height:100vh;
    padding:40px;
}

/* กล่องหลัก */
.container{
    width:1100px;
    margin:auto;
    background:#fff;
    border-radius:20px;
    overflow:hidden;
    box-shadow:0 15px 40px rgba(0,0,0,.12);
}

/* Header */
.header{
    background:linear-gradient(135deg,#1e3a8a,#2563eb);
    color:#fff;
    padding:35px;
    text-align:center;
}

.header h1{
    font-size:40px;
    margin-bottom:8px;
}

.header p{
    opacity:.9;
    font-size:16px;
}

/* ส่วนบน */
.top{
    display:flex;
    justify-content:space-between;
    align-items:center;
    padding:25px 30px;
    flex-wrap:wrap;
    gap:15px;
}

/* การ์ด */
.total{
    background:#2563eb;
    color:#fff;
    padding:15px 25px;
    border-radius:15px;
    font-size:18px;
    box-shadow:0 8px 20px rgba(37,99,235,.3);
}

/* ค้นหา */
.search input{
    width:320px;
    padding:14px 20px;
    border:2px solid #dbeafe;
    border-radius:50px;
    font-size:15px;
    transition:.3s;
}

.search input:focus{
    border-color:#2563eb;
    box-shadow:0 0 10px rgba(37,99,235,.2);
    outline:none;
}

/* ตาราง */
table{
    width:100%;
    border-collapse:collapse;
}

th{
    background:#2563eb;
    color:#fff;
    padding:18px;
    font-size:16px;
}

td{
    padding:16px;
    text-align:center;
    border-bottom:1px solid #eee;
}

tbody tr{
    transition:.3s;
}

tbody tr:nth-child(even){
    background:#f8fafc;
}

tbody tr:hover{
    background:#dbeafe;
}

/* Footer */
.footer{
    background:#f8fafc;
    color:#666;
    text-align:center;
    padding:18px;
}
