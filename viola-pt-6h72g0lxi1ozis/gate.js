// 簡易パスコード（案A）。完全な鍵ではなく、URLを知らない人を遠ざけるための仕組みです。
var EXPECTED_HASH = "34b7fc5b1d37eaefe82eb49cdab079ce5df1eaa307e6d0c77b2c57c39cace6ce";
function sha256hex(text){
  return crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)).then(function(buf){
    return Array.from(new Uint8Array(buf)).map(function(b){return b.toString(16).padStart(2,"0")}).join("");
  });
}
document.addEventListener("DOMContentLoaded", function(){
  if (sessionStorage.getItem("viola_pt_ok") === "1") return;
  var main = document.querySelector("main");
  var header = document.querySelector("header");
  var footer = document.querySelector("footer");
  if (main) main.classList.add("hidden");
  if (header) header.classList.add("hidden");
  if (footer) footer.classList.add("hidden");
  var gate = document.createElement("div");
  gate.id = "gate";
  gate.innerHTML = '<div class="box"><p style="font-weight:bold">ファミリーセンター・ヴィオラ<br>ペアレント・トレーニング ワークシート</p>' +
    '<p class="note">このページは参加される方専用です。<br>お伝えした6けたの番号を入力してください。</p>' +
    '<input type="tel" id="gatecode" inputmode="numeric" maxlength="6" placeholder="------">' +
    '<p id="gateerr" style="color:#b0563a;font-size:14px"></p>' +
    '<button id="gatebtn" style="width:100%">開く</button></div>';
  document.body.appendChild(gate);
  function tryOpen(){
    var v = document.getElementById("gatecode").value.trim();
    sha256hex(v).then(function(h){
      if (h === EXPECTED_HASH) {
        sessionStorage.setItem("viola_pt_ok","1");
        gate.remove();
        if (main) main.classList.remove("hidden");
        if (header) header.classList.remove("hidden");
        if (footer) footer.classList.remove("hidden");
      } else {
        document.getElementById("gateerr").textContent = "番号がちがうようです。もう一度お試しください。";
      }
    });
  }
  document.getElementById("gatebtn").addEventListener("click", tryOpen);
  document.getElementById("gatecode").addEventListener("keydown", function(e){ if (e.key === "Enter") tryOpen(); });
});
