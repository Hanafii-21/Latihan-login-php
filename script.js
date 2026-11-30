function tampilWaktu(){
const waktu = new Date();
const tanggal = waktu.getDate();
const bulan = waktu.getMonth();
const tahun = waktu.getFullYear();
const jam = waktu.getHours();
const menit = waktu.getMinutes();
const detik = waktu.getSeconds();
const arrBulan = ["1", "2", "3", "4","5","6","7","8","9","10","11","12"];


const tanggal_full = tanggal + "/" + arrBulan[bulan] +"/"+tahun;
const jam_full = jam+":"+menit+":"+detik;
console.log(tanggal_full);
console.log(jam_full);

document.getElementById("tanggal").innerHTML = tanggal_full;
document.getElementById("jam").innerHTML = jam_full;
}
setInterval(tampilWaktu, 1000);

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function(){
    if(window.scrollY > 300){
        backToTop.classList.remove("d-none");
        backToTop.classList.add("d-block");
    }else{
        backToTop.classList.remove("d-block");
        backToTop.classList.add("d-none");
    }
});

backToTop.addEventListener("click", function() {
    window.scrollTo({top:0, behavior:"smooth"});
});

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
    if (document.body.classList.contains("dark-mode")) {

        themeToggle.innerHTML = "☀️";

    } else {
        themeToggle.innerHTML = "🌙";
    }

});
