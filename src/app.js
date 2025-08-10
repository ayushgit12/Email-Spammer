
import express from 'express';
import cors from 'cors';
import userRouter from './user.routes.js'
import dotenv from 'dotenv';


dotenv.config({
  path: './.env'
})



const app = express();

app.listen(8000, ()=>{
  console.log(`App is listening on port: 8000`);
})

app.use(cors({
     origin: "*",
     credentials: true
}));

app.use(express.json({
  limit: '16kb'
}));


app.use('/', userRouter);

export {app};