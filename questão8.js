const usuario = "admin"
const senha = "123456"

function verificarUsuario (usuario) { 
    if(usuario === "admin") {
        return true
    } else {
        return false
    }

}
function verificarSenha (senha) { 
     if(senha === "123456") {
        return true
    } else {
        return false
    }
}

function realizarLogin(usuario, senha) {
    const Usuariologado = verificarUsuario(usuario);
    const Senhalogada = verificarSenha(senha);
    if (Usuariologado === false)  {
        return "Usuário incorreto, por favor, insira outro nome."
    }

    if (Usuariologado === true && Senhalogada === true) {
        return "Login realizado com sucesso."
    }


    if (Usuariologado === true && Senhalogada === false) {
        return "Senha incorreta, por favor, insire a correta."
    }
}   
console.log("Simulação de Login");
console.log(realizarLogin(usuario, senha));