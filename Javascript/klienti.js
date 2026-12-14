const hyrja = document.getElementById("hyrja");

const dalja = document.getElementById("dalja");

const login = document.getElementById("login");

const signup = document.getElementById("signup");

const email = document.getElementById("email");

const fjalekalimi = document.getElementById("fjalekalimi");

const njoftimi = document.getElementById("njoftimi");


if (hyrja) {

    const emri = sessionStorage.getItem("klientiAutoTrust");

    if (emri) {

        hyrja.style.display = "none";

        document.getElementById("emriKlientit").textContent = emri;

        dalja.hidden = false;

    }

    dalja.addEventListener("click", function () {

        sessionStorage.removeItem("klientiAutoTrust");

        location.reload();

    });

}


async function krijoHash(fjala, kripa) {

    const koduesi = new TextEncoder();

    const celesi = await crypto.subtle.importKey(

        "raw",

        koduesi.encode(fjala),

        "PBKDF2",

        false,

        ["deriveBits"]

    );

    const rezultati = await crypto.subtle.deriveBits({

        name: "PBKDF2",

        salt: koduesi.encode(kripa),

        iterations: 600000,

        hash: "SHA-256"

    }, celesi, 256);

    return Array.from(new Uint8Array(rezultati)).join(".");

}


if (signup) {

    signup.addEventListener("submit", async function (event) {

        event.preventDefault();

        const emri = document.getElementById("emri").value.trim();

        const perserit = document.getElementById("perserit").value;

        const adresa = email.value.trim().toLowerCase();

        const kodi = "autoTrustKlient:" + adresa;


        if (emri.length < 2) {

            njoftimi.textContent = "Shkruaj emrin dhe mbiemrin.";

            return;

        }


        if (fjalekalimi.value.length < 8) {

            njoftimi.textContent = "Fjalëkalimi duhet të ketë së paku 8 karaktere.";

            return;

        }


        if (fjalekalimi.value !== perserit) {

            njoftimi.textContent = "Fjalëkalimet nuk përputhen.";

            return;

        }


        if (localStorage.getItem(kodi)) {

            njoftimi.textContent = "Ky email është regjistruar më herët.";

            return;

        }


        const kripa = crypto.randomUUID();

        const hash = await krijoHash(fjalekalimi.value, kripa);


        const klienti = {

            emri: emri,

            email: adresa,

            kripa: kripa,

            hash: hash,

            roli: "Klient"

        };


        localStorage.setItem(kodi, JSON.stringify(klienti));

        window.location.href = "login.html?regjistruar";

    });

}


if (login) {

    if (window.location.search === "?regjistruar") {

        njoftimi.style.color = "#4F6E21";

        njoftimi.textContent = "Llogaria u krijua me sukses. Tani mund të kyçesh.";

    }


    login.addEventListener("submit", async function (event) {

        event.preventDefault();

        const adresa = email.value.trim().toLowerCase();

        const kodi = "autoTrustKlient:" + adresa;

        const klienti = JSON.parse(localStorage.getItem(kodi));


        if (klienti) {

            const hash = await krijoHash(

                fjalekalimi.value,

                klienti.kripa

            );


            if (hash === klienti.hash) {

                sessionStorage.setItem(

                    "klientiAutoTrust",

                    klienti.emri

                );

                window.location.href = "index1.html";

                return;

            }

        }


        njoftimi.style.color = "#A03122";

        njoftimi.textContent = "Emaili ose fjalëkalimi është gabim.";

    });

}