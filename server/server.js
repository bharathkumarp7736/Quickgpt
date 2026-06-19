import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './configs/db.js';
import userRouter from './routes/userRoutes.js';
import ChatRouter from './routes/chatRoutes.js';
import messageRouter from './routes/messageRoutes.js';
import creditRouter from './routes/creditsRoutes.js';
import { stripeWebHooks } from './controllers/webHooks.js';

const app = express();

await connectDB()

//STRIPE WEBHOOKS
app.post('/api/stripe',express.raw({type:'application/json'}),stripeWebHooks)

//middleware
app.use(cors())
app.use(express.json())

//routes
app.get('/',(req,res)=>res.send("Server is Live!"))
app.use('/api/user',userRouter)
app.use('/api/chat',ChatRouter)
app.use('/api/message',messageRouter)
app.use('/api/credit',creditRouter)


const PORT = process.env.PORT || 3000

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})