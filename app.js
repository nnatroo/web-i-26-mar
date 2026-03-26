const express = require('express')
const app = express()
const port = 3000

app.use((req, res, next) => {
    console.log('Time:', Date.now());
    console.log('Method:', req.method);
    console.log('URL:', req.url);
    next();
});

app.use(express.json())

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.post('/', (req, res) => {
    console.log(req.body)
    res.send('Hello World!')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
