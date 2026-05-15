const express =require("express");
const cars =require("cors");
const app = express();
app.use(cors());
app.use((req,res,next)=>{
  const start =Date.now();
  res.on("finish", ()=>{
    const duration = Date.now()-start;
    console.log('response time: ${duration} ms');
  });
  next();
})
app.get("/api/data",(req,res)=>{
  res.json({
    message: "API working",
    time: new Date()
  });
});
const PORT = process.env.PORT || 3000;
app.listen(PORT,()=>{
  console.log("server running");
});
