import app from './server.js'
import router from './routes/index.js'
import cors from 'cors'
// routes controller models , db connect 

// route define 

app.use("/api/v1",router)
