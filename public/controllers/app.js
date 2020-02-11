var app = angular.module('myApp', []);
app.controller('appController', function( $scope, $http, $timeout, $q) {
  
  console.log('Marble Game!');

  var cards = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
  var suits = ["\u2666", "\u2665", "\u2660", "\u2663"];
  $scope.colorChoice = {taken: true};

  function getDeck()
  {
    $scope.deck = new Array();

    for(var i = 0; i < suits.length; i++)
    {
      for(var x = 0; x < cards.length; x++)
      {
        var card = {Value: cards[x], Suit: suits[i]};
        $scope.deck.push(card);
      }
    }

    //return deck;
  }

  $scope.shuffle = function()
  {
    // for 1000 turns
    // switch the values of two random cards
    for (var i = 0; i < 1000; i++)
    {
      var location1 = Math.floor((Math.random() *  $scope.deck.length));
      var location2 = Math.floor((Math.random() *  $scope.deck.length));
      var tmp =  $scope.deck[location1];

      $scope.deck[location1] =  $scope.deck[location2];
      $scope.deck[location2] = tmp;
    }
    //renderDeck();
  }

  function _getColors(){
    $http.get('/game/color').then(
      function(res) { $scope.colors = res.data; console.log("Colors: ", $scope.colors); },
      function (err) { console.log('Error getting colors'); }
    );
  }

  $scope.choose_color = function(color){
    console.log('choose color: ', color.color);
    $scope.colorChoice = color;
  }

  $scope.confirm_color = function(){
    if($scope.colorChoice){
      $scope.colorChoice.taken = true;
      $http.put('/game/update/color', $scope.colorChoice).then(
        function(res) { _getColors(); },
        function (err) { console.log('Error saving list item'); }
      );
    }
  }

  $scope.reset_choices = function(){
    for(var i = 0; i < $scope.colors.length; i++){
      $scope.colors[i].taken = false;
      $http.put('/game/update/color', $scope.colors[i]).then(
        function(res) { },
        function (err) { console.log('Error saving list item'); }
      );
    }
    $scope.colorChoice = null;
    _getColors();
  }

  function renderDeck()
  {
    //document.getElementById('deck').innerHTML = '';

    for(var i = 0; i <  $scope.deck.length; i++)
    {
      var card = document.createElement("div");
      var icon = '';
      if ( $scope.deck[i].Suit == 'hearts')
      icon='&hearts;';
      else if ( $scope.deck[i].Suit == 'spades')
      icon = '&spades;';
      else if ( $scope.deck[i].Suit == 'diamonds')
      icon = '&diams;';
      else
      icon = '&clubs;';

      card.innerHTML =  $scope.deck[i].Value + '' + icon;
      card.className = 'card';
      //document.getElementById("deck").appendChild(card);
    }
  }

  function load()
  {
    getDeck();
    $scope.shuffle();
    //renderDeck();
    _getColors();
  }
  load();
  

});