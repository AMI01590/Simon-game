//alert("hello");
var gamePttern=[];
var buttonColours=["red","blue","green","yellow"];
var userClickedPattern=[];

function nextSequence(){

   userClickedPattern=[];
   level++;
   $("#level-title").text("Level "+level);
   var randomNumber=Math.floor(Math.random()*4);
   var randomChosenColour=buttonColours[randomNumber];
   gamePttern.push(randomChosenColour);
   $("#"+randomChosenColour).fadeOut(100).fadeIn(100).fadeOut(100).fadeIn(100);
   playSound(randomChosenColour);
}
//for button animation and sound
$("#green").click(function(){
   $("#green").fadeOut(100).fadeIn(100).fadeOut(100).fadeIn(100)});
$("#yellow").click(function(){
   $("#yellow").fadeOut(100).fadeIn(100).fadeOut(100).fadeIn(100)});
$("#blue").click(function(){
   $("#blue").fadeOut(100).fadeIn(100).fadeOut(100).fadeIn(100)});
$("#red").click(function(){
   $("#red").fadeOut(100).fadeIn(100).fadeOut(100).fadeIn(100)});

const rollSound1 = new Audio("sounds/green.mp3");
$('#green').click(e => rollSound1.play());


const rollSound2 = new Audio("sounds/yellow.mp3");
$('#yellow').click(e => rollSound2.play());

const rollSound3 = new Audio("sounds/blue.mp3");
$('#blue').click(e => rollSound3.play());

const rollSound4 = new Audio("sounds/red.mp3");
$('#red').click(e => rollSound4.play());

//to capture user click
$(".btn").on("click",function(){
      var userChosenColour=$(this).attr("id");
      userClickedPattern.push(userChosenColour);
      animatePress(userChosenColour);
      checkAnswer(userClickedPattern.length-1);
      playSound(userChosenColour);


});

//to play sound
function playSound(name){
   const audio = new Audio("sounds/" + name + ".mp3");
   audio.play();
}  

//button animation
function animatePress(currentColour){
   $("#"+currentColour).addClass("pressed");
   setTimeout(function(){
      $("#"+currentColour).removeClass("pressed");
   },100);
}

//to start the game
var started=false;
var level=0;
$(document).on("keydown", function() {
   if(!started){
      $("#level-title").text("Level " + level);
      nextSequence();
      started = true;
      

   }
});

//to check answer
function checkAnswer(currentLevel){
   var userClickedPatternLength=userClickedPattern.length;
   if(gamePttern[currentLevel]===userClickedPattern[currentLevel]){
      console.log("success");
      
      if(userClickedPatternLength===gamePttern.length){
         setTimeout(function(){
            nextSequence();
         },1000);
      }
   }else{
      playSound("wrong");
      $("body").addClass("game-over");
      $("#level-title").text("Game Over, Press Any Key to Restart");
      setTimeout(function(){
         $("body").removeClass("game-over");
      },200);
      startOver();

      console.log("wrong");
   }

}





//game over function
function startOver(){

   level=0;
   gamePttern=[];
   started=false;

}
