let tajniBroj = Math.floor(Math.random() * 10) + 1;

function provjeri() {

    let unos = parseInt(document.getElementById("broj").value);

    if (unos > tajniBroj) {
        document.getElementById("rezultat").innerHTML = "Manji je!";
    }
    else if (unos < tajniBroj) {
        document.getElementById("rezultat").innerHTML = "Veci je!";
    }
    else {
        document.getElementById("rezultat").innerHTML = "Pogodio si!";
    }
}