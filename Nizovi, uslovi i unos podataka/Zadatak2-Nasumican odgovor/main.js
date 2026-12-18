function pitaj() {

    let odgovori = ["Da", "Ne", "Možda", "Sigurno", "Pokušaj ponovo"];

    let broj = Math.floor(Math.random() * odgovori.length);

    document.getElementById("odgovor").innerHTML = odgovori[broj];
}