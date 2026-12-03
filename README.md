# Space Legacy: Exploradores que Fizeram História

Site educativo criado para o desafio **"Abandonados, mas Não Esquecidos"** do NASA Space Apps Challenge 2026. Ele apresenta equipamentos que a NASA deixou na Lua, em Marte e no espaço profundo, separando fatos documentados de dramatizações.

**Acesse:** https://monica1602.github.io/Historias-Espaciais/

Funciona direto no navegador, no computador ou no celular, sem login e sem instalar nada.

**Apresentação:** slides explicando o site, em [PowerPoint](apresentacao/Space_Legacy_Apresentacao.pptx) e em [PDF](apresentacao/Space_Legacy_Apresentacao.pdf).

**Vídeo:** demonstração narrada do site (2min44s). [Assistir no navegador](https://cdn.jsdelivr.net/gh/monica1602/Historias-Espaciais@main/apresentacao/Space_Legacy_video.mp4) ou [baixar o arquivo](apresentacao/Space_Legacy_video.mp4).

## O que tem no site

- **Explorar:** mapas da Lua e de Marte com 16 pontos clicáveis e um esquema do espaço profundo com 5 sondas. Cada ficha traz situação atual, precisão da localização, foto da NASA e fontes oficiais.
- **Histórias:** Opportunity, jipe lunar da Apollo 15 e Voyager 1, com escolha de caminho, versões para 7–10 e 11–15 anos, narração por voz e atividade final.
- **Desafios:** quiz com 12 perguntas, linha do tempo, associação instrumento → descoberta e certificado simbólico.
- **Professores:** plano de aula, ficha de observação e tabela comparativa.
- **Acessibilidade:** navegação por teclado, ajuste de texto, alto contraste, redução de movimento, textos alternativos e leitura por voz.

## Como rodar

É um site estático, sem dependências. Abra `index.html` ou rode um servidor local:

```bash
python3 -m http.server 8080
# abra http://localhost:8080
```

Para verificar a base de dados (IDs, coordenadas, fontes, imagens), abra `http://localhost:8080/tests/verificar.html`.

## Publicação

O site é publicado pelo GitHub Pages a partir da branch `main`, pasta `/ (root)`. Cada merge no `main` atualiza o site em cerca de 1 minuto. O arquivo `.nojekyll` faz o GitHub servir os arquivos sem processamento.

## Privacidade e progresso

O site não tem servidor nem coleta dados. Equipamentos vistos, histórias concluídas, resultado do quiz, nome do certificado e preferências de acessibilidade ficam só no navegador (`localStorage`). Se o navegador bloquear esse armazenamento, o site funciona normalmente, mas o progresso não é guardado. O botão **Ouvir** usa a voz do próprio navegador e só aparece quando ela está disponível.

## Estrutura

| Arquivo | Conteúdo |
|---|---|
| `js/dados.js` | 21 equipamentos, situações e fontes |
| `js/historias.js` | 3 histórias interativas |
| `js/desafios.js` | quiz, linha do tempo e associação |
| `js/app.js` | navegação e renderização |
| `css/style.css` | visual, responsividade e alto contraste |
| `img/` | fotos e mapas da NASA (domínio público) |
| `tests/verificar.html` | verificação automática da base de dados |

## Como adicionar um equipamento

1. Coloque a foto da NASA em `img/`.
2. Acrescente um item em `SL.EQUIPAMENTOS`, em `js/dados.js`, com `status`, `precisao`, coordenadas, foto (com NASA ID, crédito e texto alternativo) e fontes.
3. Abra `tests/verificar.html` e confira se tudo passou.

## Limitações

- A versão em inglês ainda não existe; aparece como "em breve".
- A área de professores não lista os códigos exatos da BNCC; o professor deve conferir no documento oficial.
- A situação das missões ativas (Curiosity, Perseverance, Voyager e New Horizons) muda com o tempo e precisa ser revisada periodicamente nas fontes da NASA.

## Fontes

Dados verificados em 29/11/2026 no catálogo [NASA NSSDCA](https://nssdc.gsfc.nasa.gov/nmc/spacecraft/), nas páginas de missão de [NASA Science](https://science.nasa.gov) e na [NASA Image and Video Library](https://images.nasa.gov). Mapa da Lua: NASA SVS (LRO/LROC). Mapa de Marte: NASA/JPL/MSSS (PIA03467).

Projeto educativo independente. Não é um site oficial da NASA.
