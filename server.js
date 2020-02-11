const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const app = express();
var colorModel = require('./color');

app.use(express.static('./public'));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

/*app.get('/', (req, res) => {
    res.send('An alligator approaches!');
});*/

app.get('/game/:color', function (req, res) {
  var model = colorModel;
  
  model.find({}).lean().exec(function (err, color) {
    if (err) console.log('Error getting color:', err);
    else res.json(color);
  });
});

app.put('/game/:color', function (req, res) {
  var item = req.body
    , model = colorModel;
    
  console.log('Adding item to list ', item);
  var instance = new model(item);
  instance.save(function (err) {
    if (err) { console.log('Error saving to list'); res.status(502).end(); }
    else res.end();
  });
});

app.put('/game/update/:color', function (req, res) {
  var item = req.body
    , model = colorModel;

  console.log('updating item from list ', item.color);
  model.findOneAndUpdate({ "_id": item._id }, {taken: item.taken}, function (err) {
    if (err) { console.log('Error finding item', err); res.status(502).end(); }
    else res.end();
  });
});

app.listen(3000, () => console.log('App listening on port 3000!'));

mongoose.connect('mongodb://localhost/marblegame', { useNewUrlParser: true }).then(
  function (db) {
    app.db = mongoose.connection;
    console.log('Connected to the database!!');
  },
  function (err) {
    console.log('Error connecting to the database!');
  }
);
