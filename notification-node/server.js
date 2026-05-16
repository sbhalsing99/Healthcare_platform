const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.post('/notify', (req,res)=>{
  res.json({
    message:'Notification Sent'
  });
});

app.listen(5000, ()=>{
  console.log('Node Service Running');
});
