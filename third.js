import express from 'express';

const app=express();

app.listen(5050,()=>console.log("Server is running"));

app.use(express.json());
app.use(express.urlencoded({ extended:false }));

let tasks=[];
let taskId=1;

app.post('/tasks/create',(req,res)=>{
    const task={
        id:taskId++,
        title:req.body.title,
        completed:false
    };
    tasks.push(task);
    return res.status(201).send({ message:"Task Created Succesfully" });
});

app.route('/tasks/:id').put((req,res)=>{
    const id=Number(req.params.id);
    const task=tasks.find(t=>t.id===id);
    task.completed=true;
    return res.json({ msg:"Task Completed" });
}).delete((req,res)=>{
    const id=Number(req.params.id);
    tasks.filter(task=>task.id!==id);
    return res.json({ msg:"Task Deleted" });
});

app.get('/tasks',(req,res)=>{
    return res.json(tasks);
});
 
app.get('/',(req,res)=>{
    return res.end("Welcome to the Task Manager API");
});

