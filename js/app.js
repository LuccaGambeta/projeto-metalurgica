function pegar() {
    return JSON.parse(localStorage.getItem("maquinas")) || [];
}

// =========================
// CARREGAR NA TELA
// =========================
function carregar() {
    let maquinas = pegar();

    let tabela = document.getElementById("tabela");
    let select = document.getElementById("select");

    if (!tabela || !select) return;

    tabela.innerHTML = "";
    select.innerHTML = "<option value=''>Selecione</option>";

    maquinas.forEach((m, i) => {

        tabela.innerHTML += `
        <tr>
            <td>${m.nome}</td>
            <td>${m.tipo}</td>
            <td>${m.status}</td>
        </tr>`;

        select.innerHTML += `<option value="${i}">${m.nome}</option>`;
    });
}

// =========================
// CALCULAR TEMPO
// =========================
function calcular() {
    let maquinas = pegar();

    let i = document.getElementById("select").value;
    let qtd = document.getElementById("qtd").value;
    let res = document.getElementById("res");

    if (i === "" || qtd === "") {
        alert("Preencha tudo");
        return;
    }

    let m = maquinas[i];

    let tempo = 1;

    if (m.tipo === "CORTE") tempo = 0.5;
    if (m.tipo === "USINAGEM") tempo = 2;
    if (m.tipo === "CONFORMACAO") tempo = 1.2;

    if (m.status === "PARADA") {
        res.innerText = "Máquina parada";
        return;
    }

    let total = tempo * qtd;

    let h = Math.floor(total / 60);
    let min = Math.round(total % 60);

    res.innerText = h + "h " + min + "min";
}

// =========================
// INICIAR
// =========================
document.addEventListener("DOMContentLoaded", () => {
    carregar();

    let btn = document.getElementById("btnCalcular");
    if (btn) btn.addEventListener("click", calcular);
});