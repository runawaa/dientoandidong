const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const box = 20;

let snake;
let direction;
let food;

let score;
let level;

let gameSpeed;
let gameInterval;

let highScore = localStorage.getItem("snakeHighScore") || 0;
document.getElementById("highScore").innerText = highScore;

function init(){

snake = [{x:200,y:200}];

direction="RIGHT";

food=randomFood();

score=0;
level=1;
gameSpeed=120;

document.getElementById("score").innerText=score;
document.getElementById("level").innerText=level;

}

function randomFood(){

return{
x:Math.floor(Math.random()*20)*box,
y:Math.floor(Math.random()*20)*box
}

}

document.addEventListener("keydown",keyControl);

function keyControl(e){

if(e.key=="ArrowLeft") changeDirection("LEFT");
if(e.key=="ArrowRight") changeDirection("RIGHT");
if(e.key=="ArrowUp") changeDirection("UP");
if(e.key=="ArrowDown") changeDirection("DOWN");

}

function changeDirection(dir){

if(dir=="LEFT" && direction!="RIGHT") direction="LEFT";
if(dir=="RIGHT" && direction!="LEFT") direction="RIGHT";
if(dir=="UP" && direction!="DOWN") direction="UP";
if(dir=="DOWN" && direction!="UP") direction="DOWN";

}

function draw(){

ctx.fillStyle="black";
ctx.fillRect(0,0,400,400);

snake.forEach((part,index)=>{

ctx.fillStyle=index==0?"#00ffcc":"#00aa88";

ctx.beginPath();
ctx.roundRect(part.x,part.y,box,box,6);
ctx.fill();

});

ctx.fillStyle="red";

ctx.beginPath();
ctx.arc(food.x+10,food.y+10,8,0,Math.PI*2);
ctx.fill();

let headX=snake[0].x;
let headY=snake[0].y;

if(direction=="LEFT") headX-=box;
if(direction=="RIGHT") headX+=box;
if(direction=="UP") headY-=box;
if(direction=="DOWN") headY+=box;

if(headX==food.x && headY==food.y){

score++;

document.getElementById("score").innerText=score;

food=randomFood();

if(score%5==0){

level++;
gameSpeed-=10;

clearInterval(gameInterval);
gameInterval=setInterval(draw,gameSpeed);

document.getElementById("level").innerText=level;

}

}else{

snake.pop();

}

let newHead={x:headX,y:headY};

if(
headX<0 || headX>=400 ||
headY<0 || headY>=400 ||
collision(newHead,snake)
){

gameOver();
return;

}

snake.unshift(newHead);

}

function collision(head,array){

for(let i=0;i<array.length;i++){

if(head.x==array[i].x && head.y==array[i].y){

return true;

}

}

return false;

}

function startGame(){

document.getElementById("menu").style.display="none";

init();

gameInterval=setInterval(draw,gameSpeed);

}

function gameOver(){

clearInterval(gameInterval);

document.getElementById("gameOver").classList.remove("hidden");

if(score>highScore){

highScore=score;

localStorage.setItem("snakeHighScore",highScore);

document.getElementById("highScore").innerText=highScore;

}

}

function restartGame(){

location.reload();

}