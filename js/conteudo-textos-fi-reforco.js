// Biblioteca — reforço Fundamental I nas matérias sem texto FI
// (Física, História da Arte, Sociologia e Projeto de Vida), 2026-12-23.
// Mesmo schema de js/conteudo-textos-leva-2026-12-22.js: push em
// window.PACK_PARQUE.textos. Linguagem de alfabetização: frases curtas,
// uma ideia por frase. Como etapas é só ["fi"], a folha abre e imprime
// em CAIXA ALTA sozinha (regra em js/parque.js, viewTexto).
// Folha impressa neutra: autor "Professor Cansado" não sai na folha
// (autorFolha) e a fonte não carrega marca do app. Referências reais
// de conferência ficam em fonteConferencia/contexto, só no painel do
// professor.
window.PACK_PARQUE = window.PACK_PARQUE || {};
(window.PACK_PARQUE.textos = window.PACK_PARQUE.textos || []).push(
{
id:"o-ima-que-puxa-sem-encostar",titulo:"O ímã que puxa sem encostar",autor:"Professor Cansado",
fonte:"Texto de divulgação científica",
fonteConferencia:"https://acervocmsp.educacao.sp.gov.br/148116/1648150.pdf",
materia:"Física",etapas:["fi"],tipo:"divulgacao",cor:"#1649C8",
chamada:"O clipe pula para o ímã sem ninguém empurrar. É uma força que age de longe.",
corpo:`Pegue um ímã de geladeira.
Aproxime o ímã de um clipe de papel.
O clipe pula e gruda no ímã.
Ninguém empurrou o clipe.
O ímã puxou o clipe de longe.

Mas o ímã não puxa tudo.
Ele não puxa papel.
Ele não puxa madeira.
Ele não puxa borracha.
Ele puxa ferro e alguns metais com ferro.
O clipe gruda porque tem ferro.

Todo ímã tem dois lados.
Um lado se chama polo norte.
O outro lado se chama polo sul.
Dois ímãs podem grudar um no outro.
Eles grudam quando os polos são diferentes.
Eles se empurram quando os polos são iguais.
Parece brincadeira, mas é física.

A Terra também age como um ímã gigante.
É por isso que a agulha da bússola aponta para o norte.
O ímã da geladeira e o planeta Terra usam a mesma força.`,
atividade:["Teste com a turma: o ímã puxa a moeda, a chave, a colher e o lápis? Anote o que grudou e o que não grudou.","Desenhe dois ímãs grudando e dois ímãs se empurrando. Escreva N e S nos polos.","Por que o clipe gruda no ímã, mas o papel não gruda?"],
pergunta:"O ímã puxa o clipe sem encostar nele. Que outras forças puxam ou empurram as coisas sem a gente ver?",
agora:"No verso da folha, desenhe um ímã puxando três objetos que grudam e três que não grudam.",
busca:"ímã magnetismo polos ferro bússola força",diario:"Leitura de divulgação científica: ímãs, polos norte e sul e a força que age de longe.",
anos:["2º ano","3º ano","4º ano","5º ano"],tema:"Magnetismo",
contexto:"Texto original de divulgação. Base: material de Física da Secretaria da Educação do Estado de São Paulo (SEDUC-SP) sobre magnetismo — magnetita como ímã natural que atrai ferro, polos norte e sul, polos opostos se atraem e polos iguais se repelem. Segurança: usar ímã de geladeira ou ímã escolar grande, com o professor; ímã pequeno e forte não vai à boca. BNCC (sem código): Ciências, anos iniciais — materiais, forças e interações; ponte para a Física dos anos finais (magnetismo)."
},
{
id:"a-pedra-que-virou-profeta",titulo:"A pedra que virou profeta",autor:"Professor Cansado",
fonte:"Texto de divulgação sobre patrimônio brasileiro",
fonteConferencia:"https://brasil.un.org/pt-br/58320-profetas-de-aleijadinho-s%C3%A3o-digitalizados-em-congonhas-mg",
materia:"História da Arte",etapas:["fi"],tipo:"divulgacao",cor:"#B7791F",
chamada:"Doze estátuas de pedra guardam a escadaria de uma igreja em Minas Gerais há mais de duzentos anos.",
corpo:`Em Congonhas, em Minas Gerais, tem uma igreja no alto de uma escadaria.
Na escadaria, ficam doze estátuas de pedra.
Cada estátua é um profeta, um homem das histórias antigas da Bíblia.
Cada profeta segura um rolo de papel, chamado pergaminho.

Quem fez as estátuas foi Antônio Francisco Lisboa.
Ele ficou conhecido pelo apelido de Aleijadinho.
Ele era escultor e arquiteto.
Ele trabalhava com ajudantes, na sua oficina.

A pedra das estátuas se chama pedra-sabão.
Ela é macia e fácil de cortar.
Mesmo assim, fazer uma estátua leva muito tempo.
As doze estátuas ficaram prontas entre 1800 e 1805.
Isso faz mais de duzentos anos.

Hoje, gente do Brasil inteiro visita Congonhas.
As estátuas são protegidas como patrimônio.
Patrimônio é um tesouro de todo mundo.
A pedra virou arte, e a arte conta a nossa história.`,
atividade:["Quantas estátuas de profetas ficam na escadaria de Congonhas? De que pedra elas são feitas?","O que cada profeta segura nas mãos? Para que serve esse objeto na estátua?","Desenhe uma estátua para guardar a porta da sua escola. Quem seria ela?"],
pergunta:"As estátuas de pedra contam uma história de mais de duzentos anos. O que uma obra de arte da sua cidade conta sobre as pessoas que moram nela?",
agora:"No verso da folha, desenhe a escadaria de Congonhas com os profetas de pedra dos dois lados.",
busca:"aleijadinho profetas congonhas pedra-sabão patrimônio barroco",diario:"Leitura sobre os Doze Profetas de Aleijadinho, em Congonhas: escultura em pedra-sabão e patrimônio.",
anos:["3º ano","4º ano","5º ano"],tema:"Escultura e patrimônio",
contexto:"Texto original de divulgação. Base: Nações Unidas no Brasil (UNESCO/IPHAN) — os Doze Profetas em pedra-sabão, de Antônio Francisco Lisboa, o Aleijadinho, no Santuário do Bom Jesus de Matosinhos, em Congonhas (MG), tombado pelo Iphan em 1939 e reconhecido como Patrimônio Mundial pela UNESCO em 1985; execução entre 1800 e 1805, com a oficina do artista. BNCC (sem código): Arte e História, anos iniciais — patrimônio cultural, arte brasileira e leitura de obra."
},
{
id:"a-vez-de-cada-um",titulo:"A vez de cada um",autor:"Professor Cansado",
fonte:"Texto sobre convivência e vida em sociedade",
fonteConferencia:"https://avamec.mec.gov.br/ava-mec-ws/instituicao/peninsula/conteudo/modulo/1401/page11.html",
materia:"Sociologia",etapas:["fi"],tipo:"texto",cor:"#6A1B9A",
chamada:"Fila, recreio e vez de falar: a turma funciona com regras que todo mundo aprende junto.",
corpo:`Na hora da merenda, a turma faz fila.
Quem chegou primeiro pega a comida primeiro.
Ninguém empurra ninguém.
Essa é uma regra da escola.

Na sala, uma criança fala de cada vez.
As outras escutam.
Depois, outra criança pode falar.
Assim, todo mundo é ouvido.

No jogo, cada um tem uma função.
Um chuta, outro defende, outro apita.
Se todo mundo fizer a mesma coisa, o jogo não anda.

Em casa também é assim.
Alguém cozinha, alguém arruma, alguém cuida.
Cada pessoa tem um papel.
Papel é a parte que cada um faz no grupo.

As regras boas protegem todo mundo.
Elas ajudam o grupo a viver junto.
E quando uma regra não é justa?
A turma pode conversar e mudar a regra.
Viver junto também se aprende.`,
atividade:["Cite três regras da sua turma que ajudam todo mundo.","Qual é o seu papel em casa? E o papel de outra pessoa da sua família?","Desenhe a fila da merenda do jeito certo, sem empurrão."],
pergunta:"Por que esperar a vez deixa a turma mais justa? O que acontece quando uma pessoa só quer passar na frente de todo mundo?",
agora:"No verso da folha, desenhe a sua turma brincando junta, com cada criança fazendo uma parte do jogo.",
busca:"regras convivência fila vez de falar papéis sociais turma",diario:"Leitura sobre regras de convivência, papéis no grupo e justiça na turma.",
anos:["1º ano","2º ano","3º ano","4º ano","5º ano"],tema:"Convivência e regras",
contexto:"Texto original. Sociologia não é componente próprio nos anos iniciais da BNCC; o texto trabalha, em linguagem de alfabetização, noções que a Sociologia estuda nos anos finais e no Ensino Médio (normas sociais e papéis sociais), ligadas às competências gerais 9 (empatia, diálogo, resolução de conflitos e cooperação) e 10 (responsabilidade e cidadania) da BNCC — conferidas no AVAMEC/MEC. BNCC (sem código): competências gerais 9 e 10; História e Geografia, anos iniciais — grupos de convívio e regras."
},
{
id:"o-que-eu-ja-aprendi-a-fazer",titulo:"O que eu já aprendi a fazer",autor:"Professor Cansado",
fonte:"Texto sobre autoconhecimento e projeto de vida",
fonteConferencia:"https://avamec.mec.gov.br/ava-mec-ws/instituicao/peninsula/conteudo/modulo/1401/page11.html",
materia:"Projeto de Vida",etapas:["fi"],tipo:"texto",cor:"#159A6C",
chamada:"Amarrar o tênis, ler uma palavra, andar de bicicleta: crescer é juntar coisas novas que a gente já sabe fazer.",
corpo:`Quando você era bem pequeno, não sabia andar.
Você caiu, levantou e tentou de novo.
Um dia, você andou sozinho.
Hoje, andar é fácil para você.

Foi assim com muitas coisas.
Você aprendeu a falar.
Você aprendeu a desenhar.
Você está aprendendo a ler e a escrever.
Cada coisa nova leva um tempo.

Tem coisa que você já faz muito bem.
Tem coisa que ainda é difícil.
Isso é normal para todo mundo.
Ninguém sabe fazer tudo.

Sonho é uma coisa que você quer muito.
Para chegar ao sonho, a gente dá passos pequenos.
Um passo de cada vez.
E pedir ajuda também é um passo.

Pense no que você já aprendeu.
Você já andou um caminho grande.
E o caminho continua, um dia de cada vez.`,
atividade:["Escreva ou desenhe três coisas que você já aprendeu a fazer.","Qual é uma coisa que você ainda quer aprender? Qual é o primeiro passo pequeno?","Quem pode ajudar você nesse passo? Escreva o nome dessa pessoa."],
pergunta:"Qual foi a coisa mais difícil que você já aprendeu? Como você conseguiu, passo a passo?",
agora:"No verso da folha, desenhe você fazendo a coisa que você mais gosta de fazer bem.",
busca:"projeto de vida sonho autoconhecimento passo pequeno crescer",diario:"Leitura sobre autoconhecimento: o que já aprendi, o que quero aprender e o passo pequeno.",
anos:["1º ano","2º ano","3º ano","4º ano","5º ano"],tema:"Autoconhecimento e sonhos",
contexto:"Texto original. Projeto de Vida é componente do Ensino Médio, mas a BNCC já pede, desde os anos iniciais, as competências gerais 6 (trabalho e projeto de vida: escolhas alinhadas ao projeto de vida, com autonomia e responsabilidade) e 8 (autoconhecimento e autocuidado) — conferidas no AVAMEC/MEC. O texto traduz essas competências para a linguagem da alfabetização, sem promessa de futuro distante: olhar o que já aprendeu e escolher um passo pequeno. BNCC (sem código): competências gerais 6 e 8."
}
);
