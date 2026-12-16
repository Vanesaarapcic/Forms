let broj = 0;
function plus() {
    broj++;
    document.getElementById("broj").innerHTML = broj;
}

function minus() {
    broj--;
    document.getElementById("broj").innerHTML = broj;
}

function reset() {
    broj = 0;
    document.getElementById("broj").innerHTML = broj;
}