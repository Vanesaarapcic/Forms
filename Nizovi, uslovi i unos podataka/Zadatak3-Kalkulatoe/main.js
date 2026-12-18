function saberi() {

    let a = parseInt(document.getElementById("broj1").value);
    let b = parseInt(document.getElementById("broj2").value);

    document.getElementById("rezultat").innerHTML = a + b;
}

function oduzmi() {

    let a = parseInt(document.getElementById("broj1").value);
    let b = parseInt(document.getElementById("broj2").value);

    document.getElementById("rezultat").innerHTML = a - b;
}