/* Desafios educativos: quiz, linha do tempo e associação instrumento → descoberta. */
window.SL = window.SL || {};

SL.QUIZ = [
  { p: "Qual foi o primeiro módulo a levar humanos à superfície da Lua?", o: ["Intrepid (Apollo 12)", "Eagle (Apollo 11)", "Surveyor 3"], c: 1, e: "O Eagle pousou em 20/07/1969 no Mar da Tranquilidade.", eq: "apollo11", nivel: 1 },
  { p: "Qual sonda robótica foi visitada por astronautas na Lua?", o: ["Surveyor 3", "Viking 1", "Pioneer 10"], c: 0, e: "Os astronautas da Apollo 12 caminharam até a Surveyor 3 e trouxeram peças dela para a Terra.", eq: "surveyor3", nivel: 1 },
  { p: "Qual destes equipamentos ainda está operacional em Marte?", o: ["Spirit", "Opportunity", "Curiosity"], c: 2, e: "O Curiosity continua trabalhando na cratera Gale. Spirit e Opportunity tiveram as missões encerradas.", eq: "curiosity", nivel: 1 },
  { p: "O que o Phoenix confirmou perto do polo norte de Marte?", o: ["Gelo de água no subsolo", "Um vulcão ativo", "Plantas"], c: 0, e: "Pedaços brilhantes numa vala desapareceram em quatro dias: era gelo de água virando vapor.", eq: "phoenix", nivel: 2 },
  { p: "Qual foi o primeiro aparelho a fazer um voo motorizado e controlado em outro planeta?", o: ["Ingenuity", "Sojourner", "New Horizons"], c: 0, e: "O helicóptero Ingenuity voou em 19/04/2021, em Marte.", eq: "ingenuity", nivel: 1 },
  { p: "O que o InSight media com seu sismômetro?", o: ["Ventos", "Tremores em Marte", "A cor do céu"], c: 1, e: "O sismômetro SEIS registrou tremores que ajudaram a estudar o interior de Marte.", eq: "insight", nivel: 2 },
  { p: "Qual é a única sonda que visitou Urano e Netuno?", o: ["Voyager 1", "Voyager 2", "Pioneer 11"], c: 1, e: "A Voyager 2 passou por Urano em 1986 e por Netuno em 1989.", eq: "voyager2", nivel: 2 },
  { p: "Qual é a situação da Pioneer 10 hoje?", o: ["Ainda envia dados", "Viaja pelo espaço, mas sem contato desde 2003", "Pousou em Júpiter"], c: 1, e: "O último sinal chegou em 23/01/2003. A sonda continua viajando.", eq: "pioneer10", nivel: 2 },
  { p: "O que a New Horizons mostrou em Plutão?", o: ["Uma grande região clara em forma de coração", "Oceanos líquidos na superfície", "Anéis como os de Saturno"], c: 0, e: "Em 2015 a sonda mostrou planícies e montanhas de gelo, incluindo a região em forma de coração.", eq: "newhorizons", nivel: 1 },
  { p: "Por que Viking 1 e Viking 2 não deram uma resposta definitiva sobre vida em Marte?", o: ["Porque os resultados dos testes de biologia não foram conclusivos", "Porque não tinham câmeras", "Porque nunca pousaram"], c: 0, e: "Os experimentos de biologia tiveram resultados que não permitiram concluir se havia vida.", eq: "viking1", nivel: 3 },
  { p: "Qual é a diferença entre o jipe lunar e os rovers de Marte?", o: ["O jipe era dirigido por astronautas; os rovers de Marte são robôs", "Os dois eram dirigidos por astronautas", "O jipe lunar era um robô"], c: 0, e: "Ninguém foi a Marte ainda: os rovers são controlados da Terra e dirigem sozinhos boa parte do caminho.", eq: "apollo15", nivel: 2 },
  { p: "O que a Sojourner teve de especial?", o: ["Foi o primeiro rover com rodas em outro planeta", "Foi o maior rover já enviado", "Voou em Marte"], c: 0, e: "A Sojourner chegou a Marte em 1997 com a missão Mars Pathfinder.", eq: "sojourner", nivel: 1 }
];

SL.LINHA_TEMPO = [
  { id: "apollo11", rotulo: "Apollo 11 pousa na Lua", ano: 1969 },
  { id: "viking1", rotulo: "Viking 1 pousa em Marte", ano: 1976 },
  { id: "voyager2", rotulo: "Voyager 2 passa por Netuno", ano: 1989 },
  { id: "sojourner", rotulo: "Sojourner chega a Marte", ano: 1997 },
  { id: "opportunity", rotulo: "Opportunity pousa em Marte", ano: 2004 },
  { id: "newhorizons", rotulo: "New Horizons passa por Plutão", ano: 2015 },
  { id: "ingenuity", rotulo: "Ingenuity faz o primeiro voo em Marte", ano: 2021 }
];

SL.ASSOCIACAO = [
  { instrumento: "Sismômetro do InSight", descoberta: "Tremores no interior de Marte", eq: "insight" },
  { instrumento: "Pá do Phoenix", descoberta: "Gelo de água logo abaixo do solo", eq: "phoenix" },
  { instrumento: "Câmeras da Voyager 1", descoberta: "Vulcões ativos em Io", eq: "voyager1" },
  { instrumento: "Espectrômetros do Opportunity", descoberta: "Hematita formada com a ajuda de água", eq: "opportunity" },
  { instrumento: "Câmera LORRI da New Horizons", descoberta: "Montanhas de gelo em Plutão", eq: "newhorizons" }
];
