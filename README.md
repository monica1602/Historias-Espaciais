# Space Legacy: Exploradores que Fizeram História

Site educativo criado para o desafio **"Abandonados, mas Não Esquecidos"** do NASA Space Apps Challenge 2026. Ele apresenta equipamentos que a NASA deixou na Lua, em Marte e no espaço profundo, separando fatos documentados de dramatizações.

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

## Estrutura

| Arquivo | Conteúdo |
|---|---|
| `js/dados.js` | 21 equipamentos, situações e fontes |
| `js/historias.js` | 3 histórias interativas |
| `js/desafios.js` | quiz, linha do tempo e associação |
| `js/app.js` | navegação e renderização |
| `css/style.css` | visual, responsividade e alto contraste |
| `img/` | fotos e mapas da NASA (domínio público) |

## Fontes

Dados verificados em 29/11/2026 no catálogo [NASA NSSDCA](https://nssdc.gsfc.nasa.gov/nmc/spacecraft/), nas páginas de missão de [NASA Science](https://science.nasa.gov) e na [NASA Image and Video Library](https://images.nasa.gov). Mapa da Lua: NASA SVS (LRO/LROC). Mapa de Marte: NASA/JPL/MSSS (PIA03467).

Projeto educativo independente. Não é um site oficial da NASA.
