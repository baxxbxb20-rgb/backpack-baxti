const countdown = document.getElementById("countdown");

let end = new Date();
end.setDate(end.getDate() + 5);

function update() {
  let now = new Date();
  let diff = end - now;

  let d = Math.floor(diff / (1000 * 60 * 60 * 24));
  let h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  let m = Math.floor((diff / (1000 * 60)) % 60);
  let s = Math.floor((diff / 1000) % 60);

  countdown.innerHTML = `${d}d : ${h}h : ${m}m : ${s}s`;
}

setInterval(update, 1000);
