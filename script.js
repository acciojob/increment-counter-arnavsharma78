//your JS code here. If required.
let but = document.getElementById("incrementBtn");
let num = document.getElementById("counter");
let cnt = 0;
function incre(){
	 alert(cnt);
	 cnt++;
	 num.innerHTML =`${cnt}` ;
}
but.addEventListener('click', incre)
