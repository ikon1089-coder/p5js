function setup() {
  createCanvas(600, 600);
  angleMode(RADIANS);
  colorMode(RGB, 255, 255, 255);
}


function draw() {
  translate(width / 2, height / 2);

  const bgTime = frameCount * 0.02; 
  const dynamicGreen = map(sin(bgTime), -1, 1, 95, 115); 
  background(85, dynamicGreen, 47);


  const mainBodyColor = "#c7af80";
  const accentColor = "#8d6f49";
  const darkDetailColor = "#333"; 
  push();
  const tailSwingSpeed = frameCount * 0.2; 
  const tailAngle = sin(tailSwingSpeed) * 0.3; 

  translate(0, 290); 
  rotate(tailAngle); 
  fill(accentColor); 
  ellipse(0, 0, 80, 150); 
  pop(); 

  
  noStroke();
  fill(mainBodyColor);
  ellipse(0, 0, 330, 300); 

  // 
  fill(accentColor);
  ellipse(-150, -100, 150, 150); 
  ellipse(150, -100, 150, 150); 

  // 
  const eyeYPosition = -20; 

  fill(255);
  ellipse(-60, eyeYPosition, 55, 55);
  ellipse(60, eyeYPosition, 55, 55);

  // 눈동자 (검은색)
  fill(0);
  ellipse(-60, eyeYPosition, 25, 25);
  ellipse(60, eyeYPosition, 25, 25);

  //  눈썹 애니메이션
  const browSpeed = frameCount * 0.08; // 
  const browYOffset = cos(browSpeed) * 4; 
  const browYFixed = -80 + browYOffset; 

  fill(0);
  rect(-100, browYFixed, 90, 20, 10); // 좌측 눈썹
  rect(10, browYFixed, 90, 20, 10); // 우측 눈썹

  //점 코 
  fill(0);
  circle(-90, 10, 6); 

  // 코 (삼각형)
  fill(darkDetailColor);
  triangle(-20, 20, 20, 20, 0, 50);

  //
  stroke(darkDetailColor);
  strokeWeight(4);
  noFill();
  arc(-20, 55, 40, 30, 0, PI);
  arc(20, 55, 40, 30, 0, PI);

  // --- 혀 
  const tonguePulse = frameCount * 0.1; 
  const tongueSize = map(sin(tonguePulse), -1, 1, 45, 55); // 
  noStroke();
  fill(180, 30, 0); 
  arc(0, 70, tongueSize, tongueSize, 0, PI, PIE);

  // --- 몸통 
  fill(mainBodyColor);
  ellipse(0, 250, 260, 220);

ellipse(120, 210, 120, 50); 
}