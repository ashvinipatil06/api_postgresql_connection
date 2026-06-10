const {Client}=require('pg');
const express=require('express');

const app=express();
app.use(express.json());

app.get('/status', (req, res) => {
    res.json({
        status: 'ok',
        service: 'api_postgresql_connect',
        time: new Date().toISOString(),
    });
});

const conn=new Client({
    host:'localhost',
    user:'postgres',
    port:5432,
    password:'ashvini',
    database:'practicedb',
});

conn.connect().then(()=>console.log("Connected to DB"))

app.post('/postData',(req,res)=>{
    const {name, id}=req.body;

    const insert_query='INSERT INTO demotable (name,id) VALUES ($1, $2)';

    conn.query(insert_query, [name,id], (err, result)=>{
        if(err)
            {
            res.send(err)
            }else{
                console.log(result);
                res.send("Data inserted successfully");
            }
    })
})


app.get('/fetchData',(req,res)=>{
    const select_query='SELECT * FROM demotable';
 
    conn.query(select_query, (err, result)=>{
        if(err)
        {
            res.send(err)
        }else{
            res.send(result.rows)
        }
})
})

app.get('/fetchDataById/:id',(req,res)=>{
    const id=req.params.id
    const fetch_query='SELECT * FROM demotable WHERE id = $1';

    conn.query(fetch_query, [id], (err, result)=>{
        if(err)
        {
            res.send(err)
        }else{
            res.send(result.rows)
        }
    })
})

app.put('/updateData/:id', (req,res)=>{
const id=req.params.id;
const name=req.body.name;

const update_query='UPDATE demotable SET name = $1 WHERE id = $2';

conn.query(update_query, [name, id], (err, result)=>{
    if(err)
    {
        res.send(err)
    }else{
        res.send("Data updated successfully")
    }
})
})

app.delete('/deleteData/:id', (req,res)=>{
    const id=req.params.id;
    const delete_query='DELETE FROM demotable WHERE id = $1';

    conn.query(delete_query, [id], (err, result)=>{
        if(err)
        { 
            res.send(err)
        }
        else{
            res.send("Data deleted successfully")
        }
    })
})

app.listen(9000, ()=>{
    console.log("Server is running on port 9000");
})