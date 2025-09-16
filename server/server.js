const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const cookieParser = require('cookie-parser');


mongoose.connect("mongodb+srv://kruthianu66:Kruthiyukthi.06102004@cluster0.nmdsi2t.mongodb.net/").then(()=>{
    console.log("Connected to MongoDB");
}).catch((err)=>{
    console.log("Error connecting to MongoDB",err);
});


const app=express();
const PORT=8000;
app.use(
    cors({
        origin:"http://localhost:5173/",
        methods:["GET","POST","PUT","DELETE"],
        allowedHeaders:
        ["Content-Type","Authorization","Cache-Control","Expires","X-Requested-With","Accept","Pragma"],
        credentials:true,
    })
)

app.use(express.json());
app.use(cookieParser());    

app.get('/',(req,res)=>{
    res.send("Hello from server");
});
app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});
