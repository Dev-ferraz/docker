document.addEventListener("DOMContentLoaded", async function () {
    const token = localStorage.getItem("token"); // ⚡ mesmo nome do login

    if (!token) {
        redirecionarParaLogin("Acesso negado! Faça login primeiro.");
        return;
    }

    try {
      const response = await fetch("http://localhost:8081/auth/validarToken", {
    method: "GET",
    headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
    }
});

        if (!response.ok) {
            throw new Error("Token inválido ou expirado.");
        }

        console.log("Token válido:", await response.text());

        // Botões
        const btnCadastro = document.getElementById("btnCadastroProdutos");
        if (btnCadastro) {
            btnCadastro.addEventListener("click", function () {
                window.location.href = "/Components_html/cadastro_produtos.html";
            });
        }

        const btnAdministrativo = document.getElementById("btnAdministrativo");
        if (btnAdministrativo) {
            btnAdministrativo.addEventListener("click", function () {
                window.location.href = "/Components_html/administracao.html";
            });
        }

    } catch (error) {
        console.error("Erro de autenticação:", error);
        redirecionarParaLogin("Sessão expirada. Faça login novamente.");
    }

    function redirecionarParaLogin(mensagem) {
        alert(mensagem);
        localStorage.removeItem("token"); // ⚡ mesmo nome do token
        window.location.href = "/Components_html/login.html";
    }
});
