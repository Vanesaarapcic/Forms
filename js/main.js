
var user = {
    name: "John Doe",
    email: "test@gmail.com",
    city: "Sarajevo"
    }
    console.log("Hello", username, "from", user.city);
    console.log("Hello", user);

document.write("Hello, world");




function firstFunc() {
    var title = "Digital School"
    console.log(title);
}

console.log(title); // dobit cemo gresku jer se title nalazi unutar

firstFunc();


// 1. Napisati funkciju koja vraca prosjekt 5 brojeva.
function prosjek(a, b, c, d, e) {
    return (a + b + c +d + e) / 5;
}

// 2. Napisati funkciju prolaz koji vraca true ako je broj bodova
// koji se posalju veci ili jednak 50.
function prolaz(bodovi) {
    return bodovi >=50;
}

// 3. Napisati funkciju odlican koja vraca true ako je broj bodova 
// izmedu 80 i 100.
function odlican(bodovi) {
    return bodovi >= 80 && bodovi <= 100;
}

//Napisati funkciju izvjestaj koja racuna prosjek 5 brojeva i
// i ispiituje poruku u odnosu na poslano ime.
// Primjer: Amra: Prosjek je 75.

function izvjestaj(ime, a, b, c, d, e) {
    let p = prosjek(a, b, c, d, e);
    console.log(ime + ":Prosjek je " + p + ".")
}
console.log(prosjek(70, 80, 90, 60, 75));
console.log(prolaz(50));
console.log(odlican(85));
izvjestaj("Amra", 70, 80, 90, 60, 75)