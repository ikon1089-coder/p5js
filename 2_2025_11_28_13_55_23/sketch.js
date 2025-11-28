function setup() {
  createCanvas(400, 400);
}

function draw() {
  background("green");
  
  fill(30); // 앞머리와 같은 검은색
  noStroke();
  beginShape();
  vertex(72, 164); // 좌상단 꼭짓점
  vertex(328, 175); // 우상단 꼭짓점
  vertex(350, 390); // 우하단 꼭짓점
  vertex(50, 390);  // 좌하단 꼭짓점
  endShape(CLOSE); 
  noStroke();
  fill(255, 220, 180);
  ellipse(200, 220, 225, 275); //얼굴
  ellipse(80, 226, 39, 50);      ellipse(320, 226, 39, 50); //귀
  
  noFill();
  stroke('#D9946C80');
  strokeWeight(2);
  arc(80,225, 20, 19, HALF_PI, PI + HALF_PI);
  arc(320,225,20,19, PI + HALF_PI , HALF_PI); //귀안
  
  
  
   
  noStroke();
  stroke(139, 101, 53);
  strokeWeight(2);
  // 왼쪽 눈 (3가닥)
  line(143, 202, 137, 197);
  line(155, 202, 155, 194);
  line(167, 205, 174, 198);
  line(127,203, 135, 206);
// 오른쪽눈
  line(227, 203, 222, 198);
  line(239, 202, 239, 196);
  line(252, 204.5, 257, 197.5);
  line(265, 204, 257.5, 208);
  
  
  noStroke();
  fill(255);
  ellipse(155,215,37,22);
  ellipse(240,215,37,22);
  fill(0);
  ellipse(265,229,2.5);
  //검은자,점
  fill(0);
  ellipse(155,215,20,21);
  ellipse(240,215,20,21); 
 // 눈
  noFill();
  stroke('#E63946');
  strokeWeight(3);
  arc(200, 280, 80, 45, 0, PI); //입
  noStroke();
  fill(30);
  
  
  arc(200,190,260,265,PI,0); //앞머리
  noStroke();
  fill(255, 220, 180)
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
  endShape(); // 앞머리 총총
  
  noFill();
  stroke('#3B2F2F');
  strokeWeight(4);
  arc(150, 185, 35, 8, PI, TWO_PI);
  arc(245, 185, 35, 8, PI, TWO_PI);//눈썹 arc은곡선
  
  noFill()
  stroke(100);
  strokeWeight(1.9);
  arc(153, 209, 36,14, PI, TWO_PI)
  arc(240, 209, 36,14, PI, TWO_PI)
;
 noFill(); 
  stroke(180, 150, 120); 
  strokeWeight(2);
  arc(200, 255, 20, 15, 0, PI); //코
  
  fill(180, 150,120);
  strokeWeight(2);
  line(320,215,330,215);
  line(325,210,325,220);
  line(329,211,321,220);
  line(320.5,211,329,218);
  fill('#E0BFB8');
  noStroke();
  ellipse(325,215,5);
  
  fill('#FF8A8040');
  noStroke();
  ellipse(140,245,30,20);
   ellipse(260,245,30,20);
  fill(255);
  noStroke();
  push();
  translate(50,90);
  rotate(radians(-30));
  ellipse(0,0, 25, 20);
  pop();
  fill(255);
  noStroke();
  push();
  translate(90,80);
 rotate(radians(-30)); ellipse(0,0, 25, 20); pop();//음표대가리
stroke(255); strokeWeight(2); line(40,40,60,92); line(78,28,99,80); line(40,40,78,28); line(44,49,80,36.9);
   
  
}