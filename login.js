const formularioLogin = document.getElementById("formLogin");
const mensagemLogin = document.getElementById("mensagemLogin");

formularioLogin.addEventListener("submit", async evento => {
    evento.preventDefault();

    mensagemLogin.textContent = "Verificando acesso...";

    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;

    try {
        const { data, error } =
            await clienteSupabase.auth.signInWithPassword({
                email: email,
                password: senha
            });

        if (error) {
            console.error("Erro de login:", error);
            mensagemLogin.textContent =
                "Erro: " + error.message;
            return;
        }

        if (data.session) {
            window.location.href = "admin.html";
        } else {
            mensagemLogin.textContent =
                "Login realizado, mas nenhuma sessão foi criada.";
        }
    } catch (erro) {
        console.error("Erro inesperado:", erro);
        mensagemLogin.textContent =
            "Não foi possível conectar ao sistema. Verifique a conexão e a configuração.";
    }
});