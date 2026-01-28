require("dotenv").config();
const express=require("express");
const cors = require("cors");
const connectDb=require("./config/db.cjs")
const mainPageRoutes=require("./routes/mainpage.routes.cjs")
const analysisRoutes=require("./routes/analysis.routes.cjs")
const User=require("./models/user.cjs")
const app=express();

connectDb()
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true               
}));
app.use(express.json({ limit: '50mb' })); 
app.use(express.urlencoded({ limit: '50mb', extended: true }));

app.use("/api/mainPage",mainPageRoutes)
app.use("/api/analysis",analysisRoutes)

app.post('/User',async (req,res)=>{
    try{
        const user=await User.create(req.body);
        res.status(201).json();
    }catch(err){
        res.status(400).json({error:err.message})
    }
});
const port=process.env.PORT||5000
app.listen(port,()=>{
    console.log(`Server running on http://localhost:${port}`);
});
