document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("enviar").addEventListener("click", validaformulario);

    function validaformulario() {
        var nome = document.getElementById("nome-da-usuaria").value;
        var email = document.getElementById("email").value;

        if (nome !== "" && email !== "") {
            alert("Prontinho! Você receberá as novidades por email.");
        } else {
            alert("Por favor, preencha os campos nome e email!");
        }
    }
});