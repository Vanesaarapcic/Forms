var sat = document.getElementById("sat");

function pokaziVrijeme() {
    var sada = new Date();
    var h = sada.getHours();
    var m = sada.getMinutes();
    var s = sada.getSeconds();
    sat.textContent = h + ":" + m + ":" + s;
}

setInterval(pokazivrijeme, 1000);

function nula(broj) {
    if (broj < 10) {
        return "0" + broj;
    }
    return broj;
}

// u funkciji pokaziVrijeme zamijenimo cetiri reda;
var h = nula(sada.getHours());
var m = nula(sada.getMinutes());
var s = nula(sada.getSeconds());
sat.textContent = h + ":" + m + ":" + s

// sati od 0 do 23
var ustajanje = 8;
var vrijemeCasa = 16;
var spavanje = 23;

function promijeniSliku() {
    var sati = new Date().getHours();
    var slika = "img/ds_clock.png";

    if (sati == ustajanje) {
        slika = "img/morning.gif";
    } else if (sati == vrijemeCasa) {
        slika = "img/class.gif";
    } else if (sati == spavanje) {
        slika = "img/night.gif";
    }
    document.getElementById("slika").src = slika;
}

function sacuvaj() {
    var u = document.getElementById("ustani");
    var c = document.getElementById("cas");
    var s = document.getElementById("spavaj");

    ustajanje = parseInt(u.value);
    vrijemeCasa = parseInt(c.value);
    spavanje = parseInt(s.value);
    promijeniSliku();
}

var snimi = document.getElementById("snimi");
snimi.addEventListener("click", sacuvaj)