import express from 'express';
import fs from 'fs'; 
import users from './MOCK_DATA.json' with { type:'json' };
const app=express();

app.use(express.urlencoded({extended: false}));

app.get('/users',(req,res)=>{
    const html=`
        <ul>
            ${users.map(user=>`<li>${user.first_name}</li>`).join('')}
        </ul>
    `;
    res.send(html);
});

app.get('/api/users',(req,res)=>{
    res.send(users);
});

app.route('/api/users/:id').get((req,res)=>{
    const id=Number(req.params.id);
    const user=users.find(user=>user.id===id);
    return res.json(user);
}).delete((req,res)=>{
    return res.json({status:"pending"});
}).patch((req,res)=>{
    return res.json({status:"pending"});
})

app.post('/api/users',(req,res)=>{
    const body=req.body;
    users.push({...body,id:users.length+1});
    fs.writeFile('./MOCK_DATA.json',JSON.stringify(users),(err,data)=>{
        return res.json({status:"success"});
    });
});


app.get('/',(req,res)=>{
    res.send("hello from home page");
});

app.get('/about',(req,res)=>{
    res.send("You are visiting are the about page");
});

app.listen(3000);