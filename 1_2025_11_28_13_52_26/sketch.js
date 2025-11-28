function setup() {
  createCanvas(600, 600);
}

function draw() {
  background("#556B2F");

  // --- 얼굴 ---
  noStroke();
  fill("#c7af80");
  ellipse(width/2, height/2, 330, 300);

  // --- 귀 ---
  fill("#8d6f49");
  ellipse(width/2 - 150, 200, 150, 150);
  ellipse(width/2 + 150, 200, 150, 150);

  // --- 눈 ---
  fill(255);
  ellipse(width/2 - 60, height/2 - 20, 55, 55);
  ellipse(width/2 + 60, height/2 - 20, 55, 55);

  fill(0);
  ellipse(width/2 - 60, height/2 - 20, 25, 25);
  ellipse(width/2 + 60, height/2 - 20, 25, 25);

  // --- 눈썹 (직선형) ---
  fill(0);
  rect(width/2 - 100, height/2 - 80, 90, 20, 10);
  rect(width/2 + 10, height/2 - 80, 90, 20, 10);

  // --- 얼굴 점 ---
  fill(0);
  circle(width/2 - 90, height/2 + 10, 6);

  // --- 코 ---
  fill("#333");
  triangle(width/2 - 20, height/2 + 20, width/2 + 20, height/2 + 20, width/2, height/2 + 50);

  // --- 입 ---
  stroke("#333");
  strokeWeight(4);
  noFill();
  arc(280, height/2 + 55, 40, 30, 0, PI);
  arc(320, height/2 + 55, 40, 30, 0, PI);

  // --- 혀 ---
  noStroke();
  fill(180,30,0);
  arc(width / 2, 370, 50, 50, 0, PI, PIE);

  // --- 몸통 ---
  fill("#c7af80");
  ellipse(width/2, 550, 260, 220);

  // --- 팔(왼쪽만 있는 형태) ---
  ellipse(width/2 + 120, height/2 + 210, 120, 50);

  // --- 꼬리 ---
  push();
  translate(width/2 + 180, height/2 + 260);
  rotate(radians(-30)); 
  ;
}
