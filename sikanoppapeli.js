
let pisteet = [];
let vuorot = 0;
let kierrosPisteet = 0;
let noppienMaara = 1;
const voittoraja = 100;
let pelaajat = [];

function valitseNopat(maara) {
    noppienMaara = maara;
    Uusi(); //nollataan peli kun nopat vaihtuvat
}

function heita() {
    let silmat = [];

    for (let i = 0; i < noppienMaara; i++) {
        let silma = Math.floor(Math.random() * 6) + 1;
        silmat.push(silma);
        document.getElementById("noppa" + (i === 0 ? "A" : "B")).src =
            "img_noppa" + silma + ".jpg";
    }

    if (noppienMaara === 2 && silmat[0] === 1 && silmat[1] === 1) {
        // kaksi ykköstä = 25 pistettä
        kierrosPisteet += 25;
    } else if (silmat.includes(1)) {
        // yksikin ykkönen -> nollaa kierroksen pisteet ja vaihda vuoro
        kierrosPisteet = 0;
        vaihdaVuoro();
    } else {
        kierrosPisteet += silmat.reduce((a, b) => a + b, 0);
    }
}

function pysy() {
    pisteet[vuorot] += kierrosPisteet;
    document.getElementById("score" + (vuorot + 1)).textContent = pisteet[vuorot];

    if (pisteet[vuorot] >= voittoraja) {
        alert(pelaajat[vuorot] + " voitti pelin!");
        Uusi();
        return;
    }

    kierrosPisteet = 0;
    vaihdaVuoro();
}

function vaihdaVuoro() {
    document.getElementById("pelaaja" + (vuorot + 1)).classList.remove("active");

    // vaihda seuraavaan pelaajaan (myös jos >2 pelaajaa)
    vuorot = (vuorot + 1) % pelaajat.length;

    document.getElementById("pelaaja" + (vuorot + 1)).classList.add("active");
}

function Uusi() {
    // kysytään pelaajat vain kerran
    if (pelaajat.length === 0) {
        let maara = parseInt(prompt("Montako pelaajaa? (2-4)"), 10);
        if (isNaN(maara) || maara < 2 || maara > 4) maara = 2;

        for (let i = 0; i < maara; i++) {
            let nimi = prompt("Anna pelaajan " + (i + 1) + " nimi:");
            if (!nimi) nimi = "Pelaaja " + (i + 1);
            pelaajat.push(nimi);
        }
    }

    // luo pelaaja-elementit HTML:ään
    let pelaajaDiv = document.getElementById("pelaajat");
    pelaajaDiv.innerHTML = "";
    pelaajat.forEach((nimi, i) => {
        pelaajaDiv.innerHTML += `
            <div>
                <h2 id="pelaaja${i + 1}" ${i === 0 ? 'class="active"' : ""}>${nimi}</h2>
                <p>Pisteet: <span id="score${i + 1}">0</span></p>
            </div>
        `;
    });

    // alusta pisteet ja vuorot
    pisteet = new Array(pelaajat.length).fill(0);
    kierrosPisteet = 0;
    vuorot = 0;

    // päivitä UI alkutilaan
    pelaajat.forEach((_, i) => {
        document.getElementById("score" + (i + 1)).textContent = 0;
        document.getElementById("pelaaja" + (i + 1)).classList.remove("active");
    });
    document.getElementById("pelaaja1").classList.add("active");

    document.getElementById("noppaA").src = "img_noppa1.jpg";
    if (document.getElementById("noppaB")) {
        document.getElementById("noppaB").src = "img_noppa1.jpg";
    }
}