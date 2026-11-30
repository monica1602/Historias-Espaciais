/* Base de equipamentos do Space Legacy.
   Fontes principais: NASA NSSDCA (nssdc.gsfc.nasa.gov) e NASA Science (science.nasa.gov).
   Situação operacional verificada em 29/11/2026. */
window.SL = window.SL || {};

SL.VERIFICADO_EM = "29/11/2026";

SL.STATUS = {
  superficie: { rotulo: "Deixado na superfície", desc: "Equipamento sem função ativa, deixado no local onde trabalhou." },
  encerrada: { rotulo: "Missão encerrada", desc: "A NASA não recebe mais sinais; o equipamento continua no local." },
  operacional: { rotulo: "Ainda operacional", desc: "Continua trabalhando e enviando dados." },
  transito_ativo: { rotulo: "Em viagem e ativo", desc: "Viaja pelo espaço e ainda se comunica com a Terra." },
  transito_inativo: { rotulo: "Em viagem, sem contato", desc: "Continua viajando pelo espaço, mas não envia mais sinais." }
};

SL.PRECISAO = {
  confirmada: "Coordenada publicada pela NASA",
  aproximada: "Posição aproximada",
  trajetoria: "Sem posição fixa: está em trajetória"
};

const NSSDCA = (id) => `https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=${id}`;

SL.EQUIPAMENTOS = [
  // ---------------- LUA ----------------
  {
    id: "apollo11", nome: "Módulo Lunar Eagle (Apollo 11) — estágio de descida", tipo: "Módulo de pouso",
    destino: "lua", agencia: "NASA", missao: "Apollo 11",
    lancamento: "16/07/1969", pouso: "20/07/1969", duracao: "Cerca de 21 horas e meia na superfície",
    status: "superficie",
    local: { nome: "Mar da Tranquilidade", lat: 0.6741, lon: 23.4730, precisao: "confirmada",
      nota: "A NASA registra o pacote de experimentos a cerca de 17 m ao sul do módulo, em 0,6735° N e 23,4730° L." },
    objetivo: "Fazer o primeiro pouso tripulado na Lua e trazer os astronautas de volta à Terra com segurança.",
    instrumentos: ["Sismômetro passivo (detectava tremores na Lua)", "Refletor de laser (espelho para medir a distância Terra–Lua)", "Folha coletora de vento solar"],
    descobertas: ["Neil Armstrong e Buzz Aldrin foram os primeiros humanos a caminhar na Lua.", "Trouxeram amostras de rochas e solo lunar para estudo na Terra."],
    curiosidades: ["Aldrin descreveu a paisagem como “desolação magnífica”.", "O estágio de descida serviu de plataforma de lançamento para a parte de subida, que levou os astronautas de volta à órbita."],
    relacoes: ["apollo12", "apollo15"],
    img: { arq: "apollo11.jpg", nasaId: "as11-40-5927", credito: "NASA", alt: "Módulo lunar dourado e prateado apoiado sobre quatro pernas no solo cinzento da Lua." },
    fontes: [{ t: "NASA NSSDCA — Apollo 11 Lunar Module / EASEP", u: NSSDCA("1969-059C") }, { t: "NASA — Apollo 11", u: "https://www.nasa.gov/mission/apollo-11/" }]
  },
  {
    id: "apollo12", nome: "Módulo Lunar Intrepid (Apollo 12) — estágio de descida", tipo: "Módulo de pouso",
    destino: "lua", agencia: "NASA", missao: "Apollo 12",
    lancamento: "14/11/1969", pouso: "19/11/1969", duracao: "Cerca de 31 horas e meia na superfície",
    status: "superficie",
    local: { nome: "Oceano das Tempestades", lat: -3.0128, lon: -23.4219, precisao: "confirmada" },
    objetivo: "Testar um pouso de precisão em um ponto escolhido: ao lado da sonda Surveyor 3, que estava na Lua desde 1967.",
    instrumentos: ["ALSEP: estação de experimentos com sismômetro, magnetômetro e detectores de partículas", "Folha coletora de vento solar"],
    descobertas: ["Mostrou que era possível pousar com precisão em um local planejado.", "Os astronautas coletaram 34,35 kg de amostras de rocha e solo.", "Recolheram peças da Surveyor 3 para estudar como materiais se comportam após anos na Lua."],
    curiosidades: ["Os astronautas Charles Conrad e Alan Bean caminharam até a Surveyor 3, que estava a algumas centenas de metros do módulo."],
    relacoes: ["surveyor3", "apollo11"],
    img: { arq: "apollo12.jpg", nasaId: "AS12-48-7133", credito: "NASA", alt: "A sonda Surveyor 3 em primeiro plano e o módulo lunar da Apollo 12 ao fundo, na superfície da Lua." },
    fontes: [{ t: "NASA NSSDCA — Apollo 12 Lunar Module / ALSEP", u: NSSDCA("1969-099C") }]
  },
  {
    id: "surveyor3", nome: "Surveyor 3", tipo: "Sonda de pouso robótica",
    destino: "lua", agencia: "NASA", missao: "Programa Surveyor",
    lancamento: "17/04/1967", pouso: "20/04/1967 (horário universal)", duracao: "Cerca de duas semanas de operação na superfície",
    status: "superficie",
    local: { nome: "Oceano das Tempestades", lat: -3.0162, lon: -23.418, precisao: "confirmada",
      nota: "A NASA publica 3,0162° S e 336,582° L, o mesmo que 23,418° O." },
    objetivo: "Preparar os pousos tripulados do programa Apollo, testando o pouso suave e estudando o solo lunar.",
    instrumentos: ["Câmera de televisão", "Amostrador de solo (uma pá mecânica)", "Sensores de temperatura e de radar"],
    descobertas: ["A pá cavou valas de até 18 cm e mostrou como o solo lunar reagia ao peso.", "A câmera enviou 6.326 imagens para a Terra."],
    curiosidades: ["Os motores continuaram ligados por mais tempo que o previsto no pouso, e a sonda tocou o solo mais de uma vez antes de parar.", "Em 1969, os astronautas da Apollo 12 visitaram a sonda e trouxeram a câmera de volta para a Terra."],
    relacoes: ["apollo12"],
    img: { arq: "surveyor3.jpg", nasaId: "as12-48-7121", credito: "NASA", alt: "Sonda Surveyor 3, de estrutura metálica com antenas, dentro de uma cratera rasa na Lua." },
    fontes: [{ t: "NASA NSSDCA — Surveyor 3", u: NSSDCA("1967-035A") }]
  },
  {
    id: "apollo15", nome: "Veículo Lunar Itinerante (Apollo 15)", tipo: "Jipe lunar (LRV)",
    destino: "lua", agencia: "NASA", missao: "Apollo 15",
    lancamento: "26/07/1971", pouso: "30/07/1971", duracao: "Três saídas de exploração em 3 dias",
    status: "superficie",
    local: { nome: "Hadley–Apeninos", lat: 26.1324, lon: 3.6333, precisao: "aproximada",
      nota: "O ponto marca o módulo lunar (26,13239° N, 3,63330° L). O jipe foi estacionado perto dele." },
    objetivo: "Levar os astronautas mais longe do módulo lunar para estudar montanhas, crateras e o canal Hadley Rille.",
    instrumentos: ["Câmera de TV controlada da Terra", "Antena para falar direto com a Terra", "Instrumentos da estação ALSEP deixada no local"],
    descobertas: ["Primeiro uso de um jipe na Lua.", "Os astronautas percorreram 27,9 km e coletaram 77,31 kg de amostras.", "Entre as amostras está a rocha apelidada de “Rocha Gênesis”, um pedaço muito antigo da crosta lunar."],
    curiosidades: ["David Scott soltou ao mesmo tempo um martelo e uma pena de falcão: sem ar, os dois caíram juntos, como Galileu previa."],
    relacoes: ["apollo16", "apollo17", "apollo11"],
    img: { arq: "apollo15.jpg", nasaId: "as15-86-11603", credito: "NASA", alt: "Astronauta James Irwin ao lado do jipe lunar, com montanhas lunares ao fundo." },
    fontes: [{ t: "NASA NSSDCA — Apollo 15 Lunar Module / ALSEP", u: NSSDCA("1971-063C") }]
  },
  {
    id: "apollo16", nome: "Veículo Lunar Itinerante (Apollo 16)", tipo: "Jipe lunar (LRV)",
    destino: "lua", agencia: "NASA", missao: "Apollo 16",
    lancamento: "16/04/1972", pouso: "21/04/1972 (horário universal)", duracao: "Três saídas de exploração",
    status: "superficie",
    local: { nome: "Planalto de Descartes", lat: -8.973, lon: 15.5002, precisao: "aproximada",
      nota: "O ponto marca o módulo lunar (8,9730° S, 15,5002° L). O jipe ficou perto dele." },
    objetivo: "Explorar pela primeira vez os planaltos lunares, regiões altas e claras da Lua.",
    instrumentos: ["Jipe lunar com câmera de TV", "Estação de experimentos ALSEP"],
    descobertas: ["As rochas coletadas eram principalmente brechas, rochas formadas pelo impacto de asteroides.", "Esse resultado mudou a ideia de como os planaltos lunares se formaram."],
    curiosidades: ["A equipe era formada por John Young e Charles Duke na superfície, com Ken Mattingly em órbita."],
    relacoes: ["apollo15", "apollo17"],
    img: { arq: "apollo16.jpg", nasaId: "as16-116-18578", credito: "NASA", alt: "Astronauta John Young junto ao jipe lunar, com o módulo lunar ao fundo." },
    fontes: [{ t: "NASA NSSDCA — Apollo 16 Lunar Module / ALSEP", u: NSSDCA("1972-031C") }]
  },
  {
    id: "apollo17", nome: "Veículo Lunar Itinerante (Apollo 17)", tipo: "Jipe lunar (LRV)",
    destino: "lua", agencia: "NASA", missao: "Apollo 17",
    lancamento: "07/12/1972", pouso: "11/12/1972", duracao: "Três saídas de exploração",
    status: "superficie",
    local: { nome: "Vale Taurus–Littrow", lat: 20.1911, lon: 30.7723, precisao: "aproximada",
      nota: "O ponto marca o módulo lunar (20,1911° N, 30,7723° L). O jipe ficou perto dele." },
    objetivo: "Estudar um vale cercado de montanhas, com rochas antigas e sinais de vulcanismo.",
    instrumentos: ["Jipe lunar", "Experimento sísmico ativo (pequenas explosões controladas para estudar o subsolo)", "Estação ALSEP"],
    descobertas: ["O geólogo Harrison Schmitt encontrou um solo alaranjado, formado por pequenas contas de vidro vulcânico."],
    curiosidades: ["Foi a última missão Apollo a pousar na Lua. Eugene Cernan foi o último a deixar a superfície."],
    relacoes: ["apollo15", "apollo16"],
    img: { arq: "apollo17.jpg", nasaId: "as17-147-22527", credito: "NASA", alt: "Astronauta Eugene Cernan dirigindo o jipe lunar na Apollo 17." },
    fontes: [{ t: "NASA NSSDCA — Apollo 17 Lunar Module / ALSEP", u: NSSDCA("1972-096C") }]
  },

  // ---------------- MARTE ----------------
  {
    id: "viking1", nome: "Viking 1 (módulo de pouso)", tipo: "Módulo de pouso",
    destino: "marte", agencia: "NASA", missao: "Viking",
    lancamento: "20/08/1975", pouso: "20/07/1976", duracao: "De 1976 a 1982",
    status: "encerrada",
    local: { nome: "Chryse Planitia", lat: 22.27, lon: -47.95, precisao: "confirmada",
      nota: "A NASA publica 22,27° N e 312,05° L (coordenadas planetocêntricas), o mesmo que 47,95° O." },
    objetivo: "Fotografar a superfície de Marte, estudar o clima e procurar sinais de vida no solo.",
    instrumentos: ["Câmeras", "Braço coletor de amostras", "Laboratório de biologia", "Estação meteorológica"],
    descobertas: ["Enviou as primeiras imagens tiradas da superfície de Marte por uma missão dos EUA.", "Os testes de biologia não trouxeram uma resposta definitiva sobre vida em Marte."],
    curiosidades: ["Funcionou até 13/11/1982, quando o contato foi perdido."],
    relacoes: ["viking2", "phoenix"],
    img: { arq: "viking1.jpg", nasaId: "PIA00565", credito: "NASA/JPL", alt: "Parte do módulo Viking 1 com a bandeira dos EUA pintada, e o solo de Marte ao fundo." },
    fontes: [{ t: "NASA NSSDCA — Viking 1 Lander", u: NSSDCA("1975-075C") }]
  },
  {
    id: "viking2", nome: "Viking 2 (módulo de pouso)", tipo: "Módulo de pouso",
    destino: "marte", agencia: "NASA", missao: "Viking",
    lancamento: "09/09/1975", pouso: "03/09/1976", duracao: "1.281 dias marcianos (até 1980)",
    status: "encerrada",
    local: { nome: "Utopia Planitia", lat: 47.6673, lon: 134.2809, precisao: "confirmada" },
    objetivo: "Repetir os estudos da Viking 1 em outra região, mais ao norte de Marte.",
    instrumentos: ["Câmeras", "Braço coletor", "Laboratório de biologia", "Estação meteorológica"],
    descobertas: ["Fotografou geada de água sobre o solo marciano durante o inverno."],
    curiosidades: ["Foi desligado em 11/04/1980, quando as baterias falharam."],
    relacoes: ["viking1"],
    img: { arq: "viking2.jpg", nasaId: "PIA00573", credito: "NASA/JPL", alt: "Solo de Marte coberto por uma fina camada de geada branca, ao lado de parte do módulo Viking 2." },
    fontes: [{ t: "NASA NSSDCA — Viking 2 Lander", u: NSSDCA("1975-083C") }]
  },
  {
    id: "sojourner", nome: "Sojourner (Mars Pathfinder)", tipo: "Rover",
    destino: "marte", agencia: "NASA", missao: "Mars Pathfinder",
    lancamento: "04/12/1996", pouso: "04/07/1997", duracao: "Cerca de 3 meses (planejado: 7 dias para o rover)",
    status: "encerrada",
    local: { nome: "Ares Vallis", lat: 19.33, lon: -33.55, precisao: "aproximada",
      nota: "O ponto marca o módulo Pathfinder (19,33° N, 33,55° O). O pequeno rover andou perto dele." },
    objetivo: "Testar um jeito mais barato de pousar em Marte e levar o primeiro rover com rodas a outro planeta.",
    instrumentos: ["Espectrômetro de raios X (APXS) para analisar a composição das rochas", "Câmeras"],
    descobertas: ["Pedras arredondadas no local sugerem que água corrente passou por ali no passado.", "Observou nuvens de gelo de água no começo da manhã."],
    curiosidades: ["Para pousar, o módulo foi envolvido por airbags e quicou cerca de 15 vezes antes de parar."],
    relacoes: ["spirit", "opportunity"],
    img: { arq: "sojourner.jpg", nasaId: "PIA04318", credito: "NASA/JPL", alt: "Pequeno rover Sojourner entre pedras na superfície de Marte." },
    fontes: [{ t: "NASA NSSDCA — Mars Pathfinder", u: NSSDCA("1996-068A") }, { t: "NASA Science — Mars Pathfinder", u: "https://science.nasa.gov/mission/mars-pathfinder/" }]
  },
  {
    id: "spirit", nome: "Spirit", tipo: "Rover",
    destino: "marte", agencia: "NASA", missao: "Mars Exploration Rovers",
    lancamento: "10/06/2003", pouso: "04/01/2004", duracao: "Mais de 6 anos (planejado: 90 dias marcianos)",
    status: "encerrada",
    local: { nome: "Cratera Gusev", lat: -14.572, lon: 175.478, precisao: "aproximada",
      nota: "O ponto marca o local de pouso (14,572° S, 175,478° L). O rover percorreu 7,73 km a partir dali." },
    objetivo: "Procurar nas rochas e no solo pistas de que já houve água em Marte.",
    instrumentos: ["Câmera panorâmica (Pancam)", "Espectrômetros (APXS e Mössbauer)", "Microscópio", "Ferramenta de raspar rochas (RAT)"],
    descobertas: ["Encontrou rochas e solos que indicam a ação de água no passado da cratera Gusev."],
    curiosidades: ["Em 2009 ficou preso em solo fofo. A última transmissão chegou em 22/03/2010."],
    relacoes: ["opportunity", "sojourner"],
    img: { arq: "spirit.jpg", nasaId: "PIA05040", credito: "NASA/JPL", alt: "Vista do próprio rover Spirit, com seu deck e o solo de Marte ao redor." },
    fontes: [{ t: "NASA NSSDCA — Spirit", u: NSSDCA("2003-027A") }, { t: "NASA Science — Spirit e Opportunity", u: "https://science.nasa.gov/mission/mars-exploration-rovers-spirit-and-opportunity/" }]
  },
  {
    id: "opportunity", nome: "Opportunity", tipo: "Rover",
    destino: "marte", agencia: "NASA", missao: "Mars Exploration Rovers",
    lancamento: "07/07/2003 (horário da Flórida)", pouso: "25/01/2004", duracao: "Quase 15 anos (planejado: 90 dias marcianos)",
    status: "encerrada",
    local: { nome: "Meridiani Planum", lat: -1.946, lon: -5.527, precisao: "aproximada",
      nota: "O ponto marca o local de pouso (1,946° S, 354,473° L). O rover percorreu 45,16 km a partir dali." },
    objetivo: "Investigar se a região de Meridiani Planum já teve água, usando rochas como pistas.",
    instrumentos: ["Câmera panorâmica (Pancam)", "Espectrômetros (APXS e Mössbauer)", "Microscópio", "Ferramenta de raspar rochas (RAT)"],
    descobertas: ["Encontrou pequenas esferas de hematita, apelidadas de “mirtilos”, que se formam com a ajuda de água.", "As rochas em camadas mostraram que já existiu água líquida nesse local."],
    curiosidades: ["Silenciou em junho de 2018, durante uma enorme tempestade de poeira.", "Seu recorde de distância percorrida fora da Terra só foi superado em 11/10/2026, pelo rover Perseverance."],
    relacoes: ["spirit", "perseverance", "curiosity"],
    img: { arq: "opportunity.jpg", nasaId: "PIA20285", credito: "NASA/JPL-Caltech", alt: "Braço robótico do Opportunity tocando uma rocha, visto pelas câmeras do próprio rover." },
    fontes: [{ t: "NASA NSSDCA — Opportunity", u: NSSDCA("2003-032A") }, { t: "NASA Science — Spirit e Opportunity", u: "https://science.nasa.gov/mission/mars-exploration-rovers-spirit-and-opportunity/" }]
  },
  {
    id: "phoenix", nome: "Phoenix", tipo: "Módulo de pouso",
    destino: "marte", agencia: "NASA", missao: "Phoenix Mars Lander",
    lancamento: "04/08/2007", pouso: "25/05/2008", duracao: "Cerca de 5 meses (planejado: 90 dias)",
    status: "encerrada",
    local: { nome: "Planícies árticas do norte", lat: 68.15, lon: -125.9, precisao: "aproximada",
      nota: "A NASA indica o local nominal de pouso em 68,15° N e 125,9° O." },
    objetivo: "Cavar o solo perto do polo norte de Marte para estudar o gelo de água e saber se o local já foi habitável.",
    instrumentos: ["Braço robótico com pá", "Laboratório de química do solo", "Estação meteorológica com laser (lidar)"],
    descobertas: ["Confirmou gelo de água logo abaixo da superfície: pedaços brilhantes de uma vala sumiram (viraram vapor) em quatro dias.", "Encontrou perclorato, uma substância química no solo."],
    curiosidades: ["A última transmissão chegou em 02/11/2008, quando faltou luz do Sol para gerar energia no inverno."],
    relacoes: ["viking2", "insight"],
    img: { arq: "phoenix.jpg", nasaId: "PIA10701", credito: "NASA/JPL-Caltech/University of Arizona", alt: "Imagem feita da órbita: o módulo Phoenix aparece como um pequeno ponto azulado no solo avermelhado." },
    fontes: [{ t: "NASA NSSDCA — Phoenix Mars Lander", u: NSSDCA("2007-034A") }, { t: "NASA Science — Phoenix", u: "https://science.nasa.gov/mission/phoenix/" }]
  },
  {
    id: "curiosity", nome: "Curiosity", tipo: "Rover",
    destino: "marte", agencia: "NASA", missao: "Mars Science Laboratory",
    lancamento: "26/11/2011", pouso: "06/08/2012 (horário universal)", duracao: "Desde 2012, em andamento",
    status: "operacional",
    local: { nome: "Cratera Gale", lat: -4.5895, lon: 137.4417, precisao: "aproximada",
      nota: "O ponto marca o local de pouso. O rover continua se movendo pela cratera e pelo Monte Sharp." },
    objetivo: "Descobrir se Marte já teve condições para abrigar vida microscópica.",
    instrumentos: ["Laboratório químico (SAM)", "Laser que analisa rochas a distância (ChemCam)", "Câmeras e furadeira de rochas"],
    descobertas: ["Mostrou que a cratera Gale já teve um lago com condições que poderiam sustentar vida microscópica."],
    curiosidades: ["Funciona com energia nuclear (um gerador a plutônio), e não com painéis solares."],
    relacoes: ["perseverance", "opportunity"],
    img: { arq: "curiosity.jpg", nasaId: "PIA19808", credito: "NASA/JPL-Caltech/MSSS", alt: "Autorretrato do rover Curiosity visto de baixo, sobre o solo de Marte." },
    fontes: [{ t: "NASA Science — Curiosity", u: "https://science.nasa.gov/mission/msl-curiosity/" }, { t: "NASA NSSDCA — Mars Science Laboratory", u: NSSDCA("2011-070A") }]
  },
  {
    id: "insight", nome: "InSight", tipo: "Módulo de pouso (estação fixa)",
    destino: "marte", agencia: "NASA", missao: "InSight",
    lancamento: "05/05/2018", pouso: "26/11/2018", duracao: "De 2018 a 2022",
    status: "encerrada",
    local: { nome: "Elysium Planitia", lat: 4.5, lon: 135.9, precisao: "aproximada",
      nota: "A NASA indica a região de pouso centrada em cerca de 4,5° N e 135,9° L." },
    objetivo: "Estudar o interior de Marte: crosta, manto e núcleo.",
    instrumentos: ["Sismômetro (SEIS) para medir “martemotos”", "Sonda de calor HP3 (a “toupeira”)", "Medidas de rádio da rotação do planeta"],
    descobertas: ["Registrou tremores em Marte e ajudou a medir o tamanho do núcleo e a espessura da crosta."],
    curiosidades: ["A “toupeira” deveria cavar cerca de 5 m, mas o solo não ajudou e ela não chegou a essa profundidade.", "A poeira cobriu os painéis solares. A última transmissão chegou em 15/12/2022."],
    relacoes: ["curiosity", "phoenix"],
    img: { arq: "insight.jpg", nasaId: "PIA25287", credito: "NASA/JPL-Caltech", alt: "Último autorretrato do InSight, com os painéis solares cobertos de poeira." },
    fontes: [{ t: "NASA Science — InSight", u: "https://science.nasa.gov/mission/insight/" }, { t: "NASA NSSDCA — InSight", u: NSSDCA("2018-042A") }]
  },
  {
    id: "perseverance", nome: "Perseverance", tipo: "Rover",
    destino: "marte", agencia: "NASA", missao: "Mars 2020",
    lancamento: "30/07/2020", pouso: "18/02/2021", duracao: "Desde 2021, em andamento",
    status: "operacional",
    local: { nome: "Cratera Jezero", lat: 18.4447, lon: 77.4508, precisao: "aproximada",
      nota: "O ponto marca o local de pouso. O rover continua se movendo." },
    objetivo: "Procurar sinais de vida microscópica antiga e guardar amostras de rochas em tubos.",
    instrumentos: ["Câmeras Mastcam-Z", "Instrumentos de química (PIXL, SHERLOC)", "Sistema de coleta de amostras", "MOXIE: produziu oxigênio a partir do ar de Marte"],
    descobertas: ["Estuda uma cratera onde existiu um lago e um delta de rio.", "Em 2025, uma amostra da rocha “Cheyava Falls” foi apontada como possível bioassinatura. Isso ainda não prova que existiu vida."],
    curiosidades: ["Levou o helicóptero Ingenuity preso embaixo do corpo.", "Em 11/10/2026 superou o recorde de distância do Opportunity."],
    relacoes: ["ingenuity", "curiosity", "opportunity"],
    img: { arq: "perseverance.jpg", nasaId: "PIA25681", credito: "NASA/JPL-Caltech/MSSS", alt: "Autorretrato do rover Perseverance no depósito de amostras Three Forks, em Marte." },
    fontes: [{ t: "NASA Science — Perseverance", u: "https://science.nasa.gov/mission/mars-2020-perseverance/" }]
  },
  {
    id: "ingenuity", nome: "Ingenuity", tipo: "Helicóptero",
    destino: "marte", agencia: "NASA", missao: "Mars 2020",
    lancamento: "30/07/2020 (com o Perseverance)", pouso: "18/02/2021", duracao: "Quase 3 anos (planejado: até 5 voos em 30 dias)",
    status: "encerrada",
    local: { nome: "Cratera Jezero", lat: 18.9, lon: 77.0, precisao: "aproximada",
      nota: "Posição ilustrativa dentro da cratera Jezero, deslocada no mapa para não cobrir o Perseverance." },
    objetivo: "Testar se é possível voar com motor e controle no ar muito fino de Marte.",
    instrumentos: ["Câmera de navegação", "Câmera colorida", "Hélices duplas"],
    descobertas: ["Em 19/04/2021 fez o primeiro voo motorizado e controlado em outro planeta: 39,1 segundos, a 3 m de altura.", "Fez 72 voos e somou mais de 2 horas no ar."],
    curiosidades: ["No voo de 18/01/2024 as hélices foram danificadas. A missão terminou em 25/01/2024."],
    relacoes: ["perseverance"],
    img: { arq: "ingenuity.jpg", nasaId: "PIA24542", credito: "NASA/JPL-Caltech/MSSS", alt: "Autorretrato do Perseverance com o pequeno helicóptero Ingenuity no solo, à frente." },
    fontes: [{ t: "NASA Science — Ingenuity", u: "https://science.nasa.gov/mission/mars-2020-perseverance/ingenuity-mars-helicopter/" }]
  },

  // ---------------- ESPAÇO PROFUNDO ----------------
  {
    id: "pioneer10", nome: "Pioneer 10", tipo: "Sonda espacial",
    destino: "espaco", agencia: "NASA", missao: "Pioneer",
    lancamento: "03/03/1972 (horário universal)", pouso: null, duracao: "Sinais até 2003",
    status: "transito_inativo",
    local: { nome: "Indo em direção à estrela Aldebaran", precisao: "trajetoria" },
    objetivo: "Atravessar o cinturão de asteroides e fazer a primeira visita a Júpiter.",
    instrumentos: ["Fotopolarímetro (imagens)", "Magnetômetro", "Detectores de partículas e de poeira"],
    descobertas: ["Primeira sonda a cruzar o cinturão de asteroides e a passar por Júpiter (1973)."],
    curiosidades: ["O último sinal chegou em 23/01/2003.", "Leva uma placa com desenhos que mostram de onde veio. Deve passar perto de Aldebaran em cerca de 2 milhões de anos."],
    relacoes: ["pioneer11", "voyager1"],
    img: { arq: "pioneer10.jpg", nasaId: "ARC-1972-AC72-2135", credito: "NASA Ames", alt: "Sonda Pioneer 10, com sua grande antena em forma de prato, sendo preparada em laboratório." },
    fontes: [{ t: "NASA NSSDCA — Pioneer 10", u: NSSDCA("1972-012A") }, { t: "NASA Science — Pioneer 10", u: "https://science.nasa.gov/mission/pioneer-10/" }]
  },
  {
    id: "pioneer11", nome: "Pioneer 11", tipo: "Sonda espacial",
    destino: "espaco", agencia: "NASA", missao: "Pioneer",
    lancamento: "06/04/1973 (horário universal)", pouso: null, duracao: "Operou até 1995",
    status: "transito_inativo",
    local: { nome: "Saindo do Sistema Solar", precisao: "trajetoria" },
    objetivo: "Visitar Júpiter e fazer a primeira passagem por Saturno.",
    instrumentos: ["Fotopolarímetro (imagens)", "Magnetômetro", "Detectores de partículas"],
    descobertas: ["Primeira sonda a passar por Saturno (1979), atravessando a região de seus anéis externos."],
    curiosidades: ["As operações pararam em 30/09/1995, quando a energia não era mais suficiente para os instrumentos."],
    relacoes: ["pioneer10", "voyager2"],
    img: { arq: "pioneer11.jpg", nasaId: "ARC-2000-80-HC-251", credito: "NASA Ames", alt: "Ilustração da sonda Pioneer 11 passando por Saturno e seus anéis." },
    fontes: [{ t: "NASA NSSDCA — Pioneer 11", u: NSSDCA("1973-019A") }, { t: "NASA Science — Pioneer 11", u: "https://science.nasa.gov/mission/pioneer-11/" }]
  },
  {
    id: "voyager1", nome: "Voyager 1", tipo: "Sonda espacial",
    destino: "espaco", agencia: "NASA", missao: "Voyager",
    lancamento: "05/09/1977", pouso: null, duracao: "Desde 1977, em andamento (missão estendida)",
    status: "transito_ativo",
    local: { nome: "Espaço interestelar", precisao: "trajetoria" },
    objetivo: "Visitar Júpiter e Saturno e depois estudar o limite da bolha do Sol (a heliosfera).",
    instrumentos: ["Magnetômetro (ligado)", "Instrumento de ondas de plasma (ligado)", "Câmeras (desligadas em 1990 para poupar energia)"],
    descobertas: ["Mostrou vulcões ativos em Io, lua de Júpiter.", "Em 2012 foi o primeiro objeto feito por humanos a chegar ao espaço interestelar."],
    curiosidades: ["Em 18/11/2026 se tornou o primeiro objeto humano a ficar a um dia-luz da Terra: a luz leva um dia para ir de lá até aqui.", "Leva o Disco de Ouro, com sons e imagens da Terra."],
    relacoes: ["voyager2", "pioneer10", "newhorizons"],
    img: { arq: "voyager1.jpg", nasaId: "PIA04927", credito: "NASA/JPL-Caltech", alt: "Ilustração da Voyager 1 se aproximando do limite da heliosfera, a bolha criada pelo Sol." },
    fontes: [{ t: "NASA Science — Voyager", u: "https://science.nasa.gov/mission/voyager/" }, { t: "NASA — Onde estão as Voyager agora", u: "https://science.nasa.gov/mission/voyager/where-are-voyager-1-and-voyager-2-now/" }, { t: "NASA NSSDCA — Voyager 1", u: NSSDCA("1977-084A") }]
  },
  {
    id: "voyager2", nome: "Voyager 2", tipo: "Sonda espacial",
    destino: "espaco", agencia: "NASA", missao: "Voyager",
    lancamento: "20/08/1977", pouso: null, duracao: "Desde 1977, em andamento (missão estendida)",
    status: "transito_ativo",
    local: { nome: "Espaço interestelar", precisao: "trajetoria" },
    objetivo: "Fazer o “Grande Passeio”: visitar Júpiter, Saturno, Urano e Netuno.",
    instrumentos: ["Detector de raios cósmicos (ligado)", "Magnetômetro (ligado)", "Instrumento de ondas de plasma (ligado)"],
    descobertas: ["Única sonda que visitou Urano (1986) e Netuno (1989).", "Chegou ao espaço interestelar em 2018."],
    curiosidades: ["Foi lançada antes da Voyager 1, 16 dias mais cedo.", "Também leva um Disco de Ouro."],
    relacoes: ["voyager1", "pioneer11"],
    img: { arq: "voyager2.jpg", nasaId: "PIA14113", credito: "NASA/JPL-Caltech", alt: "Ilustração do Disco de Ouro ao lado da sonda Voyager." },
    fontes: [{ t: "NASA Science — Voyager", u: "https://science.nasa.gov/mission/voyager/" }, { t: "NASA — Onde estão as Voyager agora", u: "https://science.nasa.gov/mission/voyager/where-are-voyager-1-and-voyager-2-now/" }, { t: "NASA NSSDCA — Voyager 2", u: NSSDCA("1977-076A") }]
  },
  {
    id: "newhorizons", nome: "New Horizons", tipo: "Sonda espacial",
    destino: "espaco", agencia: "NASA", missao: "New Horizons",
    lancamento: "19/01/2006", pouso: null, duracao: "Desde 2006, em andamento (missão estendida)",
    status: "transito_ativo",
    local: { nome: "Cinturão de Kuiper", precisao: "trajetoria" },
    objetivo: "Fazer a primeira visita de perto a Plutão e a objetos do Cinturão de Kuiper.",
    instrumentos: ["Câmera de longo alcance (LORRI)", "Espectrômetro ultravioleta (Alice)", "Detectores de partículas (SWAP e PEPSSI)"],
    descobertas: ["Em 14/07/2015 mostrou Plutão de perto, com montanhas de gelo e uma grande planície em forma de coração.", "Em 01/01/2019 passou por Arrokoth, o objeto mais distante já visitado de perto."],
    curiosidades: ["Durante a viagem, passou longos períodos “hibernando” para economizar energia e desgaste."],
    relacoes: ["voyager1", "pioneer10"],
    img: { arq: "newhorizons.jpg", nasaId: "PIA19708", credito: "NASA/JHUAPL/SwRI", alt: "Plutão fotografado pela New Horizons, com uma grande região clara em forma de coração." },
    fontes: [{ t: "NASA Science — New Horizons", u: "https://science.nasa.gov/mission/new-horizons/" }, { t: "NASA NSSDCA — New Horizons", u: NSSDCA("2006-001A") }]
  }
];

SL.porId = (id) => SL.EQUIPAMENTOS.find((e) => e.id === id);
