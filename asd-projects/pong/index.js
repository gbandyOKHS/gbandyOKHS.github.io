/* global $, sessionStorage */

$(document).ready(runProgram); // wait for the HTML / CSS elements of the page to fully load, then execute runProgram()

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

  console.log(paddle1, paddle2, gameBall);
  
  // one-time setup
  let interval = setInterval(newFrame, FRAMES_PER_SECOND_INTERVAL); // execute newFrame every 0.0166 seconds (60 Frames per second)
  $(document).on("ready", ballTragectory);
  $(document).on("keydown", handleKeyDown);
  $(document).on("keyup", handleKeyUp);
  $("#testLine").hide();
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
  }

  /* 
  Called in response to events.
  */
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
  ////////////////////////////////////////////////////////////////////////////////
  ////////////////////////// HELPER FUNCTIONS ////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////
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

  function moveGameItems(){
    gameBall.x += gameBall.speedX;
    gameBall.y += gameBall.speedY;
    paddle1.y += paddle1.speedY;
    paddle2.y += paddle2.speedY;
  }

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
  }

  function redrawGameItems() {
    $("#gameBall").css("top", gameBall.y);
    $("#gameBall").css("left", gameBall.x);
    $("#paddle1").css("top", paddle1.y);
    $("#paddle2").css("top", paddle2.y);
  }

  function grantPoints(reciever, loser) {
    reciever.points += 1;
    if (loser.points > 0) {
      loser.points -= 1;
    }
    resetBoard();
  }

  function resetBoard() {
    $("#gameBall").css("left", "750px");
    $("#gameBall").css("top", "250px");
    $("#paddle1").css("top", "200px");
    $("#paddle2").css("top", "200px");
  }
  function endGame() {
    // stop the interval timer
    clearInterval(interval);

    // turn off event handlers
    $(document).off();
  }
}
