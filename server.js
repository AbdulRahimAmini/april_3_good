const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.json());
app.use(express.static('public'));

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("Mongo Connected"))
.catch(err=>console.log(err));

const User = mongoose.model('User', new mongoose.Schema({
  username:String,
  password:String
}));

const Data = mongoose.model('Data', new mongoose.Schema({
  data:Object
}));

app.post('/api/login', async(req,res)=>{
  const {username,password}=req.body;
  const user = await User.findOne({username,password});
  res.json({ok:!!user});
});

app.post('/api/save', async(req,res)=>{
  await Data.deleteMany({});
  await Data.create({data:req.body});
  res.json({ok:true});
});

app.get('/api/load', async(req,res)=>{
  const d = await Data.findOne();
  res.json(d?d.data:{});
});

app.listen(process.env.PORT||3000);
