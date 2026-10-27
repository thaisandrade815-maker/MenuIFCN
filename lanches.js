
async function carregarLanchesPublicos() {
    const { data, error } = await clienteSupabase
        .from("lanches")
        .select("dia, lanche");

    if (error) {
        console.error("Erro ao carregar o cardápio:", error);
        return;
    }

    data.forEach(({ dia, lanche }) => {
        const blocos = document.querySelectorAll("#cardapio .dia");

        blocos.forEach(bloco => {
            const titulo = bloco.querySelector("h3");

            if (!titulo || titulo.textContent.trim() !== dia) {
                return;
            }

            bloco.querySelectorAll(".refeicao").forEach(refeicao => {
                const nome = refeicao.querySelector("strong");

                if (
                    nome &&
                    nome.textContent.toLowerCase().includes("lanche")
                ) {
                    const paragrafo = refeicao.querySelector("p");

                    if (paragrafo) {
                        paragrafo.textContent = lanche;
                    }
                }
            });
        });
    });
}

document.addEventListener("DOMContentLoaded", carregarLanchesPublicos);
