class Student {
    constructor(brojIndeksa, imePrezime, godinaStudija, smer, datumUpisa, naBudzetu) {
        this.brojIndeksa = brojIndeksa;
        this.imePrezime = imePrezime;
        this.godinaStudija = godinaStudija;
        this.smer = smer;
        this.datumUpisa = datumUpisa;
        this.naBudzetu = naBudzetu;
    }
}

class EvidencijaStudenata {
    constructor() {
        this.studenti = [
            new Student("18/2025", "Pera Peric", 2, "Informatika", "2025-04-05", true),
            new Student("20/2025", "Mika Mikic", 1, "Matematika", "2025-09-01", false)
        ];

        this.studentsTableBody = document.getElementById("students-table-body");
        this.studentsForm = document.getElementById("student-form");
        this.brojIndeksaInput = document.getElementById("index-number");
        this.imePrezimeInput = document.getElementById("student-name");
        this.godinaStudijaInput = document.getElementById("study-year");
        this.smerInput = document.getElementById("department");
        this.datumUpisaInput = document.getElementById("enrollment-date");
        this.naBudzetuInput = document.getElementById("is-budget");
        this.pretragaInput = document.getElementById("student-search");
        this.pretragaDugme = document.getElementById("search-button");

        this.inicijalizuj();
    }

    inicijalizuj() {
        this.studentsForm.addEventListener("submit", (event) => {
            event.preventDefault();
            this.sacuvajStudenta();
        });

        this.pretragaDugme.addEventListener("click", () => {
            const tekst = this.pretragaInput.value;
            const filtrirani = this.filtrirajStudente(tekst);
            this.iscrtajTabelu(filtrirani);
        });

        this.iscrtajTabelu();
    }

    procitajPodatkeIzForme() {
        return new Student(
            this.brojIndeksaInput.value,
            this.imePrezimeInput.value,
            this.godinaStudijaInput.value,
            this.smerInput.value,
            this.datumUpisaInput.value,
            this.naBudzetuInput.checked
        );
    }

    popuniFormuIzStudenta(student) {
        this.brojIndeksaInput.value = student.brojIndeksa;
        this.imePrezimeInput.value = student.imePrezime;
        this.godinaStudijaInput.value = student.godinaStudija;
        this.smerInput.value = student.smer;
        this.datumUpisaInput.value = student.datumUpisa;
        this.naBudzetuInput.checked = student.naBudzetu;
    }

    izaberiStudentaIzTabele(brojIndeksa) {
        const student = this.studenti.find(s => s.brojIndeksa === brojIndeksa);
        if (!student) return;
        this.popuniFormuIzStudenta(student);
    }

    sacuvajStudenta() {
        const podaci = this.procitajPodatkeIzForme();
        const indeksPostojeceg = this.studenti.findIndex(s => s.brojIndeksa === podaci.brojIndeksa);

        if (indeksPostojeceg === -1) {
            this.studenti.push(podaci);
        } else {
            this.studenti[indeksPostojeceg] = podaci;
        }
        this.iscrtajTabelu();
        this.studentsForm.reset();
    }

    obrisiStudenta(brojIndeksa) {
        this.studenti = this.studenti.filter(s => s.brojIndeksa !== brojIndeksa);
        this.iscrtajTabelu();
    }

    filtrirajStudente(tekst) {
        return this.studenti.filter(s => s.imePrezime.includes(tekst));
    }

    iscrtajTabelu(niz = this.studenti) {
        const nizRedova = niz.map(student => `
            <tr data-broj-indeksa="${student.brojIndeksa}">
                <td>${student.brojIndeksa}</td>
                <td>${student.imePrezime}</td>
                <td>${student.godinaStudija}</td>
                <td>${student.smer}</td>
                <td>${student.datumUpisa}</td>
                <td>${student.naBudzetu ? "Da" : "Ne"}</td>
                <td>
                    <button type="button" class="obrisi-dugme" data-broj-indeksa="${student.brojIndeksa}">
                        x
                    </button>
                </td>
            </tr>
        `);

        this.studentsTableBody.innerHTML = nizRedova.join("");
        this.poveziKlikNaRedove();
        this.poveziKlikNaDugmad();
    }

    poveziKlikNaRedove() {
        const redovi = this.studentsTableBody.querySelectorAll("tr");
        redovi.forEach(red => {
            red.addEventListener("click", () => {
                this.izaberiStudentaIzTabele(red.dataset.brojIndeksa);
            });
        });
    }

    poveziKlikNaDugmad() {
        const dugmad = this.studentsTableBody.querySelectorAll(".obrisi-dugme");
        dugmad.forEach(dugme => {
            dugme.addEventListener("click", (event) => {
                event.stopPropagation();
                this.obrisiStudenta(dugme.dataset.brojIndeksa);
            });
        });
    }
}
class Statistika{
        constructor(studenti){
            this.studenti = studenti;
            this.kontejner = document.getElementById("statistike");
        }
        azuriraj(studenti){
            this.studenti= studenti;
            this.prikazi();
        }
        ukupno(){
            return this.studenti.length;
        }
        naBudzetu(){
            return this.studenti.filter(s=> s.naBudzetu === true).length;
        }
        naSamofinansiranju(){
            return this.studenti.filter(s=> s.naBudzetu === false).length;
        }
        poSmeru(){
            const rez = {};
            this.studenti.forEach(s=> {
                if(rez[s.smer]=== undefined){
                    rez[s.smer] = 1;
                }else{
                    rez[s.smer]++;
                }
            });
            return rez;
        }
        prikazi(){
            const smerovi = this.poSmeru();

            this.kontejner.innerHTML = `
            <p>Ukupno: ${this.ukupno()}</p>   
            <p>Budzet: ${this.naBudzetu()}</p>   
            <p>Samofinansiranje: ${this.naSamofinansiranju()}</p>   
            <p>Po Smeru: ${this.poSmeru()}</p>   
            `
        }
    }
    /* Sortiranje metoda
    class Sorter {
        constructor(studenti){
            this.studenti = studenti;
            this.trenutnaKolona = null;
            this.rastuci = true;

            document.getElementById("sort-index").addEventListener("click", () => this.sortiraj(brojIndeksa));
            document.getElementById("sort-name").addEventListener("click", () => this.sortiraj(imePrezime));
            document.getElementById("sort-year").addEventListener("click", () => this.sortiraj(godinaStudija));
            document.getElementById("sort-department").addEventListener("click", () => this.sortiraj(smer));
            document.getElementById("sort-enrollment").addEventListener("click", () => this.sortiraj(datumUpisa));
        }
        sortiraj(kolona){
            if(this.trenutnaKolona === kolona){
                this.rastuci = !this.rastuci;
            }else{
                this.trenutnaKolona = kolona;
                this.rastuci = true
            }

            const sortirani = [...this.EvidencijaStudenata]
        }
    }*/

    class Paginacija{
        constructor(EvidencijaStudenata){
            this.EvidencijaStudenata = EvidencijaStudenata;
            this.strana = 1;
            this.studentiPoStrani = 3;

            const prethodnaDugme = document.getElementById("prethodna-dugme").addEventListener("click", () => this.prethodnaStrana());
            const sledecaDugme = document.getElementById("sledeca-dugme").addEventListener("click", () => this.sledecaStrana());

        }
        ukupnoStrana(){
            return Math.ceil(this.EvidencijaStudenata.studenti.length / this.studentiPoStrani);
        }
        studentiZaTrenutnuStranu(){
            const pocetak = (this.strana - 1) * this.studentiPoStrani;
            const kraj = pocetak + this.studentiPoStrani;
            return this.EvidencijaStudenata.studenti.slice(pocetak, kraj);
        }
        prethodnaStrana(){
            if(this.strana > 1){
                this.strana--;
                this.prikazi();
            }
        }
        sledecaStrana(){
            if(this.strana < this.ukupnoStrana()){
                this.strana++;
                this.prikazi();
            }
        }
        prikazi(){
            const studentiZaPrikaz = this.studentiZaTrenutnuStranu();
            this.EvidencijaStudenata.iscrtajTabelu(studentiZaPrikaz);
            document.getElementById("info-strana").textContent = 
            `Strana ${this.strana} od ${this.ukupnoStrana()}`;
}
    }

    class Reset{
        constructor(EvidencijaStudenata, pretragaInput){
            this.EvidencijaStudenata = EvidencijaStudenata;
            this.pretragaInput = pretragaInput;

            document.getElementById("reset-button").addEventListener("click", () => {
                this.pretragaInput.value = " ";
                this.EvidencijaStudenata.iscrtajTabelu();
            }); 
        }
    }

    class Brojac{
        constructor(EvidencijaStudenata){
            this.EvidencijaStudenata = EvidencijaStudenata;
            this.kontejner = document.getElementById("brojac");
        }
        azurirajNiz(niz){
            this.kontejner.textContent = `Broj studenata u ovoj tabeli je ${niz.length}`;
        }
    }

const app = new EvidencijaStudenata();
const stat = new Statistika(app.studenti);
const pag = new Paginacija(app);
const res = new Reset(app, app.pretragaInput);
const brojac = new Brojac(app);
brojac.azurirajNiz(app.studenti);
pag.prikazi();
stat.prikazi();












/*let studenti = [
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