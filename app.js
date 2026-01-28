const express = require('express');
const app = express();
const users = require('./data/users');
const path = require('path');
const methodOverride = require('method-override');
app.use(express.static(path.join(__dirname,'public')))
app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'));
app.set('view engine','ejs');
app.get('/',(req,res)=>{
    res.render('home')
})

app.get('/users',(req,res)=>{
    res.render('index',{users})
})

app.get('/users/new',(req,res)=>{
    res.render('new');
})

app.get('/users/:id',(req,res)=>{
   const {id} = req.params;
   let user = users.find((item) => item.id === parseInt(id));
   if(!user) return res.status(404).send('User not found');
   res.render('show',{user});
});
app.post('/users',(req,res)=>{
    const {name, age, password, city} = req.body;
    let id = 1;
    if(users.length > 0){
        id = users[users.length - 1].id + 1;
    }
    
    users.push({
        id, name, password, age, city
    });
    res.redirect('/users');
})
app.get('/users/:id/edit',(req,res)=>{
    const {id} = req.params;
    let user = users.find((item) => item.id === parseInt(id));
    if(!user) return res.status(404).send('User not found');
    res.render('edit',{user});
})



app.patch('/users/:id',(req,res)=>{
    const {id} = req.params;
    let user = users.find((item) => item.id === parseInt(id));
    if(!user) return res.status(404).send('User not found');
    const {name, age, city, password} = req.body;
    user.name = name;
    user.age = age;
    user.city = city;
    user.password = password;
    res.redirect('/users');
})

app.delete('/users/:id',(req,res)=>{
    const {id}=req.params;
    const idx=users.findIndex((u)=>u.id===parseInt(id));
    if(idx===-1) return res.status(404).send('user not found');
    users.splice(idx,1);
    res.redirect('/users');
})

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});




