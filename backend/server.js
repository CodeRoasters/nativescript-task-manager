const express = require('express');
const cors = require('cors');
const { DatabaseSync } = require('node:sqlite');
const path = require('node:path');
const db = new DatabaseSync(process.env.DB_PATH || path.join(__dirname,'tasks.sqlite'));
db.exec('CREATE TABLE IF NOT EXISTS tasks (id INTEGER PRIMARY KEY, title TEXT NOT NULL, description TEXT NOT NULL, completed INTEGER DEFAULT 0, priority TEXT)');
const insert = db.prepare('INSERT OR IGNORE INTO tasks(id,title,description,completed) VALUES (?,?,?,?)');
insert.run(1001,'Estudiar NativeScript','Repasar el modulo 1',1);
insert.run(1002,'Crear aplicacion movil','Completar la practica',0);
insert.run(1003,'Aprender Redux','Practicar acciones y estado',0);
const app = express(); app.use(cors());
app.get('/tasks',(req,res)=>{
 const search = String(req.query.search || '').toLowerCase();
 const rows = db.prepare('SELECT * FROM tasks WHERE instr(lower(title || \' \' || description), ?) > 0 OR ? = \'\' ORDER BY id').all(search,search);
 res.json(rows.map(t=>({...t,completed:!!t.completed})));
});
app.listen(Number(process.env.PORT || 3000),'0.0.0.0',()=>console.log('Task API ready'));
