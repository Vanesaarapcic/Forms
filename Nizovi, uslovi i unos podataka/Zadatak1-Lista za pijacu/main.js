function lista() {

    let namirnice = ["Hljeb", "Mlijeko", "Jaja", "Sir"];

    document.getElementById("rezultat").innerHTML =
    "Prva: " + namirnice[0] + "<br>" +
    "Zadnja: " + namirnice[namirnice.length - 1];

    namirnice.push("Sok");
    namirnice.shift();

    console.log(namirnice);
}