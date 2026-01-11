let crsr = document.querySelector("#cursor");
let blur = document.querySelector("#cursor-blur");

let mouseX = 0, mouseY = 0;
let blurX = 0, blurY = 0;

document.addEventListener("mousemove", function (e) {
  mouseX = e.x;
  mouseY = e.y;

  crsr.style.left = mouseX + "px";
  crsr.style.top = mouseY + "px";
});

function smoothBlur() {
  blurX += (mouseX - blurX) * 0.08;
  blurY += (mouseY - blurY) * 0.08;

  blur.style.left = blurX - 250 + "px";
  blur.style.top = blurY - 250 + "px";

  requestAnimationFrame(smoothBlur);
}

smoothBlur();
