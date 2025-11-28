let t = 0;       
let blink = false;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background("green");
  t += 0.05; // 시간 

  //  눈 깜빡
  if (frameCount % 30 === 0) blink = true;
  if (frameCount % 30 === 5) blink = false;

  // 음표 흔들
  let yOffset = sin(t * 3) * 15;

  // 얼굴 리듬
  let faceOffset = sin(t * 2) * 3;

  push();
  translate(faceOffset, 0); // 얼굴 좌우로 흔들기

  // 머리카락 배경
  fill(30);
  noStroke();
  beginShape();
  vertex(72, 164);
  vertex(328, 175);
  vertex(350, 390);
  vertex(50, 390);
  endShape(CLOSE);

  // 얼굴
  noStroke();
  fill(255, 220, 180);
  ellipse(200, 220, 225, 275);
  ellipse(80, 226, 39, 50);
  ellipse(320, 226, 39, 50);

  // 귀 피어싱
  noFill();
  stroke('#D9946C80');
  strokeWeight(2);
  arc(80,225, 20, 19, HALF_PI, PI + HALF_PI);
  arc(320,225,20,19, PI + HALF_PI , HALF_PI);

  // 속눈썹
  noFill();
  stroke(139, 101, 53);
  strokeWeight(2);
  line(143, 202, 137, 197);
  line(155, 202, 155, 194);
  line(167, 205, 174, 198);
  line(127,203, 135, 206);
  line(227, 203, 222, 198);
  line(239, 202, 239, 196);
  line(252, 204.5, 257, 197.5);
  line(265, 204, 257.5, 208);

  // 눈 깜빡
  noStroke();
  fill(255);
  if (!blink) {
    ellipse(155,215,37,22);
    ellipse(240,215,37,22);
    fill(0);
    ellipse(155,215,20,21);
    ellipse(240,215,20,21);
  } else {
    stroke(0);
    strokeWeight(3);
    line(137,215,173,215);
    line(222,215,258,215);
  }

  // 입 
  noFill();
  stroke('#E63946');
  strokeWeight(3);
  let smileH = 45 + sin(t * 3) * 5;
  arc(200, 280, 80, smileH, 0, PI);

  // 앞머리
  noStroke();
  fill(30);
  arc(200,190,260,265,PI,0);

  // 앞머리 삼각형 부분
  noStroke();
  fill(255, 220, 180);
  beginShape(TRIANGLES);
  vertex(120,190);
  vertex(135,145);
  vertex(150,190);
  vertex(185,190);
  vertex(200,145);
  vertex(215,190);
  vertex(250,190);
  vertex(265,145);
  vertex(280,190);
  endShape();

  // 눈썹 (리듬에 맞춰 살짝 위아래로)
  noFill();
  stroke('#3B2F2F');
  strokeWeight(4);
  let browY = sin(t * 3) * 2;
  arc(150, 185 + browY, 35, 8, PI, TWO_PI);
  arc(245, 185 + browY, 35, 8, PI, TWO_PI);

  // 눈 밑 음영
  noFill();
  stroke(100);
  strokeWeight(1.9);
  arc(153, 209, 36,14, PI, TWO_PI);
  arc(240, 209, 36,14, PI, TWO_PI);

  // 코
  noFill();
  stroke(180, 150, 120);
  strokeWeight(2);
  arc(200, 255, 20, 15, 0, PI);

  // 
  fill(180, 150,120);
  strokeWeight(2);
  line(320,215,330,215);
  line(325,210,325,220);
  line(329,211,321,220);
  line(320.5,211,329,218);
  fill('#E0BFB8');
  noStroke();
  ellipse(325,215,5);

  // 블러셔 진해졌다 연해졌다)
  let blushAlpha = 100 + sin(t * 4) * 80;
  fill(255, 138, 128, blushAlpha);
  noStroke();
  let cheekSize = 30 + sin(t * 2) * 2;
  ellipse(140,245,cheekSize,20);
  ellipse(260,245,cheekSize,20);

  pop(); // 얼굴 흔들림 끝

  //  음표 
  fill(255);
  noStroke();
  push();
  translate(50, 90 + yOffset);
  rotate(radians(-30 + sin(t*2)*5));
  ellipse(0,0, 25, 20);
  pop();

  fill(255);
  noStroke();
  push();
  translate(90, 80 + yOffset);
  rotate(radians(-30 + sin(t*2)*5));
  ellipse(0,0, 25, 20);
  pop();

  stroke(255);
  strokeWeight(2);
  line(40,40 + yOffset,60,92 + yOffset);
  line(78,28 + yOffset,99,80 + yOffset);
  line(40,40 + yOffset,78,28 + yOffset);
  line(44,49 + yOffset,80,36.9 + yOffset);
}

// 🔸 GIF 저장 기능 (S 키 눌러서 5초 저장)
function keyPressed() {
  if (key === 's' || key === 'S') {
    saveGif('happyPortrait', 8);
  }
s}
  