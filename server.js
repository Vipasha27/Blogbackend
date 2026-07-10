// const express= require('express');
// const app= express();
// app.get('/student', (req,res)  => {
//     //to show the response with status code
//     res.status(200).send('it is the Student api');
// });

// app.get('/faculty', (req,res)  => {
//     //to show the response with status code
//     res.status(200).send('it is the Faculty api');
// });

// app.get('/admin', (req,res)  => {
//     //to show the response with status code
//     res.status(200).send('it is the Admin api');
// });
// app.listen(3000, () => {
//     console.log('application running on code 3000')
// }); 
// const express=require('express');
// const mongoose=require('mongoose');
// const app=express();
// app.use(express.json())
// //to establish the mongodb connection with express
// mongoose.connect("mongodb://Vipasha27:Vipasha27%40@ac-vasoh32-shard-00-00.g4hmmge.mongodb.net:27017,ac-vasoh32-shard-00-01.g4hmmge.mongodb.net:27017,ac-vasoh32-shard-00-02.g4hmmge.mongodb.net:27017/?ssl=true&replicaSet=atlas-xxa7bp-shard-0&authSource=admin&appName=Cluster0/blogdb")

import express from "express";
import mongoose from"mongoose";
import dotenv from"dotenv";


// to load env comfiguration
dotenv.config()
const app=express()
app.use(express.json())
//  to establish the mongodb collection with express
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("mongo database connected successfully")
})
.catch(
    err =>console.error("error is ",err.message)
)
// cretae a blog schema with title and description
const blogSchema=new mongoose.Schema({
    title:{type:String,required:true},
    description:{type:String,required:true}
})
const Blog=mongoose.model("Blog",blogSchema);
// create insert Blog API
app.post('/',async (req,res)=>{
    // to handle the error using try catch
    try {
        const blog= await Blog.create(req.body)
res.status(201).json(blog)
    } 
    catch (error){
    res.status(400).json({error:error.message}) 
        
    }
})

app.listen(process.env.PORT, ()=>{
    console.log("server is running on", process.env.PORT)
})













