let xPos;
let xPos2;

let dayC, nightC, sunC, smC;

let redLight;
let yellowLight;
let greenLight;

let duckX, duckY;
let chickX, chickY;

function setup() {
  createCanvas(1150, 520);

  angleMode(DEGREES);

  xPos = 0;
  xPos2 = 200;

  dayC = color(135, 206, 250);
  nightC = color(0, 0, 48);
  sunC = color(220, 150, 200);

  smC = color(253, 184, 19);

  redLight = color(255, 255, 255);
  yellowLight = color(255, 255, 255);
  greenLight = color(255, 255, 255);

  duckX = 0;
  duckY = -20;

  chickX = -180;
  chickY = -20;
}

function draw() {
  // let redLight = (255, 255, 255);
  // let yellowLight = (255, 255, 255);
  // let greenLight = (255, 255, 255);

  let time = cos(frameCount / 10);

  let b;

  //background color changing day to night
  if (time < 0) {
    b = lerpColor(sunC, nightC, abs(time));
  } else {
    b = lerpColor(sunC, dayC, time);
  }

  background(b);
  // background(135, 206, 250);

  //sun and moon
  push();
  noStroke();
  fill(smC);
  ellipse(948, 52, 100);
  if (time < 0) {
    smC = 255;
  } else {
    smC = "yellow";
  }
  pop();

  // fill("white");
  // text(mouseX + "," + mouseY, 20, 20);

  //grass
  push();
  fill(95, 195, 20);
  rect(0, 400, 1000 + 150, 200);
  pop();

  //roadway
  fill("grey");
  rect(0, 300 - 50, 800 + 200 + 150, 150);

  for (let r = 0; r < 100; r = r + 10) {
    fill("white");
    rect(10 + 12 * r, 400 - 75 - 7.5, 65, 15);
  }

  //cross road
  push();
  fill("grey");
  noStroke();
  rect(980, 250, 170, 150);

  stroke(1);
  fill(255);
  for (let cr = 0; cr < 15; cr = cr + 5) {
    rect(980 + 10, 250 + 13 + 10 * cr, 150, 20);
  }

  pop();

  //duck
  push();
  fill(255, 239, 1);
  //legs
  rect(50 + 10 + 25 + duckX, 420 + 90 - 5 + duckY, 8 - 4, 30 - 15);
  rect(50 + 40 + 10 + duckX, 420 + 90 - 5 + duckY, 8 - 4, 30 - 15);
  //wings

  rect(50 - 15 + 35 + duckX, 470 + 15 + duckY, 25 - 12.5, 25 - 8.5);
  rect(50 + 5 + 52 + duckX, 470 + 15 + duckY, 25 - 12.5, 25 - 8.5);
  //body
  rect(50 + 30 + duckX, 420 + 40 + duckY, 60 - 30, 90 - 40);

  //feet
  fill("orange");
  rect(50 + 5 + 27.5 + duckX, 420 + 90 + 25 - 10 - 5 + duckY, 18 - 9, 5 - 2.5);
  rect(50 + 35 + 12.5 + duckX, 420 + 90 + 25 - 10 - 5 + duckY, 18 - 9, 5 - 2.5);
  //eyes
  fill(0);
  square(50 + 10 + 25 + duckX, 420 + 20 + 30 + duckY, 10 - 5);
  square(50 + 40 + 10 + duckX, 420 + 20 + 30 + duckY, 10 - 5);
  //mouth
  fill("orange");
  rect(50 + 15 + 23 + duckX, 420 + 40 + 21 + duckY, 40 - 10 - 15, 8 - 4);

  //key pressed for duck
  if (keyIsPressed) {
    if (keyCode == RIGHT_ARROW) {
      duckX = duckX += 5;
    } else if (keyCode == LEFT_ARROW) {
      duckX = duckX -= 5;
    } else if (keyCode == UP_ARROW) {
      duckY = duckY -= 5;
    } else if (keyCode == DOWN_ARROW) {
      duckY = duckY += 5;
    }
  }

  pop();

  //chick
  //chick body
  push();
  fill(255);
  rect(200 + chickX, 460 + chickY, 30, 50);

  //wings
  rect(190 + chickX, 480 + chickY, 10, 20);
  rect(230 + chickX, 480 + chickY, 10, 20);

  //comb
  fill(255, 0, 0);
  rect(210 + chickX, 460 - 9 + chickY, 10, 15);

  //eyes
  fill(0);
  rect(200 + 7 + chickX, 470 + chickY, 5);
  rect(200 + 19 + chickX, 470 + chickY, 5);

  //beak
  fill(255, 0, 0);
  rect(200 + 13 + chickX, 470 + 10 + chickY, 6, 6);
  fill(255, 100, 0);
  rect(200 + 14 + chickX, 485 + chickY, 4, 6);

  //leg
  fill(255, 100, 0);
  rect(200 + 7 + chickX, 460 + 50 + chickY, 4, 10);
  rect(200 + 19 + chickX, 460 + 50 + chickY, 4, 10);

  //feet
  rect(
    50 + 5 + 149.5 + chickX,
    420 + 90 + 25 - 10 - 5 + chickY,
    18 - 9,
    5 - 2.5
  );
  rect(
    46.5 + 20 + 150 + chickX,
    420 + 90 + 25 - 10 - 5 + chickY,
    18 - 9,
    5 - 2.5
  );

  //key pressed for chick
  if (keyIsPressed) {
    if (key == "d") {
      chickX = chickX += 5;
    } else if (key == "a") {
      chickX = chickX -= 5;
    } else if (key == "w") {
      chickY = chickY -= 5;
    } else if (key == "s") {
      chickY = chickY += 5;
    }
  }
  pop();

  //blue motorcycle
  //front wheel
  fill("black");
  ellipse(493 + xPos2, 265, 93);
  fill("grey");
  ellipse(493 + xPos2, 265, 53);
  push();
  strokeWeight(5);
  line(470 + xPos2, 253, 486 + xPos2, 261);
  line(490 + xPos2, 275, 485 + xPos2, 290);
  line(503 + xPos2, 268, 519 + xPos2, 276);
  pop();

  fill("dodgerblue");
  beginShape();
  curveVertex(460 + xPos2, 225);
  curveVertex(460 + xPos2, 225);
  curveVertex(480 + xPos2, 210);
  curveVertex(500 + xPos2, 208);
  curveVertex(520 + xPos2, 220);
  curveVertex(550 + xPos2, 250);
  curveVertex(530 + xPos2, 248);
  curveVertex(510 + xPos2, 250);
  curveVertex(500 + xPos2, 240);
  curveVertex(490 + xPos2, 225);
  curveVertex(470 + xPos2, 222);
  curveVertex(470 + xPos2, 222);
  endShape(CLOSE);

  fill(110);
  quad(
    485 + xPos2,
    260,
    512 + xPos2,
    200 - 3,
    520 + xPos2,
    230 - 2,
    500 + xPos2,
    270
  );
  ellipse(493 + xPos2, 265, 18);

  //back wheel
  fill("black");
  ellipse(725 + xPos2, 265, 93);
  fill("grey");
  ellipse(725 + xPos2, 265, 53);
  push();
  strokeWeight(5);
  line(731 + xPos2, 262, 742 + xPos2, 245);
  line(733 + xPos2, 272, 745 + xPos2, 285);
  line(720 + xPos2, 274, 714 + xPos2, 291);
  pop();
  ellipse(725 + xPos2, 265, 18);

  //body part of motorcycle
  fill("dodgerblue");

  ellipse(610 - 10 + xPos2, 175, 90, 50);

  beginShape();
  curveVertex(645 + xPos2, 174);
  curveVertex(645 + xPos2, 174);
  curveVertex(695 + xPos2, 170);
  curveVertex(703 + xPos2, 152);
  curveVertex(765 + xPos2, 148);
  curveVertex(765 + xPos2, 160);
  curveVertex(730 + xPos2, 180);
  curveVertex(660 + xPos2, 230);
  curveVertex(647 + xPos2, 210);
  curveVertex(640 + xPos2, 200);
  curveVertex(633 + xPos2, 193);
  curveVertex(640 + xPos2, 188);
  endShape(CLOSE);

  fill(0);
  beginShape();
  curveVertex(640 + xPos2, 200);
  curveVertex(640 + xPos2, 200);
  curveVertex(660 + xPos2, 200);
  curveVertex(700 + xPos2, 185);
  curveVertex(700 + xPos2, 170);
  curveVertex(680 + xPos2, 180 - 10);
  curveVertex(645 + xPos2, 174);
  curveVertex(634 + xPos2, 197);
  curveVertex(645 + xPos2, 174);
  endShape();

  line(699 + xPos2, 164, 765 + xPos2, 160);
  line(754 + xPos2, 149 - 1, 754 + xPos2, 160);

  fill(110);
  beginShape();
  curveVertex(650 + xPos2, 275);
  curveVertex(650 + xPos2, 275);
  curveVertex(750 + xPos2, 210);
  curveVertex(760 + xPos2, 230);
  curveVertex(670 + xPos2, 295);
  curveVertex(670 + xPos2, 295);
  endShape();

  fill("dodgerblue");
  beginShape();
  vertex(613 + xPos2, 220 - 3);
  vertex(635 + xPos2, 230);
  vertex(635 + xPos2, 275);
  vertex(630 + xPos2, 275);
  vertex(590 - 3 + xPos2, 250);
  endShape(CLOSE);

  fill("black");
  ellipse(610 - 5 + xPos2, 245, 35);

  fill("dodgerblue");
  beginShape();
  vertex(490 + xPos2, 200);
  vertex(550 + xPos2, 255);
  vertex(550 + xPos2, 295);
  vertex(613 + xPos2, 220 - 3);
  vertex(565 + xPos2, 185);
  endShape(CLOSE);

  beginShape();
  vertex(550 + xPos2, 295);
  vertex(670 + xPos2, 295);
  vertex(670 + xPos2, 275);
  vertex(630 + xPos2, 275);
  vertex(590 - 3 + xPos2, 250);
  endShape(CLOSE);

  beginShape();
  vertex(563 + xPos2, 185);
  vertex(625 + xPos2, 180);
  vertex(660 + xPos2, 230);
  vertex(635 + xPos2, 230);
  vertex(610 + xPos2, 220 - 3);
  endShape(CLOSE);

  beginShape();
  vertex(635 + xPos2, 230);
  vertex(695 + xPos2, 230);
  vertex(710 + xPos2, 235);
  vertex(650 + xPos2, 275);
  vertex(635 + xPos2, 275);
  endShape(CLOSE);

  beginShape();
  vertex(565 + xPos2, 185);
  vertex(490 + xPos2, 200);
  vertex(455 + xPos2, 213);
  vertex(475 + xPos2, 170);
  vertex(500 + xPos2, 140);
  vertex(539 + xPos2, 135);
  vertex(515 + xPos2, 160);
  vertex(510 + xPos2, 175);
  vertex(550 + xPos2, 180);
  endShape(CLOSE);

  line(514 + xPos2, 162, 475 + xPos2, 172);

  fill("black");
  quad(513 + xPos2, 162, 530 + xPos2, 162, 530 + xPos2, 178, 510 + xPos2, 175);

  fill(100);
  ellipse(533 + xPos2, 168, 20);

  quad(468 + xPos2, 195, 475 + xPos2, 180, 495 + xPos2, 173, 490 + xPos2, 187);

  quad(
    545 + xPos2,
    203,
    560 + xPos2,
    200 - 2,
    592 + xPos2,
    223,
    585 + xPos2,
    230
  );

  fill("black");
  beginShape();
  curveVertex(535 + xPos2, 170 - 5);
  curveVertex(535 + xPos2, 170 - 5);
  curveVertex(540 + xPos2, 163);
  curveVertex(560 + xPos2, 180);
  curveVertex(550 + xPos2, 185);
  curveVertex(535 + xPos2, 173);
  curveVertex(533 + xPos2, 170);
  curveVertex(535 + xPos2, 170 - 5);
  curveVertex(535 + xPos2, 170 - 5);
  endShape();

  fill(50);
  beginShape();
  curveVertex(560 + xPos2, 180);
  curveVertex(560 + xPos2, 180);
  curveVertex(558 + xPos2, 185);
  curveVertex(550 + xPos2, 185);
  curveVertex(548 + xPos2, 178);
  curveVertex(550 + xPos2, 175);
  curveVertex(555 + xPos2, 175);
  curveVertex(560 + xPos2, 180);
  curveVertex(560 + xPos2, 180);
  endShape();

  //red motorcycle
  //back wheel
  fill("black");
  ellipse(65 + xPos, 355, 93);
  fill("grey");
  ellipse(65 + xPos, 355, 89 - 30);
  fill("black");
  ellipse(65 + xPos, 355, 89 - 55);
  push();
  strokeWeight(2);
  stroke("black");
  line(62 + xPos, 322, 62 + xPos, 340);
  line(40 + xPos, 335, 51 + xPos, 345);
  line(49 + xPos, 357, 36 + xPos, 360);
  line(56 + 5 + xPos, 368 - 5, 51 + 5 + xPos, 377 + 5);
  line(72 + xPos, 364, 79 + xPos, 376 + 5);
  line(75 + xPos, 337 + 5, 82 + xPos, 327);
  pop();

  //front wheel
  ellipse(285 + xPos, 355, 93);

  fill("grey");
  ellipse(285 + xPos, 355, 93 - 30);
  push();
  strokeWeight(2);
  line(281 + xPos, 325, 281 + xPos, 338);
  line(298 - 5 + xPos, 343, 304 + xPos, 331);
  line(305 + xPos, 358 - 5, 318 + xPos, 355);
  line(299 + xPos, 370 - 3, 306 + xPos, 378);
  line(283 + xPos, 374, 283 + xPos, 388);
  line(269 + xPos, 366, 256 + xPos, 371);
  line(267 + xPos, 352, 254 + xPos, 345);
  pop();
  fill(90);
  ellipse(285 + xPos, 355, 93 - 55);
  ellipse(285 + xPos, 355, 93 - 70);
  quad(
    285 + xPos,
    350 + 2,
    280 + 2 + xPos,
    354 + 2,
    255 + xPos,
    315,
    259 + xPos,
    311
  );
  fill("black");
  ellipse(285 + xPos, 355, 93 - 85);

  //body part of motorcycle
  fill("black");
  beginShape();
  curveVertex(135 + xPos, 364);
  curveVertex(135 + xPos, 364);
  curveVertex(160 + xPos, 364);
  curveVertex(170 + xPos, 360 - 5);
  curveVertex(195 + xPos, 350);
  curveVertex(215 + xPos, 335);
  curveVertex(230 + xPos, 333);
  curveVertex(230 + xPos, 333 - 10);
  curveVertex(220 + xPos, 320);
  curveVertex(160 + xPos, 300);
  curveVertex(140 + xPos, 325);
  curveVertex(140 + xPos, 325);
  curveVertex(135 + xPos, 350);
  curveVertex(135 + xPos, 350);
  endShape();
  fill("yellow");
  quad(180 + xPos, 320, 175 + xPos, 340, 210 + xPos, 350, 215 + xPos, 330);

  quad(115 + xPos, 310, 130 + xPos, 315, 125 + xPos, 330, 112 + xPos, 330);

  fill("red");
  beginShape();
  curveVertex(50 + xPos, 350);
  curveVertex(50 + xPos, 350);
  curveVertex(52 + xPos, 360);
  curveVertex(65 + xPos, 363);

  curveVertex(135 + xPos, 363);
  curveVertex(135 + xPos, 350);
  curveVertex(140 + xPos, 325);

  curveVertex(70 + xPos, 340);
  curveVertex(60 + xPos, 343);
  curveVertex(55 + xPos, 345);
  curveVertex(55 + xPos, 345);
  endShape(CLOSE);

  quad(250 + xPos, 260, 255 + xPos, 255, 270 + xPos, 275, 260 + xPos, 275);
  push();
  strokeWeight(8);
  line(245 + xPos, 270 - 5, 257 + xPos, 252);
  pop();

  fill("red");
  beginShape();
  curveVertex(230 + xPos, 280);
  curveVertex(230 + xPos, 280);
  curveVertex(270 - 8 + xPos, 270);
  curveVertex(270 - 8 + xPos, 260);
  curveVertex(250 + xPos, 220);
  curveVertex(260 + xPos, 230);
  curveVertex(290 + xPos, 270);
  curveVertex(300 + xPos, 290);
  curveVertex(280 + xPos, 300);
  curveVertex(280 + xPos, 300);
  endShape(CLOSE);

  beginShape();
  curveVertex(230 + xPos, 333 - 10);
  curveVertex(230 + xPos, 333 - 10);
  curveVertex(160 + xPos, 300);
  curveVertex(160 + xPos, 300 - 3);
  curveVertex(145 + xPos, 280);
  curveVertex(160 + xPos, 265 - 5);
  curveVertex(180 + xPos, 252);
  curveVertex(220 + xPos, 260);
  curveVertex(230 + xPos, 280);
  curveVertex(280 + xPos, 300);
  curveVertex(260 + xPos, 310);
  curveVertex(240 + xPos, 330);
  // curveVertex(240,330)
  endShape(CLOSE);

  beginShape();
  curveVertex(160 + xPos, 300);
  curveVertex(160 + xPos, 300);
  curveVertex(160 + xPos, 300 - 3);
  curveVertex(145 + xPos, 280);

  curveVertex(140 + xPos, 280);
  curveVertex(130 + xPos, 280 - 5);
  curveVertex(120 + xPos, 270);
  curveVertex(90 + xPos, 265);
  curveVertex(90 + xPos, 290);
  curveVertex(140 + xPos, 325);
  curveVertex(140 + xPos, 325);
  endShape();

  fill(0);
  rect(40 + xPos, 278, 30, 6);
  fill("yellow");
  ellipse(30 + xPos, 280, 15);

  fill("red");
  beginShape();
  curveVertex(40 + xPos, 278);
  curveVertex(40 + xPos, 278);
  curveVertex(25 + xPos, 265 + 3);
  curveVertex(30 + xPos, 285 - 5);
  curveVertex(25 + xPos, 300 - 10);
  curveVertex(40 + xPos, 290 - 5);
  curveVertex(40 + xPos, 278 - 1);
  curveVertex(40 + xPos, 278 - 1);
  endShape(CLOSE);

  beginShape();
  curveVertex(90 + xPos, 290);
  curveVertex(90 + xPos, 290);
  curveVertex(90 + xPos, 250);
  curveVertex(30 + xPos, 250);
  curveVertex(50 + xPos, 280);
  curveVertex(70 + xPos, 285);
  curveVertex(70 + xPos, 285);
  endShape(CLOSE);

  fill("blue");
  beginShape();
  curveVertex(283 + xPos, 260);
  curveVertex(283 + xPos, 260);
  curveVertex(280 + xPos, 270);
  curveVertex(285 + xPos, 285);
  curveVertex(300 + xPos, 285);
  curveVertex(300 + xPos, 285);
  endShape();

  //traffic light
  fill(0);
  rect(710 + 80, 50, 75, 210, 20);
  push();
  // ellipse 1
  fill(redLight);
  ellipse(747.5 + 80, 95, 45);
  // ellipse 2
  fill(yellowLight);
  ellipse(747.5 + 80, 95 + 60, 45);
  // ellipse 3
  fill(greenLight);
  ellipse(747.5 + 80, 95 + 60 + 60, 45);
  pop();

  //vehicle movement repeating
  if (xPos >= width) {
    xPos = -400;
  }

  if (xPos2 < -1000) {
    xPos2 = 550;
  }

  //dist
  //red
  if (dist(747.5 + 80, 95, mouseX, mouseY) < 23) {
    redLight = color(255, 0, 0);
    xPos += 0;
    xPos2 -= 0;
  } else {
    redLight = color(255, 130, 140);
  }

  //yellow
  if (dist(747.5 + 80, 95 + 60, mouseX, mouseY) < 23) {
    yellowLight = color(255, 255, 0);

    xPos += 3;
    xPos2 -= 3;
  } else {
    yellowLight = color(255, 255, 153);
  }

  //green
  if (dist(747.5 + 80, 95 + 60 + 60, mouseX, mouseY) < 23) {
    greenLight = color(39, 232, 51);

    xPos += 7;
    xPos2 -= 7;
  } else {
    greenLight = color(144, 238, 144);
  }

  //mouseY movement
  //red
  // if (mouseY <= 127) {
  //   // redLight = color(255, 0, 0);
  //   // xPos += 0;
  //   // xPos2 -= 0;
  // }

  //yellow
  // else if (mouseY > 129 && mouseY < 189) {
  //   yellowLight = color(255, 255, 0);
  //   xPos += 3;
  //   xPos2 -= 3;
  // }

  //green
  // else if (mouseY > 190 && mouseY < 1000) {
  //   greenLight = color(39, 232, 51);
  //   xPos += 7;
  //   xPos2 -= 7;
  // }

  //reset button
  fill("black");
  ellipse(65, 60, 50);
  fill(255);
  textAlign(CENTER);
  text("Reset", 65, 63);
  let d = dist(65, 60, mouseX, mouseY);
  if (d < 50 && mouseIsPressed) {
    xPos = 0;
    xPos2 = 200;
    duckX = 0;
    duckY = -20;

    chickX = -180;
    chickY = -20;
  }
}
