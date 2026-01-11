import express from 'express';

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

let notes = [];
let nextId = 1;

app.listen(8000, () => console.log("Server is running"));

app.get('/', (req, res) => {
    return res.send("Welcome to Notes API");
});

app.post('/notes', (req, res) => {
    if (!req.body.title || !req.body.content) {
        return res.status(400).json({ 
            error: "Title and content are required" 
        });
    }

    const newNote = {
        id: nextId++,
        title: req.body.title,
        content: req.body.content
    };

    notes.push(newNote);
    return res.status(201).json(newNote);
});

app.get('/notes',(req,res)=>{
    return res.json(notes);
});

app.put('/notes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const note = notes.find(n => n.id === id);
    
    if(!note)
    return res.status(404).json({ error: "Note not found" });

    if (!req.body.title || !req.body.content)
    {
        return res.status(400).json({ 
            error: "Title and content are required" 
        });
    }

    note.title = req.body.title;
    note.content = req.body.content;

    return res.json(note);
});

app.delete('/notes/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const initialLength = notes.length;
    notes = notes.filter(n => n.id !== id);

    if (notes.length === initialLength) {
        return res.status(404).json({ error: "Note not found" });
    }

    return res.json({ message: "Note deleted successfully" });
});