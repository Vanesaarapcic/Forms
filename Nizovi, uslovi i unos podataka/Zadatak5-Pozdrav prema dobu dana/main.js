let sat = new Date().getHours();

if (sat < 12) {
    document.getElementById("pozdrav").innerHTML = "Dobro jutro";
}
else if (sat < 18) {
    document.getElementById("pozdrav").innerHTML = "Dobar dan";
}
else {
    document.getElementById("pozdrav").innerHTML = "Dobro veče";
}