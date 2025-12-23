const http2 = require('node:http2');
const fs = require('fs');
const express = require('express');

const app = express();
app.get('/', (req, res) => {
    res.send('Hello HTTP/1 with Express!');
});


app.listen(9001, (error, address) => {
    if (error) console.log(error)
    console.log("THE SERVER IS RUNNING  ON ", address)
})