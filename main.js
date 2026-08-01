const express = require("express");
const app = express();
const fs = require("node:fs");
const port = 3000;

app.use(express.json());


app.post('/addUser', (req, res) => {
    const users = JSON.parse(fs.readFileSync('users.json', 'utf-8'));
    const newUser = req.body;
    const userExisting = users.find(user => user.email === newUser.email);
    if (userExisting) {
        return res.status(400).send({ message: "User Already Exists" });
    }
    else {
        users.push(newUser);
        fs.writeFileSync('users.json', JSON.stringify(users, null, 2));
        res.status(201).send({ message: "User Added Successfully" });
    }

});



app.patch('/updateUser/:id', (req, res) => {
    const users = JSON.parse(fs.readFileSync('users.json', 'utf-8'));
    const id = req.params.id;
    const updatedUser = req.params;
    const userExisting = users.find(user => user.id === Number(id));
    if (!userExisting) {
        return res.status(400).send({ message: "User does not exist" });
    }
    else {
        userExisting.name = req.body.name;
        userExisting.email = req.body.email;

        fs.writeFileSync('users.json', JSON.stringify(users, null, 2));
        res.status(201).send({ message: "User Updated Successfully" });
    }

});



app.delete('/deleteUser/:id', (req, res) => {
    const users = JSON.parse(fs.readFileSync('users.json', 'utf-8'));
    // const newUser=req.body;
    const id = req.params.id;
    const userExisting = users.find(user => user.id === Number(req.params.id));
    if (userExisting) {
        const updatedUsers = users.filter(user => user.id !== Number(req.params.id));
        fs.writeFileSync('users.json', JSON.stringify(updatedUsers, null, 2));
        return res.status(200).send({ message: "User deleted successfully" });
    
     
}
else {
    // users.push(newUser);
    // fs.writeFileSync('users.json',JSON.stringify(users,null,2));
    res.status(400).send({ message: "User does not exist" });
}


});



app.get('/getUserbyname/:name', (req, res) => {
    const users = JSON.parse(fs.readFileSync('users.json', 'utf-8'));
    const name= req.params.name;
   
    const userExisting = users.find(user => user.name.toLowerCase() === name.toLowerCase());
    if (userExisting) {
        return res.status(200).send({ message: "User Found", user: userExisting });
    }
    else {
       
        res.status(404).send({ message: "User Not Found" });
    }

});


app.get('/getUsers', (req, res) => {
    const users = JSON.parse(fs.readFileSync('users.json', 'utf-8'));

    return res.status(200).send({message:"All Users",users:users})
   

});


app.get('/getUsers/filter', (req, res) => {
    const users = JSON.parse(fs.readFileSync('users.json', 'utf-8'));
    const minAge=req.query.minAge;
    const filteredUsers =users.filter(user=>user.age>=Number(minAge));
    if(filteredUsers.length){
        return res.status(200).send(filteredUsers);
    }
   else{
    res.status(404).send({ message: "No Users Found " });
   }
    
   

});



app.get('/User/:id', (req, res) => {
    const users = JSON.parse(fs.readFileSync('users.json', 'utf-8'));
    const id = req.params.id;
    // const updatedUser = req.params;
    const userExisting = users.find(user => user.id === Number(id));
    if (!userExisting) {
        return res.status(400).send({ message: "User does not exist" });
    }
    else {
        return res.status(200).send({message:"User Found",user:userExisting});
    }

});


// Note: The API below does not work
// app.all('*',(req,res)=>{
//     res.status(404).send({message:"Inavalid Route"});

// }

// )
// 





app.listen(port, () => {
    console.log(`Server is running on port ${port}🎉`);
})

