/* global $, sessionStorage */
$(document).ready(runProgram);
function runProgram() {
  ////////////////////////////////////////////////////////////////////////////////
  //////////////////////////// SETUP /////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////

  // Constant Variables
  const FRAME_RATE = 60;
  const FRAMES_PER_SECOND_INTERVAL = 1000 / FRAME_RATE;
  const KEYS = {
    W: "w",
    S: "s",
    UP: "ArrowUp",
    DOWN: "ArrowDown"
  };

  const boardWidth = Math.ceil($("#board").width()); //This is the right edge of the board//
  const boardHeight = Math.ceil($("#board").height()); //This is the bottom edge of the board//
  const boardTop = 0; // The number 0 represents the top edge of the board//
  const boardLeft = 0; // The number 0 represents the left edge of the board//

  // Game Item Objects
  const paddle1 = MakePaddle("#paddle1");
  const paddle2 = MakePaddle("#paddle2");
  
  const gameBall = {
    id: "#gameBall",
    width: $("#gameBall").width(),
    height: $("#gameBall").height(),
    x: parseFloat($("#gameBall").css("left")),
    y: parseFloat($("#gameBall").css("top")),
    speedX: 5,
    speedY: 5
  };
  
  // one-time setup
  let interval = setInterval(newFrame, FRAMES_PER_SECOND_INTERVAL); // execute newFrame every 0.0166 seconds (60 Frames per second)
  $(document).on("ready", ballTragectory);
  $(document).on("keydown", handleKeyDown);
  $(document).on("keyup", handleKeyUp);
  ////////////////////////////////////////////////////////////////////////////////
  ///////////////////////// CORE LOGIC ///////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////

  /* 
  On each "tick" of the timer, a new frame is dynamically drawn using JavaScript
  by calling this function and executing the code inside.
  */
  function newFrame() {
    moveGameItems();
    collision();
    redrawGameItems();
    winCondition();
  }

  /* 
  Called in response to events.
  */
 //This function detects if specific key was pressed//
  function handleKeyDown(event) {
    if (event.key === KEYS.W) {
      paddle1.speedY = -5;
    } else if (event.key === KEYS.S) {
      paddle1.speedY = 5;
    }

    //Code for the second paddle//
    if (event.key === KEYS.UP) {
      paddle2.speedY = -5;
    } else if (event.key === KEYS.DOWN) {
      paddle2.speedY = 5;
    }
  }

  //This function detects if specific key was released//
  function handleKeyUp(event) {
    if (event.key === KEYS.W) {
      paddle1.speedY = 0;
    } else if (event.key === KEYS.S) {
      paddle1.speedY = 0;
    }

    //Code for the second paddle//
    if (event.key === KEYS.UP) {
      paddle2.speedY = 0;
    } else if (event.key === KEYS.DOWN) {
      paddle2.speedY = 0;
    }
  }

  //This function determines the tragrctory of the ball when the game starts
  function ballTragectory() {
    let direction = Math.ceil(Math.random()*2);
    if (direction === 1) {
      gameBall.speedX *= -1;
    } else {
      gameBall.speedY *= -1;
    }
  }

  /*This functions detects if any player's score has exceeded 11,
     if so, it ends the game*/
  function winCondition() {
    if (paddle1.points === 11 || paddle2.points === 11) {
      endGame();
    }    
  }
  ////////////////////////////////////////////////////////////////////////////////
  ////////////////////////// HELPER FUNCTIONS ////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////
  
  //This function makes the paddle//
  function MakePaddle(id) {
    const paddleInstance = {};
    paddleInstance.id = id;
    paddleInstance.width = $(id).width();
    paddleInstance.height = $(id).height();
    paddleInstance.x = parseFloat($(id).css("left"));
    paddleInstance.y = parseFloat($(id).css("top"));
    paddleInstance.speedY = 0;
    paddleInstance.points = 0;
    return paddleInstance;
  }

  //This function moves the game items in code//
  function moveGameItems(){
    gameBall.x += gameBall.speedX;
    gameBall.y += gameBall.speedY;
    paddle1.y += paddle1.speedY;
    paddle2.y += paddle2.speedY;
  }

  //This function redraws the game items to their new position//
  function redrawGameItems() {
    $("#gameBall").css("top", gameBall.y);
    $("#gameBall").css("left", gameBall.x);
    $("#paddle1").css("top", paddle1.y);
    $("#paddle2").css("top", paddle2.y);
  }

  //This function detects the collision for the ball + wall and ball + paddle.
  function collision() {
    //////////////////////
    ////WALL COLLISION////
    //////////////////////
    gameBall.bottom = gameBall.y + gameBall.height;
    gameBall.right = gameBall.x + gameBall.width;

    ////BALL COLLISION////
  
    if (gameBall.bottom > boardHeight) {
      gameBall.speedY *= -1;
    } else if (gameBall.y < boardTop) {
      gameBall.speedY *= -1;
    }
  
    ////PADDLE COLLISION////
    paddle1.bottom = paddle1.y + paddle1.height;
    paddle2.bottom = paddle2.y + paddle2.height;

    if (paddle1.y < boardTop || paddle1.bottom > boardHeight) {
      paddle1.y -= paddle1.speedY;
    }

    if (paddle2.y < boardTop || paddle2.bottom > boardHeight) {
      paddle2.y -= paddle2.speedY;
    }

    ///////////////////////////////
    ////PADDLE + BALL COLLISION////
    ///////////////////////////////
    paddle1.right = paddle1.x + paddle1.width;
    paddle2.right = paddle2.x + paddle2.width;

    if (gameBall.x <= paddle1.right 
      && gameBall.bottom <= paddle1.bottom 
      && gameBall.y >= paddle1.y) {
        gameBall.x -= gameBall.speedX;
        gameBall.speedX *= -1;
    }

    if (gameBall.right >= paddle2.x 
      && gameBall.bottom <= paddle2.bottom 
      && gameBall.y >= paddle2.y) {
        gameBall.x -= gameBall.speedX;
        gameBall.speedX *= -1;
    }
    /////////////////////
    ////DETECT POINTS////
    /////////////////////
    /*This checks if the ball has went behind either paddle 
      and grants the points*/
    if (gameBall.x < paddle1.x || gameBall.right > paddle2.right) {
      grantPoints();
      resetBoard();
    }
  }

  //This function allows for the players to gain ponits
  function grantPoints() {
    //If player 1 misses the ball//
    if (gameBall.x < paddle1.x) {
      paddle1.points--;
      paddle2.points++;
      if (paddle1.points < 0) {
        paddle1.points = 0;
      }
      $("#player1Score").text(paddle1.points);
      $("#player2Score").text(paddle2.points);
    }

    //if player 2 misses the ball//
    if (gameBall.right > paddle2.right) {
      paddle1.points++;
      paddle2.points--;
      if (paddle2.points < 0) {
        paddle2.points = 0;
      }
      $("#player1Score").text(paddle1.points);
      $("#player2Score").text(paddle2.points);
    }
  }

  //This function when called, resets the ball and paddles to their original position//
  function resetBoard() {
    gameBall.x = boardWidth / 2;
    gameBall.y = boardHeight / 2;
    paddle1.y = boardHeight / 2 - (paddle1.height / 2);
    paddle2.y = boardHeight / 2 - (paddle2.height / 2);
  }

  //This function when called, ends the game//
  function endGame() {
    // stop the interval timer
    clearInterval(interval);

    alert("The Game is Over!!!");
    alert("Hit the refresh key to Play Again.");
    $("#player1Score").text(0);
    $("#player2Score").text(0);


    // turn off event handlers
    $(document).off();
  }
}
