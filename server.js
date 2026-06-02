const express = require('express')

const app =express()


app.use("/",(req,res)=>res.send("hi this is working"))

app.listen('8040',()=>console.log("port run on 3000"))