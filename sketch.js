

new p5(function (p) {


  let angle    = 0;
  let rotY     = 0;
  let rotX     = 0.3;
  let zoom     = 500;
  let isDragging = false;
  let prevMX   = 0;
  let prevMY   = 0;

  
  const planets = [
    { dist: 100, size: 18, speed: 0.025, colorR: 180, colorG: 80,  colorB: 40,  name: 'Mercurio', angle: 0   },
    { dist: 155, size: 28, speed: 0.017, colorR: 220, colorG: 160, colorB: 50,  name: 'Venus',    angle: 1.2 },
    { dist: 215, size: 30, speed: 0.011, colorR: 50,  colorG: 120, colorB: 220, name: 'Tierra',   angle: 2.5 },
    { dist: 280, size: 22, speed: 0.007, colorR: 200, colorG: 80,  colorB: 40,  name: 'Marte',    angle: 4.0 },
  ];

  let stars3D = [];
  let nebula  = [];


  p.setup = function () {
    const cnv = p.createCanvas(820, 480, p.WEBGL);
    cnv.parent('p5-canvas-container');

   
    for (let i = 0; i < 280; i++) {
      stars3D.push({
        x:      p.random(-900, 900),
        y:      p.random(-500, 500),
        z:      p.random(-900, -300),
        s:      p.random(1.5, 3.5),
        bright: p.random(150, 255)
      });
    }

  
    for (let i = 0; i < 80; i++) {
      nebula.push({
        x: p.random(-350, 350),
        y: p.random(-200, 200),
        z: p.random(-200, 200),
        s: p.random(4, 14),
        r: p.random(80, 160),
        g: p.random(0, 80),
        b: p.random(180, 255),
        a: p.random(15, 45)
      });
    }
  };

 
  p.draw = function () {
    p.background(5, 10, 20);

  
    p.camera(0, -150, zoom, 0, 0, 0, 0, 1, 0);
    p.rotateX(rotX);
    p.rotateY(rotY);

   
    p.noLights();
    p.noStroke();
    nebula.forEach(n => {
      p.push();
      p.translate(n.x, n.y, n.z);
      p.fill(n.r, n.g, n.b, n.a);
      p.sphere(n.s);
      p.pop();
    });


    stars3D.forEach(s => {
      p.push();
      p.translate(s.x, s.y, s.z);
      const tw = (Math.sin(p.frameCount * .02 + s.x) + 1) * .5;
      const br = s.bright * (.7 + .3 * tw);
      p.fill(br, br, br + 20);
      p.noStroke();
      p.sphere(s.s * .4);
      p.pop();
    });

   
    {
      const pulse = (Math.sin(p.frameCount * 0.04) + 1) * 0.5;

      p.push();
      p.noStroke();
      p.noLights();

    
      p.fill(255, 160, 20, Math.floor(12 + pulse * 10));
      p.sphere(68);

      p.fill(255, 190, 50, Math.floor(22 + pulse * 16));
      p.sphere(54);

      // Cuerpo del sol
      p.fill(255, Math.floor(170 + pulse * 50), 20);
      p.sphere(40);

      p.pop();

     
      p.ambientLight(30, 30, 60);
      p.pointLight(255, 220, 150, 0, 0, 0);        // luz cálida desde el sol
      p.pointLight(100, 150, 255, 200, -100, 200); // luz fría lejana
    }

  
    p.push();
    p.noStroke();
    for (let i = 0; i < 60; i++) {
      const aAngle = (i / 60) * p.TWO_PI + angle * .003;
      const aDist  = 330 + p.sin(i * 5.3) * 15;
      const ax     = aDist * p.cos(aAngle);
      const az     = aDist * p.sin(aAngle);
      const ay     = p.sin(i * 2.7) * 12;
      p.push();
      p.translate(ax, ay, az);
      p.fill(120, 100, 90, 180);
      p.sphere(p.random(1.5, 3.5));
      p.pop();
    }
    p.pop();

  
    planets.forEach(pl => {
      pl.angle += pl.speed;

      const px = pl.dist * Math.cos(pl.angle);
      const pz = pl.dist * Math.sin(pl.angle);

   
      p.push();
      p.noFill();
      p.stroke(255, 255, 255, 20);
      p.strokeWeight(1);
      p.rotateX(p.HALF_PI);
      p.circle(0, 0, pl.dist * 2);
      p.pop();

    
      p.push();
      p.translate(px, 0, pz);
      p.noStroke();
      p.ambientMaterial(pl.colorR, pl.colorG, pl.colorB);
      p.specularMaterial(200, 200, 200);
      p.shininess(60);
      p.sphere(pl.size);

     
      if (pl.name === 'Tierra') {
        p.push();
        const moonA = angle * 0.07;
        p.translate(50 * Math.cos(moonA), 0, 50 * Math.sin(moonA));
        p.ambientMaterial(180, 180, 190);
        p.sphere(7);
        p.pop();
      }

      p.pop();
    });

    angle += .6;
  };


  // Interacción con el mouse


  p.mousePressed = function () {
    if (isInsideCanvas()) {
      isDragging = true;
      prevMX = p.mouseX;
      prevMY = p.mouseY;
    }
  };

  p.mouseDragged = function () {
    if (!isDragging) return;
    rotY += (p.mouseX - prevMX) * .008;
    rotX += (p.mouseY - prevMY) * .006;
    rotX   = p.constrain(rotX, -p.HALF_PI * .8, p.HALF_PI * .8);
    prevMX = p.mouseX;
    prevMY = p.mouseY;
  };

  p.mouseReleased = function () {
    isDragging = false;
  };

  p.mouseWheel = function (e) {
    if (isInsideCanvas()) {
      zoom += e.delta * .8;
      zoom  = p.constrain(zoom, 180, 900);
      return false; // evitar scroll de página
    }
  };

  function isInsideCanvas() {
    return p.mouseX > 0 && p.mouseX < p.width &&
           p.mouseY > 0 && p.mouseY < p.height;
  }

});
