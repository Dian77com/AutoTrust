
        const filtrat = document.querySelectorAll(".filtri");

        filtrat.forEach(element => {

            element.addEventListener("change", function () {

                if (element.value !== "All") {
                    element.style.borderBottom = "3px solid #C6F56A";
                } else {
                    element.style.borderBottom = "none";
                }

            });

        });

        const servisimet = document.getElementById("atService");
        const raporti = document.getElementById("atReport");

        const historiku = document.querySelector(".atHistory");
        const kontrolli = document.querySelector(".atReport");

        servisimet.addEventListener("click", function () {

            historiku.style.display = "flex";
            kontrolli.style.display = "none";

            servisimet.classList.add("aktive");
            raporti.classList.remove("aktive");

        });

        raporti.addEventListener("click", function () {

            historiku.style.display = "none";
            kontrolli.style.display = "block";

            raporti.classList.add("aktive");
            servisimet.classList.remove("aktive");

        });

        const sherbimet = document.querySelectorAll(".servisiOption");

        sherbimet.forEach(element => {

            element.addEventListener("change", function () {

                sherbimet.forEach(item => {
                    item.classList.remove("zgjedhur");
                });

                element.classList.add("zgjedhur");

            });

        });

        const oraret = document.querySelectorAll(".orariGrid label");

        oraret.forEach(element => {

            element.addEventListener("change", function () {

                oraret.forEach(item => {
                    item.classList.remove("zgjedhur");
                });

                element.classList.add("zgjedhur");

            });

        });

        const data = document.getElementById("dataRezervimit");

        const neser = new Date();

        neser.setDate(neser.getDate() + 1);

        const viti = neser.getFullYear();

        const muaji = String(neser.getMonth() + 1).padStart(2, "0");

        const dita = String(neser.getDate()).padStart(2, "0");

        data.min = viti + "-" + muaji + "-" + dita;

        data.value = data.min;

        const forma = document.getElementById("rezervimiForm");

        const mesazhi = document.getElementById("rezervimiMesazhi");

        document.getElementById("servisi").addEventListener("change", function () {

            mesazhi.textContent = "";

        });

        forma.addEventListener("submit", function (event) {

            event.preventDefault();

            const vetura = document.getElementById("veturaRezervimi").value;

            const sherbimi = document.querySelector(".servisiOption input:checked").value;

            const ora = document.querySelector(".orariGrid input:checked").value;

            const rezervimi = {

                vetura: vetura,
                sherbimi: sherbimi,
                data: data.value,
                ora: ora

            };

            try {

                localStorage.setItem("rezervimi", JSON.stringify(rezervimi));

                mesazhi.style.color = "#4F6E21";

                mesazhi.textContent = "Rezervimi demo u ruajt me sukses!";

            } catch {

                mesazhi.style.color = "red";

                mesazhi.textContent = "Rezervimi nuk u ruajt.";

            }

        });