function verificarLogin(){

    let logado = localStorage.getItem("logado");

    if(!logado){
        window.location.href = "login.html";
        return;
    }
}

function verificarPermissao(modulo){

    let logado = localStorage.getItem("logado");

    if(logado === "master") return;

    let user = JSON.parse(logado);

    if(!user.permissoes[modulo]){
        alert("Sem permissão");
        window.location.href = "../index.html";
    }
}