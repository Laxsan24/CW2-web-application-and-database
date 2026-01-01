import express from "express";
const app = express();
const PORT = 3000;

import bodyParser from "body-parser";
app.use(bodyParser.json());

app.use(express.static("public"));


import {MongoClient, ServerApiVersion} from 'mongodb';
const connectionURL = "mongodb://127.0.0.1:27017?retryWrites=true&w=majority";
const client = new MongoClient(connectionURL, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: false,
        deprecationErrors: true
    }
});


const database = client.db('cw2');

const usersCollection = database.collection('users');
const contentsCollection = database.collection('contents');
console.log("connected to MongoDB");

import expressSession from 'express-session';
app.use(expressSession({
    secret: "cst 2120 secret",
    cookie: {maxAge: 60000},
    resave: false,
    saveUninitialized: true
}))


app.post('/M00863760/users', async (req, res) => { 
    
    const newUser = req.body;
    console.log(newUser)

    if(!newUser.username || !newUser.password){
        return res.send({registration: false, message: "Missing username and/or password"});
    } 

    const user = await usersCollection.findOne({username: newUser.username});
    if(user){
        return res.send({error: true, message: "Username already taken"});
    } 
  

    const result = await usersCollection.insertOne({username: newUser.username, password: newUser.password});
    console.log(result);
    res.send({error: false, message: "REgistration successful"});

});


app.post('/M00863760/login', async (req, res) => { 
    
    const loginUser = req.body;

    if(!loginUser.username || !loginUser.password){
        return res.send({registration: false, message: "Missing username and/or password"}); 
    }

    const user = await usersCollection.findOne({$and: [{username: loginUser.username}, {password: loginUser.password}]});
    if(user){
        req.session.username = loginUser.username;
        res.send({login: true, username: loginUser.username})
    }
    else{
        res.send({login: false, message: "Username and/or password incorrect"})
    }
   
});

app.get('/M00863760/login', async (req, res) => { 
    if(req.session.username){
        res.send({login: true, username: req.session.username})
    
    }
    else {
        res.send({login: false});
    
    } 
    }); 


app.delete('/M00863760/login', async (req, res) => { 
    if(!req.session.username)
        return res.send({error: true,message: "you need to log in"});
    else{
    req.session.destroy();
    res.send({login: false, message: "Logged out"});
    }
    
});

app.post('/M00863760/contents', async (req, res) => { 
    if(!req.session.username)
        return res.send({error: true,message: "you need to log in before posting contents"});
        

    const newContents = req.body;
    if(!newContents.title || !newContents.text){
        return res.send({error: false, message: "Content posted"});
        
    }

 
});



app.get('/M00863760/contents', (req, res) => { 
    res.send({ share: 'Posted Contents' }); 
});


app.post('/M00863760/follow', (req, res) => {
    const newUser = req.body;
    console.log(newUser)

    res.send({ Follow: 'Following user' });

});
app.delete('/M00863760/follow', (req, res) => {
    res.send({ Follower_Removed: 'User unfollowed' });


});
app.get('/M00863760/users/search', (req, res) => {
    res.send({ login: 'Searching users' });
    
}); 

app.get('/M00863760/contents/search', (req, res) => {
    res.send({ login: 'Contents searched' });


});



app.listen(PORT, () => {
    console.log(`The server is running on http://localhost:${PORT}`);
});

