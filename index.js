// index.js
// where your node app starts

require('dotenv').config();
var express = require('express');
var app = express();

var cors = require('cors');
app.use(cors({ optionsSuccessStatus: 200 }));

app.use(express.static('public'));

app.get('/', function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});

// test route
app.get('/api/hello', function (req, res) {
  res.json({ greeting: 'hello API' });
});

// MAIN REQUEST HEADER PARSER MICROSERVICE
app.get('/api/whoami', function (req, res) {
  let ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;

  // handle multiple IPs (FCC fix)
  if (ip && ip.includes(',')) {
    ip = ip.split(',')[0].trim();
  }

  res.json({
    ipaddress: ip,
    language: req.headers['accept-language'],
    software: req.headers['user-agent']
  });
});

// listen for requests :)
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});