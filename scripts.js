let studenti = [
    {
        brojIndeksa: "18/2025",
        imePrezime: "Pera Peric",
        godinaStudija: "2",
        Smer: "Informatika",
        datumUpisa: "2025-04-05",
        naBudzetu: true
    }
];

const studentsTableBody = document.getElementById("students-table-body");

const studentsForm = document.getElementById("student-form");
const brojIndeksaInput = document.getElementById("index-number");
const imePrezimeInput = document.getElementById("student-name");
const godinaStudijainput = document.getElementById("study-year");
const smerInput = document.getElementById("department");
const datumUpisaInput = document.getElementById("enrollment-date");
const naBudzetuInput = document.getElementById("is-budget");
const pretragaInput = document.getElementById("student-search");
const pretragaDugme = document.getElementById("search-button");


pretragaDugme.addEventListener("click", () => {
    const tekst = pretragaInput.value;
    const filtrirani = filtrirajStudente(tekst);
    iscrtajTabelu(filtrirani);
});

pretragaInput.addEventListener("input", () => {
    const tekst = pretragaInput.value;
});


function filtrirajStudente(tekst){
    return studenti.filter(s => s.imePrezime.includes(tekst));
}

function procitajPodatkeIzForme(){
    return {
        brojIndeksa: brojIndeksaInput.value,
        imePrezime: imePrezimeInput.value,
        godinaStudija: godinaStudijainput.value,
        Smer: smerInput.value,
        datumUpisa: datumUpisaInput.value,
        naBudzetu: naBudzetuInput.checked
    };
}

function poveziKlikNaRedove(){
    const redovi = studentsTableBody.querySelectorAll("tr");

    redovi.forEach(red => {
        red.addEventListener("click", () => {
            const brojIndeksa = red.dataset.brojIndeksa;
            izaberiStudentaIzTabele(brojIndeksa);
        });
    });
}

function popuniFormuIzStudenta(student){
        brojIndeksaInput.value = student.brojIndeksa,
        imePrezimeInput.value = student.imePrezime,
        godinaStudijainput.value = student.godinaStudija,
        smerInput.value = student.Smer,
        datumUpisaInput.value = student.datumUpisa,
        naBudzetuInput.checked = student.naBudzetu

}

function izaberiStudentaIzTabele(brojIndeksa){
    const student = studenti.find(s => s.brojIndeksa === brojIndeksa)
    popuniFormuIzStudenta(student);
}

function iscrtajTabelu(niz = studenti) {
    const nizRedova = niz.map(student => `
        <tr data-broj-indeksa = "${student.brojIndeksa}">
        <td>${student.brojIndeksa}</td>
        <td>${student.imePrezime}</td>
        <td>${student.godinaStudija}</td>
        <td>${student.Smer}</td>
        <td>${student.datumUpisa}</td>
        <td>${student.naBudzetu ? "Da" : "Ne" }</td>
        <td>
            <button type = "button"
                class = "obrisi-dugme" data-broj-indeksa = "${student.brojIndeksa}">
                x
            </button>
        </td>
        </tr>
        `)
        studentsTableBody.innerHTML = nizRedova.join("");

        brisanjeStudenta();
        poveziKlikNaRedove();
}

function sacuvajStudenta(){
    const podaci = procitajPodatkeIzForme();

    const indeksPostojeceg = studenti.findIndex(s => s.brojIndeksa === podaci.brojIndeksa);// zasto nije podaci.indeksPostojeceg
    if(indeksPostojeceg === -1){
        studenti.push(podaci);
    }else{
        studenti[indeksPostojeceg] = podaci;
    }
    iscrtajTabelu();

}

function obrisiStudentaPoBrojuIndeksa(brojIndeksaZaBrisanje){
    studenti = studenti.filter(s => s.brojIndeksa !== brojIndeksaZaBrisanje);
    iscrtajTabelu();
}

function brisanjeStudenta(){
    const dugmeZaBrisanje = studentsTableBody.querySelectorAll(".obrisi-dugme");
    dugmeZaBrisanje.forEach(dugme => {
        dugme.addEventListener("click", event => {
            event.stopPropagation();
            obrisiStudentaPoBrojuIndeksa(dugme.dataset.brojIndeksa);
        });
    });
}


studentsForm.addEventListener("submit", function(event){
    event.preventDefault();
    sacuvajStudenta();


});

iscrtajTabelu();




















































































/*
let studenti = [
    {
        brojIndeksa: "RA 12/2024",
        imePrezime: "Pera Peric",
        godineStudija: 2,
        smer: "Informatika",
        datumUpisa: "2024-09-01",
        naBudzetu: true
    },
    {
        brojIndeksa: "13/2025",
        imePrezime: "Mika Mikic",
        godineStudija: 2,
        smer: "Informatika",
        datumUpisa: "2024-05-01",
        naBudzetu: false
    }

];

const studentsTableBody = document.getElementById("students-table-body");

const studentForm = document.getElementById("student-form");
const indeNumberInput = document.getElementById("index-number");
const studentNameInput = document.getElementById("student-name");
const studyYearInput = document.getElementById("study-year");
const departmentInput = document.getElementById("department");
const enrollmentDateInput = document.getElementById("enrollment-date");
const isBudgetInput = document.getElementById("is-budget");

function procitajPodatkeIzForme() {
    return {
        brojIndeksa: indeNumberInput.value,
        imePrezime: studentNameInput.value,
        godineStudija: studyYearInput.value,
        smer: departmentInput.value,
        datumUpisa: enrollmentDateInput.value,
        naBudzetu: isBudgetInput.checked
    };
}
function popuniFormuIzStudenta(student) {
    indeNumberInput.value = student.brojIndeksa;
    studentNameInput.value = student.imePrezime;
    studyYearInput.value = student.godineStudija;
    departmentInput.value = student.smer;
    enrollmentDateInput.value = student.datumUpisa;
    isBudgetInput.checked = student.naBudzetu;
}

function iscrtajTabelu() {
    const nizRedova = studenti.map(student => `
        <tr data-broj-indeksa = "${student.brojIndeksa}">
            <td>${student.brojIndeksa}</td>
            <td>${student.imePrezime}</td>
            <td>${student.godineStudija}</td>
            <td>${student.smer}</td>
            <td>${student.datumUpisa}</td>
            <td>${student.naBudzetu ? 'Da' : 'Ne'}</td>
            <td>
                <button
                    type = "button"
                    class = "obrisi-dugme" data-broj-indeksa = "${student.brojIndeksa}">
                    x
                </button>
            </td>

        </tr>
        `);

    studentsTableBody.innerHTML = nizRedova.join("");
    poveziKlikNaRedovi();
    poveziKlikNaDugmeZaBrisanje();
}


function poveziKlikNaRedovi() {
    const redovi = studentsTableBody.querySelectorAll("tr");

    redovi.forEach(red => {
        red.addEventListener("click", () => {
            const brojIndeksa = red.dataset.brojIndeksa; // korisitmo Camel Case

            izaberiStudentaIzTabele(brojIndeksa);
        });
    });
}

function poveziKlikNaDugmeZaBrisanje() {
    const dugmadZaBrisanje = studentsTableBody.querySelectorAll(".obrisi-dugme");
    dugmadZaBrisanje.forEach(dugme => {
        dugme.addEventListener("click", event => {
            event.stopPropagation();
            obrisiStudentaPoBrojuIndeksa(dugme.dataset.brojIndeksa);
        })
    })
}

function sacuvajStudenta() {
    const podaci = procitajPodatkeIzForme();

    const indeksPostojeceg = studenti.findIndex(s => s.brojIndeksa === podaci.brojIndeksa);
    if (indeksPostojeceg === -1) {
        studenti.push(podaci);
    } else {
        studenti[indeksPostojeceg] = podaci;
    }
    iscrtajTabelu();

}

function izaberiStudentaIzTabele(brojIndeksa) {
    const izabraniStudent = studenti.find(s => s.brojIndeksa === brojIndeksa);
    if (!izabraniStudent) return;

    popuniFormuIzStudenta(izabraniStudent);
}
function obrisiStudentaPoBrojuIndeksa(brojIndeksaZaBrisanje) {
    studenti = studenti.filter(s => s.brojIndeksa !== brojIndeksaZaBrisanje);
    iscrtajTabelu();
}
studentForm.addEventListener("submit", function (event) {
    event.preventDefault();
    sacuvajStudenta();
});

iscrtajTabelu();

// you dont know js
//knjiga

//odin projects
*/