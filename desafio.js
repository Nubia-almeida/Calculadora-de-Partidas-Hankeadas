function comparison() {
    let heroName = document.getElementById("heroName").value;
    let victories = document.getElementById("victories").value;
    let defeats = document.getElementById("defeats").value;

    let results = (victories - defeats);
    let level = "";

    if(results <= 10){
        level = "Ferro";
    } else if(results >= 11 && results <=20) {
        level = "Bronze";
    } else if(results >= 11 && results <=50) {
        level = "Prata";
    } else if(results >= 51 && results <=80) {
        level = "Ouro";
    } else if(results >= 81 && results <=90) {
        level = "diamante";
    } else if(results >= 91 && results <=100) {
        level = "Lendário";
    } else if(results >= 101) {
        level = "Imortal";
    } 

let getLevel = document.getElementById("message");
getLevel.innerHTML = `O Herói de nome ${heroName} tem de saldo ${results} está no nível de ${level}`
}

function deleteMessage() {
    document.getElementById("heroName").value = "";
    document.getElementById("victories").value = "";
    document.getElementById("defeats").value = "";
    document.getElementById("message").innerHTML = "";
}

