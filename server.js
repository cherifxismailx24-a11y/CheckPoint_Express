const express = require('express');
const app = express();
const port = 5000

const testime =(req, res, next) =>{
  const currentDate = new Date()
  const currentHour = currentDate.getHours()
  const currentDay = currentDate.getDay()
  console.log(currentHour)
  if (currentHour >= 17 || currentHour <= 9 || currentDay == 0 || currentDay == 6) {
    return res.send('Service unavailable')
  }
  next()
}

app.use(testime)
app.get('/', (req, res) => {
  //console.log(__dirname)
  res.sendFile(__dirname + '/src/index.html');
});

app.get('/contact',(req, res)=>{
  //console.log(__dirname)
  res.sendFile(__dirname + '/src/Contact-Us.html')
})

app.get('/services',(req, res)=>{
  //console.log(__dirname)
  res.sendFile(__dirname + '/src/Services.html')
})
app.listen(port, console.log(`Server is running at ${port}`))