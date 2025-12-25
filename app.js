import express from 'express';

import {config} from 'dotenv';
config({path: `.env.${process.env.NODE_ENV || 'development'}.local`});

const app=express()
app.get('/',(req,res)=>{
    res.send('welcome to the subscription');
});

app.listen(process.env.PORT,()=>{
    console.log(`http://localhost:${process.env.PORT}`);
});

export default app;