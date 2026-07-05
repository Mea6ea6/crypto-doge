setInterval(function () {
  var e = Number(document.getElementById("num").value),
    t = 2 * e;
  e < 0
    ? (t = 0)
    : (document.getElementById("result").innerHTML = parseFloat(t.toFixed(16)));
}, 500);
