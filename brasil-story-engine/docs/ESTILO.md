# Bíblia de estilo

> **A base visual é `docs/GUIA_DE_ESTILO.md`** (guia oficial do usuário). O preset `minimal` em `config/style.json` implementa esse guia. O preset `bairro` (olhos com esclera, membros grossos) fica disponível como alternativa.

## Identidade visual (preset "minimal")

- **Traço**: contorno preto `#151515`; personagens 6 px (grosso), objetos ~4,5 px (médio), fundos 3 px (fino). Juntas e pontas arredondadas.
- **Proporção**: cabeça grande e redonda (bem maior que o corpo), tronco simples, **braços e pernas finos**, mãos pequenas e redondas, pés pequenos e visíveis.
- **Protagonista**: cabeça redonda **branca-creme**, olhos pretos expressivos com brilho, sobrancelhas simples, boca pequena que muda com a emoção, cabelo cacheado escuro, camiseta laranja, calça azul-marinho, tênis brancos. Nunca muda entre cenas.
- **Coadjuvantes**: mesma linguagem visual; variam tom de pele, cabelo, roupas, acessórios e proporções (levemente).
- **Rosto**: olhos pretos ovais (tamanho, pálpebra e assimetria animáveis); sem nariz e sem orelha; sobrancelhas finas fazem a atuação. Expressões exageradas e legíveis no celular.
- **Movimento**: respiração, piscar, micro-balanço sempre; antecipação → ação → continuidade → assentamento (poseTrack usa easing com overshoot); corrida com linhas de velocidade; reações exageradas (pular pra trás, mãos na cabeça, tremer, cair).
- **Volume**: cada peça tem um lado de sombra (lado de trás mais escuro), luz de topo na cabeça, sombra de contato no chão. Membros de trás 15% mais escuros.
- **Paleta**: quente e levemente dessaturada (`src/core/color.ts → PAL`). Laranja-queimado do protagonista, verde-água, mostarda, lilás. Dinheiro = verde próprio (não reproduz cédulas reais).
- **Cenários**: vetoriais em camadas com parallax; detalhes brasileiros reais e cotidianos (caixa d'água azul, telha colonial, muro com portão basculante, fiação embolada, azulejo de padaria, filtro de barro, ventilador). Sem caricatura (nada de bandeira/carnaval/futebol gratuito).
- **Luz**: `time` do cenário + `Grade` (tinta multiplicada + vinheta). Manhã quente, dia neutro, pôr do sol laranja-lilás, noite azul.
- **Tipografia**: Fredoka (títulos, carimbos), Nunito (UI). Texto na tela só para números, palavras-chave e interfaces.
- **Marcas/IP**: nunca use logos, personagens ou marcas reais. Bancos, lojas e apps são fictícios ("Banco Bairro", "Padaria Estrela").

## Elenco fixo

| id | nome | papel |
|---|---|---|
| `voce` | Você (Davi) | protagonista padrão da 2ª pessoa |
| `bia` | Bia | protagonista alternativa / amiga |
| `neide` | Dona Neide | vizinha que sabe de tudo |
| `valdir` | Seu Valdir | dono da padaria / comerciante |
| `theo` | Théo | criança |
| `joao` | Seu João | idoso / bisavô |
| `rafa` | Rafa | figurante versátil (motorista, repórter, colega) |

Alterne o protagonista entre episódios quando fizer sentido (`bia` em metade dos temas, por ex.).

## Escrita (português brasileiro natural)

- **2ª pessoa**, presente, frases curtas: "Você acorda…", "Na primeira hora…", "Mas três dias depois…".
- Soa como alguém **contando** uma história para um amigo, não lendo um artigo. Use "pra", "tá", "aí" com moderação e só quando combina.
- **Nunca** abra com "Olá pessoal". Abra no meio da ação / na consequência mais estranha.
- Cada bloco precisa de: uma informação nova **ou** uma escalada **ou** uma piada. Se não tem nenhum, corte.
- Humor por **observação** e **contraste** (o detalhe banal no meio do absurdo: o pão de R$ 900), não por exagero de sotaque ou estereótipo.
- Fatos e números: pesquise, use fonte oficial, arredonde de forma honesta ("quase 17 vezes"), coloque as fontes no `meta.json`.
- Proibido: "Neste vídeo vamos explorar", "mergulhar", "é importante ressaltar", "em suma", "no mundo de hoje", listas de três adjetivos, perguntas retóricas em série, repetir a mesma estrutura de frase em sequência.
- Falas de personagem: curtas, com voz própria (Dona Neide fala "meu filho", Seu Valdir chama todo mundo de "chefe").
- Termine com **ironia ou virada** que nasce da própria premissa. Sem "continua no próximo episódio" sem motivo.

## Estrutura de um episódio

| ato | % do tempo (8–15 min) | o que acontece |
|---|---|---|
| A. Hook | 0–5% | consequência intrigante, sem explicação |
| B. Premissa | 5–10% | o que mudou + as regras |
| C. Primeira fase | 10–25% | protagonista experimenta a novidade (lado bom) |
| D. Escalada | 25–45% | cada evento maior que o anterior |
| E. Consequências inesperadas | 45–60% | efeitos não óbvios (com fatos) |
| F. Problema central | 60–75% | conflito real ameaça protagonista/mundo |
| G. Clímax | 75–88% | maior consequência da premissa |
| H. Conclusão | 88–96% | resolução satisfatória |
| I. Última surpresa | 96–100% | ironia / virada final |

Ritmo de cortes: uma cena nova quando muda o lugar, a ação ou entra informação nova. Em média 4–8 s por cena, nunca > 12 s sem mudança de câmera ou ação. Para 10 min: ~90–130 cenas, ~1.500–1.700 palavras de narração.
