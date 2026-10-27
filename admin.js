
async function iniciarAreaAdmin() {
    const { data: { session }, error: erroSessao } =
        await clienteSupabase.auth.getSession();

    if (erroSessao || !session) {
        window.location.replace("login.html");
        return;
    }

    const botaoSair = document.createElement("button");
    botaoSair.type = "button";
    botaoSair.textContent = "Voltar para o cardápio público";
    document.querySelector("main")?.prepend(botaoSair);

    botaoSair.addEventListener("click", async () => {
        await clienteSupabase.auth.signOut();
        window.location.replace("estética.html");
    });

    const { data, error } = await clienteSupabase
        .from("lanches")
        .select("dia, lanche");

    if (error) {
        alert("Não foi possível carregar o cardápio.");
        console.error(error);
        return;
    }

    data.forEach(({ dia, lanche }) => {
        document.querySelectorAll("#cardapio .dia").forEach(bloco => {
            const titulo = bloco.querySelector("h3");

            if (!titulo || titulo.textContent.trim() !== dia) return;

            bloco.querySelectorAll(".refeicao").forEach(refeicao => {
                const nome = refeicao.querySelector("strong");

                if (
                    !nome ||
                    !nome.textContent.toLowerCase().includes("lanche")
                ) return;

                const paragrafo = refeicao.querySelector("p");
                if (!paragrafo) return;

                paragrafo.textContent = lanche;

                const campo = document.createElement("input");
                campo.type = "text";
                campo.maxLength = 200;
                campo.value = lanche;
                campo.setAttribute("aria-label", `Lanche de ${dia}`);

                const botaoSalvar = document.createElement("button");
                botaoSalvar.type = "button";
                botaoSalvar.textContent = "Salvar lanche";

                botaoSalvar.addEventListener("click", async () => {
                    const novoLanche = campo.value.trim();

                    if (!novoLanche) {
                        alert("Digite o nome do lanche.");
                        return;
                    }

                    botaoSalvar.disabled = true;

                    const { error: erroSalvar } = await clienteSupabase
                        .from("lanches")
                        .update({ lanche: novoLanche })
                        .eq("dia", dia);

                    botaoSalvar.disabled = false;

                    if (erroSalvar) {
                        console.error(erroSalvar);
                        alert("Não foi possível salvar o lanche.");
                        return;
                    }

                    paragrafo.textContent = novoLanche;
                    alert("Lanche atualizado com sucesso!");
                });

                const controles = document.createElement("div");
                controles.className = "controles-lanche";
                controles.append(campo, botaoSalvar);
                paragrafo.after(controles);
            });
        });
    });
}

document.addEventListener("DOMContentLoaded", iniciarAreaAdmin);
