import{$n as e,C as a,F as l,Hn as d,M as i,Qn as t,R as o,Wn as s,Yn as c,Zn as n,_ as u,cr as r,dr as f,mr as p,pr as m,qn as h,rr as g,sr,v as te}from"./index-B1vn1OWq.js";import{o as ne,t as re}from"./form-DljQ0BOc.js";import{g as ie,v,y}from"./schema-BsykeDyL.js";import{c as _,i as b,n as ae,s as x,t as oe}from"./service-CI2r3U8H.js";import{c as S,n as se,s as ce}from"./schema-De-mTGf0.js";import{a as C}from"./service-BXy4qJ10.js";import{r as w}from"./markdown-VPxHRUIX.js";import{f as le,l as ue,m as de,p as et,t as tt,u as T}from"./clients-C2UCTJAw.js";import{r as nt}from"./prompts-BIZBp1HK.js";import{o as rt,r as E,t as it}from"./service-DGMxcGZu.js";var D=p(),O=m();function k({text:e,children:t,className:n=`button-primary`}){let[r,i]=D.useState(),[a,o]=D.useState(!1);return O.jsxs(`div`,{className:`grid min-w-0 gap-2`,children:[O.jsxs(`div`,{className:`flex flex-wrap items-center gap-3`,children:[O.jsx(`button`,{type:`button`,className:`button ${n}`,onClick:async()=>{try{await navigator.clipboard.writeText(e),i(e),o(!1)}catch{o(!0)}},children:t}),O.jsx(`span`,{role:`status`,className:`text-muted`,children:r===e&&!a&&`Copiado.`})]}),a&&O.jsxs(`label`,{className:`grid gap-1.5 font-semibold`,children:[`Copie este texto`,O.jsx(`textarea`,{readOnly:!0,rows:6,className:`control font-normal`,value:e,onFocus:e=>e.target.select()})]})]})}f([k]);var at=[`summarize`,`plan`,`exercises`,`grade`,`lesson`];function ot(e={}){return Object.fromEntries(at.map(t=>[t,(e[`AI_MODEL_${t.toUpperCase()}`]??``).trim()]))}var st=[[`fotossintese`,`Fotossíntese e respiração celular`,`# Objetivo
Explicar o que entra e o que sai na fotossíntese e na respiração, e como uma depende da outra.

# Explicação
**Fotossíntese** é o processo em que plantas, algas e algumas bactérias usam a energia da luz para produzir glicose, um açúcar. Entram gás carbônico e água; saem glicose e gás oxigênio.

Nas plantas, ela acontece nos cloroplastos, onde fica a clorofila, o pigmento verde que absorve a luz.

São duas etapas. Na fase clara, que depende da luz, a água é quebrada, o oxigênio é liberado e a energia fica guardada em ATP e NADPH. No ciclo de Calvin, essa energia é usada para montar açúcar com o gás carbônico.

**Respiração celular** é o processo em que a célula quebra a glicose, com oxigênio, para obter energia na forma de ATP. Saem gás carbônico e água. Nas células com núcleo, a maior parte dela acontece nas mitocôndrias.

O resumo químico da fotossíntese é 6 CO2 + 6 H2O + luz -> C6H12O6 + 6 O2. O da respiração vai no sentido contrário e libera energia.

A planta faz as duas coisas: fotossíntese quando há luz, e respiração o tempo todo.

# Exemplo resolvido
Uma planta em um pote de vidro fechado fica no escuro por um dia. O que acontece com o gás carbônico dentro do pote?

1º passo: sem luz, a fotossíntese para. A planta deixa de consumir gás carbônico.

2º passo: a respiração continua, porque as células precisam de energia, e ela libera gás carbônico.

Resposta: a quantidade de gás carbônico aumenta, e a de oxigênio diminui.

# Erros comuns
Dizer que a planta só respira à noite. Ela respira sempre; de dia, a fotossíntese costuma esconder isso, porque produz mais oxigênio do que a planta gasta.

Dizer que o oxigênio liberado vem do gás carbônico. Ele vem da água.

# Resumo
A fotossíntese guarda a energia da luz em açúcar e libera oxigênio. A respiração usa o açúcar e o oxigênio para obter energia. O que sai de uma entra na outra.

# Exercícios
1. O que a planta consome na fotossíntese?
a) Oxigênio e glicose
b) Gás carbônico e água
c) Oxigênio e água
d) Glicose e gás carbônico

2. Em qual parte da célula vegetal acontece a fotossíntese?
a) Cloroplasto
b) Mitocôndria
c) Núcleo
d) Ribossomo

3. O oxigênio liberado na fotossíntese vem:
a) Do gás carbônico
b) Da glicose
c) Da clorofila
d) Da água

4. Quando a planta faz respiração celular?
a) Só de noite
b) Só de dia
c) O tempo todo
d) Só quando falta água

5. Qual é a principal função da respiração celular?
a) Produzir glicose
b) Obter energia na forma de ATP
c) Absorver luz
d) Liberar oxigênio

# Gabarito
1-b
2-a
3-d
4-c
5-b`],[`mendel`,`Leis de Mendel`,`# Objetivo
Prever a chance de uma característica aparecer nos filhos, usando a primeira e a segunda lei de Mendel.

# Explicação
**Gene** é um trecho de DNA que participa de uma característica. **Alelos** são versões do mesmo gene. Cada pessoa ou planta recebe um alelo do pai e um da mãe.

**Alelo dominante** é o que aparece mesmo com uma cópia só; é escrito com letra maiúscula (A). **Alelo recessivo** é o que só aparece com duas cópias; é escrito com letra minúscula (a).

**Genótipo** é o par de alelos: AA, Aa ou aa. **Fenótipo** é a característica que se observa. AA e Aa têm o mesmo fenótipo dominante. Quem tem dois alelos iguais é homozigoto; quem tem dois diferentes é heterozigoto.

**Primeira lei:** os dois alelos se separam na formação dos gametas. Cada gameta leva só um.

**Segunda lei:** genes que ficam em cromossomos diferentes se separam de forma independente. Por isso, dá para calcular cada característica sozinha e multiplicar as chances.

# Exemplo resolvido
Em ervilhas, a semente amarela (A) domina a verde (a). Cruzando Aa com Aa, qual é a chance de semente verde?

1º passo: cada planta forma metade de gametas A e metade a.

2º passo: combine: AA, Aa, aA e aa. São quatro resultados com a mesma chance.

3º passo: só aa é verde. A chance é 1/4, ou 25%.

As outras três são amarelas. Daí vem a proporção de 3 para 1.

# Erros comuns
Achar que dominante é o mais comum ou o melhor. Dominante só quer dizer que aparece com uma cópia.

Achar que, em quatro filhos, um será recessivo com certeza. 25% é a chance de cada filho, e não uma garantia.

# Resumo
Cada gameta leva um alelo de cada par. O recessivo só aparece em dose dupla. Para duas características independentes, multiplique as chances.

# Exercícios
1. Qual genótipo mostra a característica recessiva?
a) AA
b) Aa
c) aa
d) AA e Aa

2. Cruzando Aa com aa, qual é a chance de um filho aa?
a) 0%
b) 25%
c) 75%
d) 50%

3. Cruzando AA com aa, como serão os filhos?
a) Todos Aa
b) Metade AA e metade aa
c) Todos aa
d) Um quarto de cada tipo

4. Pais com a característica dominante têm um filho com a recessiva. Os pais são:
a) AA e AA
b) AA e Aa
c) Aa e Aa
d) aa e aa

5. Cruzando AaBb com AaBb, com genes independentes, qual é a chance de um filho aabb?
a) 1/4
b) 1/16
c) 1/8
d) 1/2

# Gabarito
1-c
2-d
3-a
4-c
5-b`]],ct=[[`velocidade`,`Velocidade média e movimento uniforme`,`# Objetivo
Calcular velocidade média e prever posições em um movimento uniforme.

# Explicação
**Velocidade média** é a distância percorrida dividida pelo tempo total gasto. Em fórmula: v = d / t.

O tempo total inclui as paradas. Uma viagem de 180 km em 3 horas, com meia hora de lanche dentro dessas 3 horas, tem velocidade média de 60 km/h.

As unidades precisam combinar. Para passar de km/h para m/s, divida por 3,6. Para passar de m/s para km/h, multiplique por 3,6. Assim, 72 km/h são 20 m/s.

**Movimento uniforme** é aquele em que a velocidade não muda. A cada segundo, o objeto anda sempre a mesma distância.

Nele, a posição é dada por s = s0 + v x t, em que s0 é a posição inicial. Se um carro sai do km 10 a 80 km/h, depois de 2 horas está em 10 + 80 x 2 = km 170.

# Exemplo resolvido
Um trem de 200 m de comprimento, a 72 km/h, atravessa uma ponte de 300 m. Quanto tempo leva?

1º passo: iguale as unidades: 72 / 3,6 = 20 m/s.

2º passo: para sair por completo da ponte, o trem anda a ponte mais o próprio comprimento: 300 + 200 = 500 m.

3º passo: t = d / v = 500 / 20 = 25 segundos.

# Erros comuns
Fazer a média das velocidades. Quem vai a 60 km/h e volta pelo mesmo caminho a 40 km/h não tem média de 50, e sim de 48 km/h, porque passa mais tempo na velocidade menor.

Misturar km com segundos ou metros com horas. Converta antes de calcular.

# Resumo
Velocidade média é distância total dividida pelo tempo total, com as paradas. Divida por 3,6 para ir de km/h a m/s. No movimento uniforme, s = s0 + v x t.

# Exercícios
1. Uma pessoa anda 6 km em 1h30. Qual é a velocidade média?
a) 3 km/h
b) 4 km/h
c) 6 km/h
d) 9 km/h

2. Quanto é 90 km/h em m/s?
a) 9
b) 15
c) 25
d) 324

3. Um ciclista sai do km 5 a 20 km/h, sempre no mesmo sentido. Onde está depois de 3 horas?
a) km 65
b) km 60
c) km 55
d) km 35

4. Um carro faz 100 km em 1 hora, para por 1 hora e faz mais 100 km em 2 horas. Qual é a velocidade média da viagem?
a) 100 km/h
b) 75 km/h
c) 66,7 km/h
d) 50 km/h

5. Um trem de 100 m, a 10 m/s, atravessa um túnel de 400 m. Quanto tempo leva para sair por completo?
a) 10 s
b) 30 s
c) 40 s
d) 50 s

# Gabarito
1-b
2-c
3-a
4-d
5-d`],[`newton`,`Leis de Newton`,`# Objetivo
Explicar as três leis de Newton e usar F = m x a em problemas simples.

# Explicação
**Força** é uma ação capaz de mudar o movimento de um corpo ou de deformá-lo. Sua unidade é o newton (N). **Força resultante** é a soma de todas as forças que agem no corpo, levando em conta o sentido.

**Primeira lei, ou inércia:** se a força resultante é zero, o corpo parado continua parado, e o corpo em movimento segue em linha reta com a mesma velocidade.

**Segunda lei:** a força resultante é a massa vezes a aceleração, F = m x a. Com a mesma força, quanto maior a massa, menor a aceleração.

**Terceira lei, ou ação e reação:** se um corpo empurra outro, recebe de volta uma força de mesmo tamanho e sentido oposto. As duas agem em corpos diferentes.

**Peso** é a força com que a Terra atrai um corpo: P = m x g, com g perto de 10 m/s². Massa é medida em quilogramas e não muda de lugar para lugar; peso é medido em newtons e depende de g.

# Exemplo resolvido
Uma caixa de 20 kg é empurrada com 100 N. O atrito com o chão é de 40 N, no sentido contrário. Qual é a aceleração?

1º passo: força resultante: 100 - 40 = 60 N.

2º passo: use F = m x a: 60 = 20 x a.

3º passo: a = 60 / 20 = 3 m/s².

# Erros comuns
Achar que todo movimento precisa de força. Para manter a velocidade constante, a força resultante é zero. A força serve para mudar a velocidade.

Achar que ação e reação se anulam. Elas agem em corpos diferentes; por isso não se cancelam.

# Resumo
Sem força resultante, a velocidade não muda. Com ela, F = m x a. Toda força tem um par igual e oposto, em outro corpo.

# Exercícios
1. Um corpo de 5 kg tem aceleração de 4 m/s². Qual é a força resultante?
a) 1,25 N
b) 9 N
c) 20 N
d) 45 N

2. Um carro anda em linha reta com velocidade constante. A força resultante sobre ele é:
a) Zero
b) Igual ao peso
c) Para a frente
d) Para trás

3. Com g = 10 m/s², qual é o peso de uma pessoa de 60 kg?
a) 6 N
b) 60 N
c) 70 N
d) 600 N

4. Você empurra uma parede com 50 N. A parede:
a) Não faz força, porque está parada
b) Empurra você com 50 N
c) Empurra você com menos de 50 N
d) Só faz força se quebrar

5. Uma caixa de 10 kg é puxada com 80 N, e o atrito é de 30 N. Qual é a aceleração?
a) 3 m/s²
b) 5 m/s²
c) 8 m/s²
d) 11 m/s²

# Gabarito
1-c
2-a
3-d
4-b
5-b`]],lt=[[`fusos`,`Coordenadas geográficas e fusos horários`,`# Objetivo
Localizar um ponto por latitude e longitude e calcular a hora em outro lugar.

# Explicação
**Latitude** é a distância, em graus, até a linha do Equador. Vai de 0° a 90°, para o norte ou para o sul. **Longitude** é a distância, em graus, até o meridiano de Greenwich. Vai de 0° a 180°, para o leste ou para o oeste.

As linhas de mesma latitude são os paralelos. As de mesma longitude são os meridianos. Juntas, dão o endereço de qualquer ponto da Terra.

A latitude influencia o clima: perto do Equador, os raios do Sol chegam mais diretos, e faz mais calor. A longitude está ligada à hora.

A Terra dá uma volta de 360° em cerca de 24 horas. Dividindo, são 15° por hora. **Fuso horário** é cada uma dessas 24 faixas de 15°.

A Terra gira de oeste para leste, então o leste vê o Sol antes. Quem está a leste tem a hora adiantada; quem está a oeste tem a hora atrasada.

Os países ajustam os limites por conveniência. Por isso, a hora oficial nem sempre segue a faixa exata. O horário de Brasília é de 3 horas a menos que o de Greenwich.

# Exemplo resolvido
São 14h em uma cidade a 45° oeste. Que horas são em outra a 30° leste?

1º passo: ache a distância. Como estão em lados diferentes de Greenwich, some: 45 + 30 = 75°.

2º passo: divida por 15: 75 / 15 = 5 horas.

3º passo: a segunda cidade está a leste, então a hora é adiantada: 14h + 5h = 19h.

# Erros comuns
Somar os graus quando as cidades estão do mesmo lado. Se as duas são a oeste, subtraia.

Trocar latitude por longitude. Latitude é norte e sul; longitude é leste e oeste.

# Resumo
Latitude parte do Equador; longitude parte de Greenwich. Cada 15° de longitude vale 1 hora. A leste, a hora aumenta; a oeste, diminui.

# Exercícios
1. Qual linha tem latitude 0°?
a) Greenwich
b) Trópico de Câncer
c) Equador
d) Círculo Polar Ártico

2. Quantos graus de longitude correspondem a 4 horas?
a) 15°
b) 40°
c) 45°
d) 60°

3. São 10h a 30° oeste. Que horas são a 75° oeste?
a) 7h
b) 13h
c) 5h
d) 17h

4. São 8h a 15° oeste. Que horas são a 45° leste?
a) 4h
b) 12h
c) 10h
d) 6h

5. Por que a hora é adiantada nos lugares a leste?
a) Porque são mais quentes
b) Porque ficam mais perto do Equador
c) Porque a Terra gira de oeste para leste
d) Porque têm latitude maior

# Gabarito
1-c
2-d
3-a
4-b
5-c`]],ut=[[`industrial`,`Revolução Industrial`,`# Objetivo
Explicar por que a Revolução Industrial começou na Inglaterra e o que ela mudou no trabalho.

# Explicação
**Revolução Industrial** é o conjunto de mudanças que, a partir da segunda metade do século 18, trocou a produção artesanal pela produção com máquinas em fábricas. Começou na Inglaterra.

A Inglaterra reunia várias condições: capital acumulado com o comércio, reservas de carvão e de ferro, colônias que forneciam algodão e compravam produtos, e muita gente em busca de trabalho nas cidades.

Parte dessas pessoas tinha perdido as terras com os **cercamentos**, que transformaram terras de uso comum em propriedades privadas.

A máquina a vapor, aperfeiçoada por James Watt, foi decisiva. Ela permitiu instalar fábricas longe dos rios e, mais tarde, mover trens e navios.

No trabalho, a mudança foi enorme. O artesão controlava todo o processo e era dono das ferramentas. O operário recebia salário, cuidava de uma parte só e seguia o relógio da fábrica. As jornadas eram longas, e mulheres e crianças recebiam menos.

Os trabalhadores reagiram. Os ludistas quebravam máquinas; os cartistas pediam direitos políticos; e os sindicatos passaram a negociar salários e jornadas.

# Exemplo resolvido
Uma questão pergunta: por que o cercamento dos campos ajudou a indústria inglesa?

1º passo: o que mudou no campo? Camponeses perderam o acesso às terras comuns.

2º passo: para onde foram? Muitos se mudaram para as cidades em busca de emprego.

3º passo: qual é o efeito na indústria? Aumentou a mão de obra disponível, o que ajudava a manter os salários baixos.

Resposta: os cercamentos expulsaram camponeses, que viraram trabalhadores das fábricas.

# Erros comuns
Achar que tudo mudou de um dia para o outro. Foi um processo de décadas, e o artesanato continuou existindo.

Dizer que os ludistas eram contra a tecnologia em si. Eles protestavam contra a perda de trabalho e de renda ligada ao uso das máquinas.

# Resumo
A indústria nasceu na Inglaterra do século 18, com capital, carvão, colônias e mão de obra. A fábrica separou o trabalhador das ferramentas. Disso surgiram os movimentos operários.

# Exercícios
1. Onde começou a Revolução Industrial?
a) França
b) Alemanha
c) Estados Unidos
d) Inglaterra

2. Qual foi a principal fonte de energia da primeira fase da indústria a vapor?
a) Petróleo
b) Carvão
c) Eletricidade
d) Energia nuclear

3. O que mudou para o trabalhador na passagem do artesanato para a fábrica?
a) Passou a controlar todo o processo
b) Virou dono das máquinas
c) Passou a receber salário por uma parte do trabalho
d) Passou a trabalhar menos horas

4. Quem eram os ludistas?
a) Donos de fábricas
b) Trabalhadores que quebravam máquinas em protesto
c) Inventores da máquina a vapor
d) Políticos favoráveis aos cercamentos

5. Qual foi um efeito dos cercamentos?
a) Aumento de trabalhadores disponíveis nas cidades
b) Divisão das terras entre os camponeses
c) Fim do comércio com as colônias
d) Fechamento das fábricas

# Gabarito
1-d
2-b
3-c
4-b
5-a`],[`vargas`,`Era Vargas`,`# Objetivo
Separar as três fases do governo Vargas entre 1930 e 1945 e explicar cada uma.

# Explicação
**Era Vargas** é o período de 1930 a 1945, em que Getúlio Vargas governou o Brasil sem interrupção. Ela começou com a Revolução de 1930, que tirou do poder o presidente Washington Luís e impediu a posse de Júlio Prestes. Era o fim da Primeira República.

**Governo Provisório (1930 a 1934):** Vargas governou sem Constituição e nomeou interventores nos estados. Em 1932, São Paulo se levantou pedindo uma nova Constituição. O movimento foi derrotado, mas a Constituição veio em 1934. No mesmo ano de 1932, o Código Eleitoral garantiu o voto feminino.

**Governo Constitucional (1934 a 1937):** Vargas foi eleito pelo Congresso. O país se dividiu entre a Ação Integralista, inspirada no fascismo, e a Aliança Nacional Libertadora, de esquerda. Em 1935, uma tentativa de tomada do poder por comunistas foi reprimida.

**Estado Novo (1937 a 1945):** com o pretexto do Plano Cohen, um documento falso sobre um suposto golpe comunista, Vargas fechou o Congresso e instalou uma ditadura. Havia censura, comandada a partir de 1939 pelo DIP, o Departamento de Imprensa e Propaganda.

Nessa fase, o governo investiu na indústria de base, como a Companhia Siderúrgica Nacional, e reuniu as leis trabalhistas na CLT, em 1943.

# Exemplo resolvido
Uma questão pergunta: por que se diz que a política trabalhista de Vargas tinha dois lados?

1º passo: veja o que os trabalhadores ganharam: salário mínimo, férias e jornada limitada, reunidos na CLT.

2º passo: veja o que perderam: os sindicatos ficaram sob controle do Estado, e a greve foi proibida no Estado Novo.

Resposta: houve direitos reais e, ao mesmo tempo, controle sobre a organização dos trabalhadores.

# Erros comuns
Chamar todo o período de Estado Novo. O Estado Novo é só a última fase, de 1937 a 1945.

Misturar a Era Vargas com o segundo governo dele. Vargas voltou em 1951, eleito pelo voto direto, e morreu em 1954.

# Resumo
São três fases: provisória, constitucional e ditadura. O Estado Novo teve censura e Congresso fechado. As leis trabalhistas vieram junto com o controle dos sindicatos.

# Exercícios
1. O que marcou o início da Era Vargas?
a) A Revolução de 1930
b) O Plano Cohen
c) A CLT
d) A Constituição de 1934

2. O que São Paulo pedia em 1932?
a) A volta da monarquia
b) O voto feminino
c) Uma nova Constituição
d) A entrada na guerra

3. O que foi o Plano Cohen?
a) Um projeto de siderúrgica
b) Um documento falso usado para justificar o golpe de 1937
c) Uma lei trabalhista
d) Um acordo com os Estados Unidos

4. Qual era a função do DIP?
a) Organizar eleições
b) Construir estradas
c) Fiscalizar fábricas
d) Fazer propaganda do governo e censurar

5. Em que ano a CLT foi criada?
a) 1930
b) 1934
c) 1943
d) 1954

# Gabarito
1-a
2-c
3-b
4-d
5-c`]],dt=[[`crase`,`Regência e crase`,`# Objetivo
Decidir quando usar o acento de crase, com um teste simples.

# Explicação
**Regência** é a relação entre uma palavra e o seu complemento: algumas pedem preposição, outras não. Quem assiste a um filme, no sentido de ver, assiste "a" alguma coisa. Quem compra, compra alguma coisa, sem preposição.

**Crase** é a junção de duas letras a: em geral, a preposição "a" com o artigo "a". O acento grave (à) marca essa junção.

Então são duas perguntas. A palavra anterior pede a preposição "a"? A palavra seguinte aceita o artigo "a"? Se as duas respostas são sim, há crase.

O teste mais prático é trocar a palavra feminina por uma masculina. Se aparecer "ao", há crase. "Fui à escola" vira "fui ao colégio". "Li a carta" vira "li o bilhete", então não há.

Para lugares, use a volta: "volto da Bahia", então "vou à Bahia". "Volto de Brasília", então "vou a Brasília".

Também há crase em horas exatas (às 8h) e em expressões femininas como à noite, às vezes e à direita.

# Exemplo resolvido
Complete: "Entreguei o trabalho ___ professora e voltei ___ pé."

1º passo: quem entrega, entrega algo a alguém. Troque: "entreguei ao professor". Apareceu "ao", então: à professora.

2º passo: "pé" é masculino e não aceita o artigo "a". Então: a pé.

Resposta: "Entreguei o trabalho à professora e voltei a pé."

# Erros comuns
Usar crase antes de verbo. "Começou a chover" nunca leva acento, porque verbo não tem artigo feminino.

Usar crase antes de palavra masculina ou de "ela", "essa" e "uma". O certo é "a ela", "a essa hora", "a uma amiga".

# Resumo
Crase é preposição "a" mais artigo "a". Troque por uma palavra masculina: se der "ao", use o acento. Não há crase antes de verbo nem de palavra masculina.

# Exercícios
1. Em qual frase o uso está correto?
a) Ele começou à estudar.
b) Vou à biblioteca.
c) Andamos à cavalo.
d) Contei à ela.

2. Complete: "A reunião começa ___ 14 horas."
a) as
b) a
c) às
d) há

3. Por que não há crase em "comprei a bicicleta"?
a) Porque "comprar" não pede preposição
b) Porque "bicicleta" é masculina
c) Porque o verbo está no passado
d) Porque a frase é curta

4. Em qual frase falta o acento de crase?
a) Voltei a pé.
b) Cheguei a Brasília.
c) Escrevi a uma amiga.
d) Obedeça as leis de trânsito.

5. Complete: "Ela viajou ___ Bahia e, depois, ___ Salvador."
a) à, a
b) à, à
c) a, à
d) a, a

# Gabarito
1-b
2-c
3-a
4-d
5-a`],[`concordancia`,`Concordância verbal e nominal`,`# Objetivo
Fazer o verbo combinar com o sujeito e o adjetivo combinar com o nome.

# Explicação
**Concordância verbal** é o acordo entre o verbo e o sujeito em número e pessoa. "O aluno chegou", mas "os alunos chegaram".

O caminho é sempre achar o sujeito. Pergunte ao verbo: quem? ou o quê? Em "Faltam dois dias", o que falta? Dois dias. Por isso o verbo vai para o plural.

O verbo "haver", no sentido de existir, não tem sujeito e fica no singular: "Havia muitas pessoas". O verbo "fazer", indicando tempo, também: "Faz dez anos".

Já "existir" tem sujeito e varia: "Existem muitas razões".

**Concordância nominal** é o acordo entre o nome e as palavras que o acompanham, em gênero e número: "as casas amarelas".

"Meio" varia quando é metade (meia maçã) e não varia quando significa um pouco (ela está meio cansada). "Menos" nunca varia: "menos pessoas".

# Exemplo resolvido
Corrija: "Haviam menas vagas do que se esperava."

1º passo: "haver" está no sentido de existir. Fica no singular: havia.

2º passo: "menos" não varia. Então: menos vagas.

Resposta: "Havia menos vagas do que se esperava."

# Erros comuns
Concordar com a palavra mais próxima. Em "A lista de nomes sumiu", quem sumiu foi a lista.

Deixar no singular o verbo que vem antes do sujeito. O certo é "Chegaram as encomendas".

# Resumo
Ache o sujeito antes de escolher a forma do verbo. "Haver" no sentido de existir e "fazer" no sentido de tempo ficam no singular. "Menos" nunca muda.

# Exercícios
1. Qual frase está correta?
a) Fazem dois anos que mudei.
b) Houveram problemas.
c) Existem dúvidas.
d) Falta três dias.

2. Complete: "A caixa de lápis ___ na mesa."
a) estão
b) está
c) estavam
d) estiveram

3. Qual frase está correta?
a) Ela ficou meio nervosa.
b) Ela ficou meia nervosa.
c) Havia menas gente.
d) Eles estão meios tristes.

4. Complete: "Ainda ___ muitas questões, mas já ___ duas horas que começamos."
a) existe, fazem
b) existem, fazem
c) existe, faz
d) existem, faz

5. Na frase "Chegaram ontem os convidados", qual é o sujeito?
a) ontem
b) os convidados
c) chegaram
d) não há sujeito

# Gabarito
1-c
2-b
3-a
4-d
5-b`],[`figuras`,`Figuras de linguagem`,`# Objetivo
Reconhecer as figuras de linguagem mais cobradas e dizer que efeito elas criam.

# Explicação
**Figura de linguagem** é um uso das palavras fora do sentido comum ou da ordem comum, para criar um efeito.

**Comparação** é a aproximação de duas coisas com um conectivo: "Ele é forte como um touro". **Metáfora** é a mesma ideia sem o conectivo: "Ele é um touro".

**Metonímia** é a troca de um nome por outro que tem relação real com ele: "Li Machado de Assis", isto é, li um livro dele.

**Personificação** é dar ações ou sentimentos humanos ao que não é humano: "O vento sussurrava".

**Hipérbole** é um exagero proposital: "Já falei mil vezes". **Eufemismo** é o contrário: suaviza algo duro, como em "Ele partiu desta vida".

**Antítese** é colocar ideias opostas lado a lado: "Uns riem, outros choram". **Paradoxo** é juntar ideias que se contradizem na mesma coisa: "Um silêncio que grita".

**Ironia** é dizer o contrário do que se pensa: "Que bonito, chegou atrasado de novo!".

# Exemplo resolvido
Que figura há em "O despertador gritou às seis da manhã"?

1º passo: procure o que foge do sentido comum. Despertador toca; não grita.

2º passo: gritar é ação de pessoa ou de animal. Um objeto recebeu essa ação.

Resposta: personificação. O efeito é mostrar que o som pareceu agressivo para quem acordou.

# Erros comuns
Confundir comparação com metáfora. Se há "como", "tal qual" ou "parece", é comparação.

Confundir antítese com paradoxo. Na antítese, cada lado cabe em uma coisa. No paradoxo, a mesma coisa é as duas ao mesmo tempo.

# Resumo
Procure o que foge do sentido comum e pergunte que efeito isso cria. Comparação tem conectivo; metáfora não tem. Hipérbole exagera; eufemismo suaviza.

# Exercícios
1. "A cidade é uma selva de pedra." Qual é a figura?
a) Comparação
b) Metáfora
c) Eufemismo
d) Ironia

2. "Chorei rios de lágrimas." Qual é a figura?
a) Hipérbole
b) Metonímia
c) Antítese
d) Personificação

3. "Bebi dois copos de suco." O uso de "copos" no lugar do líquido é:
a) Ironia
b) Paradoxo
c) Personificação
d) Metonímia

4. "É ferida que dói e não se sente." Qual é a figura?
a) Eufemismo
b) Comparação
c) Paradoxo
d) Hipérbole

5. "As ondas abraçavam a praia." Qual é a figura?
a) Personificação
b) Ironia
c) Antítese
d) Metonímia

# Gabarito
1-b
2-a
3-d
4-c
5-a`]],en=[[`balanceamento`,`Balanceamento de reações`,`# Objetivo
Balancear equações químicas simples pelo método das tentativas.

# Explicação
**Reação química** é a transformação de substâncias em outras. Os átomos não somem nem aparecem: só mudam de par. Essa é a ideia da lei de conservação das massas, de Lavoisier.

**Balancear** é acertar as quantidades para que cada elemento tenha o mesmo número de átomos antes e depois da seta.

O índice é o número pequeno dentro da fórmula, como o 2 de H2O. Ele diz do que a substância é feita e nunca pode ser mudado. O coeficiente é o número escrito na frente, como em 2 H2O. É só ele que você muda.

O coeficiente multiplica a fórmula toda. 2 H2O tem 4 átomos de hidrogênio e 2 de oxigênio.

Uma boa ordem é: metais, ametais, hidrogênio e, por último, oxigênio. Deixe as substâncias simples, como O2, para o fim, porque mudar o coeficiente delas não atrapalha os outros elementos.

# Exemplo resolvido
Balanceie a queima do propano: C3H8 + O2 -> CO2 + H2O.

1º passo, carbono: há 3 à esquerda. Coloque 3 em CO2: C3H8 + O2 -> 3 CO2 + H2O.

2º passo, hidrogênio: há 8 à esquerda. Coloque 4 em H2O, porque 4 x 2 = 8.

3º passo, oxigênio: à direita há 3 x 2 + 4 x 1 = 10. À esquerda, O2 precisa de coeficiente 5.

Resultado: C3H8 + 5 O2 -> 3 CO2 + 4 H2O.

# Erros comuns
Mudar o índice para acertar a conta. Trocar H2O por H2O2 muda a substância: água vira água oxigenada.

Começar pelo oxigênio quando ele aparece em várias substâncias. Deixe-o para o fim.

# Resumo
Os átomos são os mesmos antes e depois. Mude só os coeficientes. Deixe hidrogênio e oxigênio para o fim e confira a contagem.

# Exercícios
1. Em 3 CO2, quantos átomos de oxigênio há?
a) 2
b) 3
c) 5
d) 6

2. Qual equação está balanceada?
a) H2 + O2 -> H2O
b) 2 H2 + O2 -> 2 H2O
c) H2 + O2 -> 2 H2O
d) 2 H2 + 2 O2 -> 2 H2O

3. Em CH4 + x O2 -> CO2 + 2 H2O, quanto vale x?
a) 2
b) 1
c) 3
d) 4

4. Em N2 + 3 H2 -> y NH3, quanto vale y?
a) 1
b) 3
c) 2
d) 6

5. Por que não se pode mudar o índice de uma fórmula?
a) Porque muda a temperatura
b) Porque o índice é sempre 1
c) Porque a reação fica lenta
d) Porque muda a substância

# Gabarito
1-d
2-b
3-a
4-c
5-d`],[`mol`,`Mol e massa molar`,`# Objetivo
Passar de gramas para mol e de mol para número de partículas.

# Explicação
Átomos são pequenos demais para contar um a um. Por isso se contam em grupos, como ovos em dúzias.

**Mol** é um grupo de cerca de 6,0 x 10²³ partículas. Esse número é a constante de Avogadro.

**Massa molar** é a massa de um mol da substância, em gramas por mol (g/mol). Ela é a soma das massas atômicas da tabela periódica. Para a água, H2O: 2 x 1 + 16 = 18 g/mol.

Para achar a quantidade de mols, divida a massa pela massa molar: n = m / M. Em 36 g de água há 36 / 18 = 2 mol.

Para achar o número de moléculas, multiplique os mols por 6,0 x 10²³. Em 2 mol há 12 x 10²³, ou 1,2 x 10²⁴ moléculas.

# Exemplo resolvido
Quantas moléculas há em 22 g de gás carbônico, CO2? Use C = 12 e O = 16.

1º passo: massa molar: 12 + 2 x 16 = 44 g/mol.

2º passo: mols: 22 / 44 = 0,5 mol.

3º passo: moléculas: 0,5 x 6,0 x 10²³ = 3,0 x 10²³.

# Erros comuns
Esquecer o índice na soma. Em CO2 há dois oxigênios, então some 16 duas vezes.

Confundir molécula com átomo. Um mol de H2O tem 3 mols de átomos: 2 de hidrogênio e 1 de oxigênio.

# Resumo
Um mol tem cerca de 6,0 x 10²³ partículas. A massa molar vem da tabela periódica. Use n = m / M e depois multiplique pela constante de Avogadro.

# Exercícios
1. Qual é a massa molar do metano, CH4? Use C = 12 e H = 1.
a) 13 g/mol
b) 16 g/mol
c) 48 g/mol
d) 52 g/mol

2. Quantos mols há em 90 g de água? Use 18 g/mol.
a) 5
b) 9
c) 18
d) 72

3. Qual é a massa de 3 mol de O2? Use O = 16.
a) 16 g
b) 32 g
c) 48 g
d) 96 g

4. Quantas moléculas há em 2 mol de qualquer substância molecular?
a) 6,0 x 10²³
b) 3,0 x 10²³
c) 1,2 x 10²⁴
d) 2,0 x 10²³

5. Quantos mols de átomos há em 1 mol de CO2?
a) 1
b) 2
c) 3
d) 44

# Gabarito
1-b
2-a
3-d
4-c
5-c`]],tn=[[`estrutura`,`Estrutura do texto dissertativo-argumentativo`,`# Objetivo
Planejar uma redação dissertativa com tese, dois argumentos e conclusão.

# Explicação
**Texto dissertativo-argumentativo** é aquele em que você defende um ponto de vista sobre um tema, com argumentos.

**Tese** é a sua opinião sobre o tema, em uma frase que alguém poderia discutir. "A leitura é importante" é vaga. "A falta de bibliotecas abertas afasta os jovens da leitura" é uma tese.

O modelo mais usado tem quatro parágrafos. A introdução apresenta o tema e termina com a tese. Os dois do meio são o desenvolvimento, com um argumento em cada um. A conclusão fecha a ideia.

Cada parágrafo do desenvolvimento pode seguir três passos: diga o argumento, prove com um exemplo, um dado ou uma explicação, e ligue de volta à tese.

No Enem, a conclusão precisa de uma proposta de intervenção: quem vai agir, o que vai fazer, como, para quê e mais um detalhe. A proposta precisa respeitar os direitos humanos.

Os conectivos ligam as partes: "além disso" soma, "no entanto" opõe, "portanto" conclui.

# Exemplo resolvido
Tema: o desperdício de alimentos. Como planejar antes de escrever?

1º passo, tese: o desperdício continua porque falta informação e porque a doação é difícil.

2º passo, argumento 1: muita gente joga fora comida boa por não saber conservar nem aproveitar.

3º passo, argumento 2: mercados e restaurantes descartam sobras porque não têm com quem combinar a doação.

4º passo, proposta: as prefeituras (quem) devem criar um cadastro de doação (o quê), por meio de um aplicativo que ligue mercados a cozinhas solidárias (como), para que a comida boa chegue a quem precisa (para quê).

Repare que a tese já anuncia os dois argumentos. Isso mantém o texto no rumo.

# Erros comuns
Usar dado inventado. Se você não lembra o número, explique a ideia sem ele.

Trazer um argumento novo na conclusão. Ela fecha o que já foi dito.

Escrever sem planejar. Cinco minutos de roteiro evitam parágrafos repetidos.

# Resumo
Escolha uma tese que possa ser discutida. Dê um parágrafo para cada argumento, com prova. Feche com uma proposta completa.

# Exercícios
1. Qual frase é uma tese?
a) O trânsito existe em todas as cidades.
b) Este texto vai falar sobre trânsito.
c) A falta de transporte público de qualidade aumenta os congestionamentos.
d) O que é o trânsito?

2. Onde a tese costuma aparecer?
a) No fim da introdução
b) No meio do segundo argumento
c) Só no título
d) Depois da conclusão

3. Qual conectivo indica oposição?
a) Além disso
b) Portanto
c) Assim
d) No entanto

4. Na proposta "As escolas devem oferecer oficinas de leitura para formar leitores", qual é a finalidade?
a) As escolas
b) Formar leitores
c) Oferecer oficinas
d) Leitura

5. O que não deve aparecer na conclusão?
a) A retomada da tese
b) A proposta de intervenção
c) Um argumento novo
d) Um conectivo de conclusão

# Gabarito
1-c
2-a
3-d
4-b
5-c`]],nn=[[`juros`,`Juros simples e compostos`,`# Objetivo
Calcular juros simples e compostos e saber qual dos dois está sendo usado.

# Explicação
**Juros** é o preço pago por usar o dinheiro de outra pessoa durante um tempo. Quem empresta recebe; quem toma emprestado paga.

**Capital** é o valor inicial. **Taxa** é a porcentagem cobrada em cada período. **Montante** é o capital somado aos juros.

Nos **juros simples**, a taxa incide sempre sobre o capital inicial. A fórmula é J = C x i x t, em que C é o capital, i é a taxa em número decimal e t é o número de períodos. O valor cresce a mesma quantia em cada período.

Nos **juros compostos**, a taxa incide sobre o valor já corrigido. A fórmula do montante é M = C x (1 + i) elevado a t. O valor cresce cada vez mais depressa: são os juros sobre juros.

No dia a dia, quase tudo usa juros compostos: cartão de crédito, financiamento e investimento.

# Exemplo resolvido
R$ 1.000 a 10% ao mês, por 3 meses.

Juros simples: J = 1000 x 0,10 x 3 = 300. O montante é 1000 + 300 = R$ 1.300.

Juros compostos, mês a mês: 1000 x 1,10 = 1100. Depois, 1100 x 1,10 = 1210. Depois, 1210 x 1,10 = 1331. O montante é R$ 1.331.

A diferença de R$ 31 são os juros cobrados sobre juros anteriores.

# Erros comuns
Misturar unidades. Se a taxa é ao mês, o tempo precisa estar em meses.

Usar 10 no lugar de 0,10. Na fórmula, a taxa entra em decimal.

# Resumo
Simples: a taxa vale sempre sobre o capital inicial. Compostos: a taxa vale sobre o último valor. Com um só período, os dois dão o mesmo resultado.

# Exercícios
1. Quanto rendem R$ 500 a juros simples de 4% ao mês, por 5 meses?
a) R$ 20
b) R$ 100
c) R$ 200
d) R$ 600

2. Qual é o montante de R$ 200 a juros compostos de 10% ao mês, depois de 2 meses?
a) R$ 220
b) R$ 240
c) R$ 242
d) R$ 244

3. O que diferencia os juros compostos dos simples?
a) A taxa é sempre maior
b) A taxa incide sobre o valor já corrigido
c) Só existem em investimentos
d) Não dependem do tempo

4. Depois de um único período, com o mesmo capital e a mesma taxa, o montante dos juros compostos é:
a) Igual ao dos simples
b) Maior que o dos simples
c) Menor que o dos simples
d) O dobro dos simples

5. Uma taxa é de 2% ao mês, e o prazo é de 1 ano. Que valor de t entra na fórmula?
a) 1
b) 2
c) 12
d) 24

# Gabarito
1-b
2-c
3-b
4-a
5-c`],[`inflacao`,`Inflação`,`# Objetivo
Entender o que é inflação e por que o mesmo dinheiro passa a comprar menos.

# Explicação
**Inflação** é o aumento geral e contínuo dos preços. Não é um produto que ficou caro: é o conjunto dos preços subindo.

**Poder de compra** é a quantidade de coisas que o dinheiro consegue comprar. Quando os preços sobem e a renda não, o poder de compra cai.

No Brasil, a medida oficial é o IPCA, calculado pelo IBGE. Ele acompanha os preços de uma cesta de produtos e serviços consumidos pelas famílias.

As causas mais citadas são três. Na **inflação de demanda**, muita gente quer comprar e a produção não acompanha. Na **inflação de custos**, produzir fica mais caro, e o aumento é repassado. Na **inflação por expectativa**, empresas e pessoas aumentam preços porque esperam que os outros também aumentem.

O Banco Central usa a taxa básica de juros, a Selic, para controlar a inflação. Juros mais altos encarecem o crédito, as compras diminuem e a pressão sobre os preços cai.

# Exemplo resolvido
Uma cesta custava R$ 400. Em um ano, a inflação foi de 5%, e o salário de uma pessoa subiu 3%, de R$ 2.000 para R$ 2.060. Ela ganhou ou perdeu poder de compra?

1º passo: a cesta passa a custar 400 x 1,05 = R$ 420.

2º passo: antes, o salário comprava 2000 / 400 = 5 cestas.

3º passo: agora compra 2060 / 420, cerca de 4,9 cestas.

O salário aumentou em reais, mas o poder de compra caiu.

# Erros comuns
Achar que inflação menor quer dizer preços caindo. Se ela vai de 8% para 4%, os preços continuam subindo, só que mais devagar. Preços caindo de forma geral é deflação.

Olhar só o valor em reais. Para saber se a renda melhorou, compare com a inflação.

# Resumo
Inflação é a alta geral dos preços e reduz o poder de compra. O IPCA mede; o Banco Central tenta controlar com a Selic.

# Exercícios
1. O que é inflação?
a) A alta do preço de um único produto
b) O aumento geral e contínuo dos preços
c) A queda geral dos preços
d) O aumento dos salários

2. A inflação caiu de 8% para 4% ao ano. O que aconteceu com os preços?
a) Caíram pela metade
b) Ficaram parados
c) Continuaram subindo, mais devagar
d) Voltaram ao valor antigo

3. O salário subiu 4%, e a inflação foi de 6%. O poder de compra:
a) Aumentou
b) Diminuiu
c) Ficou igual
d) Não pode ser comparado

4. Por que juros mais altos ajudam a conter a inflação?
a) Aumentam o consumo
b) Encarecem o crédito e reduzem as compras
c) Obrigam as lojas a baixar preços
d) Aumentam os salários

5. O combustível ficou mais caro, e as empresas repassaram o custo do transporte. Que tipo de inflação é esse?
a) De demanda
b) De custos
c) Deflação
d) De câmbio fixo

# Gabarito
1-b
2-c
3-b
4-b
5-b`]],rn=[[`fr-1`,`Francês 1: cumprimentos e apresentação`,`# Objetivo
Cumprimentar alguém, dizer o seu nome e escolher entre tu e vous.

# Explicação
**Bonjour** é o cumprimento usado durante o dia, tanto para "bom dia" como para "boa tarde". À noite, ao chegar, diz-se bonsoir. **Salut** é um cumprimento informal, para amigos, e serve para chegar e para ir embora.

Para se despedir, use au revoir. Bonne nuit só se diz a quem vai dormir.

**Tu** é o "você" informal, usado com amigos, família e crianças. **Vous** é o tratamento formal, usado com desconhecidos, professores e pessoas mais velhas. Vous também serve para falar com várias pessoas.

Para dizer o nome: Je m'appelle Ana (eu me chamo Ana). Para perguntar: Comment tu t'appelles ? com um amigo, ou Comment vous appelez-vous ? na forma formal.

Para perguntar se está tudo bem: Ça va ? com amigos, ou Comment allez-vous ? na forma formal. Uma resposta simples é Ça va bien, merci.

O ç, chamado de cedilha, tem som de "ss". A última consoante de muitas palavras não é pronunciada: salut soa como "salü".

# Exemplo resolvido
Dois estudantes se encontram pela primeira vez.

Léa: Salut ! Je m'appelle Léa. Et toi, comment tu t'appelles ?

Paul: Salut ! Je m'appelle Paul. Ça va ?

Léa: Ça va bien, merci.

Os dois são jovens, então usam salut, tu e toi. Com um professor, seria: Bonjour, monsieur. Comment allez-vous ?

# Erros comuns
Usar bonne nuit para chegar a um lugar à noite. O certo é bonsoir.

Tratar um desconhecido adulto por tu. Na dúvida, comece com vous.

# Resumo
Bonjour de dia, bonsoir à noite, salut entre amigos. Tu é informal; vous é formal ou para várias pessoas. Para se apresentar: Je m'appelle e o nome.

# Exercícios
1. Você entra em uma loja às 15h. O que diz?
a) Bonne nuit
b) Bonjour
c) Au revoir
d) Bonsoir

2. Como se diz "Eu me chamo Marie"?
a) Je m'appelle Marie
b) Tu t'appelles Marie
c) Comment Marie
d) Ça va Marie

3. Com quem se usa vous?
a) Só com crianças
b) Com um irmão mais novo
c) Com um professor desconhecido
d) Com um amigo próximo

4. Um amigo pergunta: Ça va ? Qual é uma boa resposta?
a) Je m'appelle bien
b) Au revoir
c) Comment tu t'appelles ?
d) Ça va bien, merci

5. Qual cumprimento informal serve para chegar e para ir embora?
a) Salut
b) Bonsoir
c) Bonne nuit
d) Bonjour

# Gabarito
1-b
2-a
3-c
4-d
5-a`],[`fr-2`,`Francês 2: o verbo être`,`# Objetivo
Dizer quem você é, de onde é e como está, com o verbo être.

# Explicação
**Être** é o verbo que corresponde a "ser" e "estar". Em francês, os dois sentidos usam o mesmo verbo.

As formas no presente são: je suis (eu sou), tu es (tu és), il est (ele é), elle est (ela é), on est (a gente é), nous sommes (nós somos), vous êtes (vocês são, ou o senhor é), ils sont (eles são), elles sont (elas são).

Em português, dá para dizer só "sou brasileiro". Em francês, o pronome é obrigatório: Je suis brésilien.

O adjetivo concorda com a pessoa. No feminino, em geral se acrescenta e: petit, petite. Palavras em -ien viram -ienne: brésilien, brésilienne. No plural, acrescenta-se s: brésiliens, brésiliennes.

Para dizer a cidade, use à: Je suis à Recife (estou em Recife). Para dizer de onde você vem, use de: Je suis de Recife (sou de Recife).

Ao falar de profissão, não se usa artigo: Elle est professeure (ela é professora).

# Exemplo resolvido
Traduza: Nós somos brasileiras e estamos em Paris.

1º passo: "nós somos" é nous sommes.

2º passo: "brasileiras" é feminino plural, então brésiliennes.

3º passo: "em Paris" é à Paris. O verbo pode ser o mesmo.

Resposta: Nous sommes brésiliennes et nous sommes à Paris.

# Erros comuns
Esquecer o pronome. Suis brésilien está errado; o certo é Je suis brésilien.

Trocar es e est. Es é só de tu; est é de il, elle e on.

# Resumo
Être é "ser" e "estar": suis, es, est, sommes, êtes, sont. O pronome sempre aparece. O adjetivo muda no feminino e no plural.

# Exercícios
1. Complete: Je ____ brésilien.
a) es
b) suis
c) est
d) sont

2. Complete: Vous ____ français ?
a) êtes
b) sommes
c) es
d) sont

3. Como fica "brésilien" ao falar de uma mulher?
a) brésiliens
b) brésilien
c) brésilienne
d) brésilia

4. Como se diz "Eles estão em Paris"?
a) Ils est à Paris
b) Ils êtes à Paris
c) Ils sommes à Paris
d) Ils sont à Paris

5. Qual frase está correta?
a) Suis de Recife
b) Elle est professeure
c) Tu est petit
d) Nous sont français

# Gabarito
1-b
2-a
3-c
4-d
5-b`],[`fr-3`,`Francês 3: avoir, idade e artigos`,`# Objetivo
Dizer o que você tem e a sua idade, com o verbo avoir e os artigos un, une e des.

# Explicação
**Avoir** é o verbo "ter". As formas no presente são: j'ai (eu tenho), tu as (tu tens), il a (ele tem), elle a (ela tem), on a (a gente tem), nous avons (nós temos), vous avez (vocês têm), ils ont (eles têm), elles ont (elas têm).

Antes de vogal, je vira j': J'ai un frère (tenho um irmão).

A idade usa avoir, e não être, como em português: J'ai quinze ans (tenho quinze anos). A palavra ans é obrigatória.

**Un** é o artigo "um", para palavras masculinas: un livre (um livro). **Une** é o artigo "uma", para palavras femininas: une maison (uma casa). **Des** é o artigo do plural, para os dois gêneros: des livres, des maisons.

O gênero pode ser diferente do português. Une voiture (um carro) é feminino. Aprenda cada palavra já com o artigo.

Os números de 1 a 10 são: un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix. De 11 a 16: onze, douze, treize, quatorze, quinze, seize. Depois: dix-sept, dix-huit, dix-neuf, vingt.

# Exemplo resolvido
Traduza: Ela tem doze anos. Ela tem uma casa e dois livros.

1º passo: "ela tem doze anos" é Elle a douze ans.

2º passo: "uma casa" é une maison, porque a palavra é feminina.

3º passo: com número, o artigo sai: deux livres.

Resposta: Elle a douze ans. Elle a une maison et deux livres.

# Erros comuns
Dizer a idade com être. Je suis quinze ans está errado; o certo é J'ai quinze ans.

Confundir ils ont (eles têm) com ils sont (eles são). O primeiro soa com "z": il-zon. O segundo soa com "s": il son.

# Resumo
Avoir é "ter": ai, as, a, avons, avez, ont. A idade usa avoir e termina em ans. Un é masculino, une é feminino e des é plural.

# Exercícios
1. Como se diz "Tenho quinze anos"?
a) Je suis quinze ans
b) J'ai quinze
c) J'ai quinze ans
d) Je quinze ans

2. Complete: Nous ____ un chien.
a) avons
b) avez
c) ont
d) sommes

3. Complete: Marie a ____ maison.
a) un
b) une
c) des
d) deux

4. O que quer dizer "Ils ont des livres"?
a) Eles são livros
b) Ela tem um livro
c) Nós temos livros
d) Eles têm livros

5. Que número é treize?
a) 3
b) 12
c) 13
d) 30

# Gabarito
1-c
2-a
3-b
4-d
5-c`],[`fr-4`,`Francês 4: verbos em -er e negação`,`# Objetivo
Contar o que você faz e o que não faz, com verbos em -er e ne... pas.

# Explicação
**Verbos em -er** são o maior grupo de verbos do francês. Quase todos seguem o mesmo modelo.

Para conjugar no presente, tire -er e ponha a terminação. Com parler (falar): je parle, tu parles, il parle, elle parle, on parle, nous parlons, vous parlez, ils parlent, elles parlent.

As formas parle, parles e parlent têm o mesmo som. As letras finais mudam só na escrita.

Outros verbos do grupo: habiter (morar), aimer (gostar), étudier (estudar), travailler (trabalhar), regarder (assistir), écouter (escutar). Antes de vogal ou de h mudo, je vira j': j'habite, j'aime.

O verbo aller (ir) termina em -er, mas é irregular: je vais, tu vas, il va.

**Negação** é feita com duas palavras, uma de cada lado do verbo: ne antes e pas depois. Je ne parle pas anglais (não falo inglês). Antes de vogal ou h mudo, ne vira n': Je n'aime pas le café.

Na negativa, un, une e des em geral viram de: J'ai un chien, mas Je n'ai pas de chien. Com être isso não acontece: Ce n'est pas un chien.

# Exemplo resolvido
Passe para a negativa: Nous habitons à Paris.

1º passo: o verbo é habitons.

2º passo: ele começa com h mudo, então ne vira n'.

3º passo: coloque pas logo depois do verbo.

Resposta: Nous n'habitons pas à Paris.

# Erros comuns
Esquecer o pas. Na escrita, use sempre as duas partes: ne e pas. Na fala informal, os franceses costumam tirar o ne, e não o pas.

Escrever tu parle, sem s. Com tu, a forma termina em -es: tu parles.

# Resumo
Terminações de -er: e, es, e, ons, ez, ent. Negação: ne, verbo, pas. Antes de vogal ou h mudo, ne vira n' e je vira j'.

# Exercícios
1. Complete: Tu ____ français.
a) parle
b) parles
c) parlent
d) parlez

2. Complete: Nous ____ la musique.
a) écoutons
b) écoutez
c) écoutent
d) écoutes

3. Qual é a negativa de "Je parle anglais"?
a) Je parle ne pas anglais
b) Je pas parle anglais
c) Je ne parle pas anglais
d) Ne je parle pas anglais

4. Qual é a negativa de "J'aime le café"?
a) Je ne aime pas le café
b) J'aime ne pas le café
c) J'n'aime pas le café
d) Je n'aime pas le café

5. Qual é a negativa de "J'ai un chien"?
a) Je n'ai pas de chien
b) Je ne suis pas un chien
c) J'ai pas ne chien
d) Je n'ai de pas chien

# Gabarito
1-b
2-a
3-c
4-d
5-a`],[`fr-5`,`Francês 5: fazer perguntas`,`# Objetivo
Fazer perguntas de sim ou não e perguntas com onde, quando, como e por quê.

# Explicação
Há três jeitos de fazer uma pergunta de sim ou não.

**Entonação** é o jeito mais informal: a frase não muda, e a voz sobe no fim. Tu parles français ?

**Est-ce que** é uma expressão que se põe no começo da frase para transformá-la em pergunta. Est-ce que tu parles français ? Antes de vogal, vira est-ce qu': Est-ce qu'elle parle français ?

**Inversão** é o jeito mais formal: o verbo vem antes do pronome, com hífen. Parlez-vous français ?

Para pedir uma informação, use uma palavra de pergunta: où (onde), quand (quando), comment (como), pourquoi (por quê), qui (quem), combien (quanto).

Ela pode vir antes de est-ce que: Où est-ce que tu habites ? (onde você mora?). Para "o que", use qu'est-ce que: Qu'est-ce que tu étudies ? (o que você estuda?).

A resposta de pourquoi começa com parce que: Parce que j'aime la musique (porque gosto de música).

Para responder sim a uma pergunta negativa, use si, e não oui: Tu n'aimes pas le café ? Si, j'aime le café.

# Exemplo resolvido
Transforme em pergunta sobre o lugar: Paul travaille à Lyon.

1º passo: a informação é o lugar, então a palavra é où.

2º passo: depois dela vem est-ce que.

3º passo: siga com o sujeito e o verbo, sem "à Lyon", que é a resposta.

Resposta: Où est-ce que Paul travaille ?

# Erros comuns
Confundir où (onde) com ou (ou). Só o acento separa os dois na escrita.

Trocar pourquoi por parce que. O primeiro pergunta; o segundo responde.

# Resumo
Sim ou não: voz subindo, est-ce que ou inversão. Informação: où, quand, comment, pourquoi, qui, combien. "O que" é qu'est-ce que.

# Exercícios
1. Qual palavra pergunta "onde"?
a) ou
b) où
c) quand
d) qui

2. Complete: ____ tu parles français ?
a) Parce que
b) Pourquoi que
c) Est-ce que
d) Où que

3. Como se pergunta "O que você estuda?"
a) Qui étudies ?
b) Est-ce que tu étudies ?
c) Quand est-ce que tu étudies ?
d) Qu'est-ce que tu étudies ?

4. Qual é o jeito mais formal?
a) Parlez-vous français ?
b) Tu parles français ?
c) Vous parlez français ?
d) Est-ce que tu parles français ?

5. Alguém pergunta: Pourquoi tu étudies le français ? Como começa a resposta?
a) Pourquoi
b) Comment
c) Parce que
d) Combien

# Gabarito
1-b
2-c
3-d
4-a
5-c`],[`fr-6`,`Francês 6: le, la, les e contrações`,`# Objetivo
Usar os artigos definidos e juntá-los às preposições à e de.

# Explicação
**Le** é o artigo "o", para palavras masculinas: le livre. **La** é o artigo "a", para palavras femininas: la maison. **Les** é o plural dos dois: les livres, les maisons.

Antes de vogal ou de h mudo, le e la viram l': l'école (a escola), l'hôtel (o hotel).

**Contração** é a junção de duas palavras em uma. Com a preposição à (a, para): à mais le vira au, e à mais les vira aux. À la e à l' não mudam. Je vais au cinéma, Je vais à la plage, Je vais à l'école.

Com a preposição de (de): de mais le vira du, e de mais les vira des. De la e de l' não mudam. Le livre du professeur (o livro do professor), la porte de la maison (a porta da casa).

Depois de verbos de gosto, como aimer, usa-se o artigo definido: J'aime le chocolat (gosto de chocolate). Ele continua na negativa: Je n'aime pas le chocolat.

Para falar de lugares, use o verbo aller: je vais, tu vas, il va, nous allons, vous allez, ils vont.

# Exemplo resolvido
Traduza: Nós vamos ao museu.

1º passo: "nós vamos" é nous allons.

2º passo: museu é le musée, masculino.

3º passo: à mais le vira au.

Resposta: Nous allons au musée.

# Erros comuns
Escrever à le ou de le. Essas formas não são usadas com artigos: o certo é au e du.

Tirar o artigo depois de aimer. J'aime chocolat está errado; o certo é J'aime le chocolat.

# Resumo
Le, la e les são "o", "a" e o plural; l' vem antes de vogal ou h mudo. À mais le é au; à mais les é aux. De mais le é du; de mais les é des.

# Exercícios
1. Complete: ____ école est grande.
a) Le
b) La
c) L'
d) Les

2. Complete: Je vais ____ cinéma.
a) à le
b) au
c) à la
d) aux

3. Complete: C'est le livre ____ professeur.
a) de le
b) des
c) de la
d) du

4. Qual frase está correta?
a) J'aime le chocolat
b) J'aime chocolat
c) J'aime au chocolat
d) J'aime du le chocolat

5. Complete: Ils vont ____ plage.
a) au
b) à l'
c) à la
d) aux

# Gabarito
1-c
2-b
3-d
4-a
5-c`]],an=[[`aprendizado`,`Como uma máquina aprende`,`# Objetivo
Entender o que é aprendizado de máquina e como saber se um modelo aprendeu.

# Explicação
**Aprendizado de máquina** é uma forma de criar programas em que as regras são ajustadas a partir de exemplos, em vez de escritas uma a uma por uma pessoa.

**Modelo** é o resultado desse ajuste: uma função com muitos números internos, chamados de parâmetros. **Treinamento** é o processo de mudar esses números, aos poucos, para diminuir o erro.

No **aprendizado supervisionado**, cada exemplo vem com a resposta certa, como e-mails marcados como spam ou não. No **não supervisionado**, não há resposta, e o modelo procura grupos ou padrões. No **aprendizado por reforço**, o modelo age, recebe recompensas ou punições e ajusta o que faz.

Para saber se ele aprendeu, separa-se uma parte dos dados para teste. O modelo nunca vê essa parte no treinamento.

**Sobreajuste** é quando o modelo decora os exemplos e vai mal em casos novos. É como decorar as respostas da lista e errar na prova.

# Exemplo resolvido
Um modelo que separa fotos de gatos e cachorros acerta 99% no treino e 60% no teste. Ele é bom?

1º passo: o que importa é o teste, porque são fotos novas.

2º passo: com duas opções em quantidades iguais, chutar daria cerca de 50%. Os 60% são pouco melhores que o acaso.

3º passo: a distância entre 99% e 60% indica sobreajuste. Mais fotos variadas ou um modelo mais simples podem ajudar.

# Erros comuns
Avaliar com os mesmos dados do treino. Isso mede memória, não aprendizado.

Achar que mais dados sempre resolvem. Dados errados ou de um grupo só ensinam erros e preconceitos.

# Resumo
O modelo ajusta números a partir de exemplos. O teste usa dados nunca vistos. Ir bem no treino e mal no teste é sobreajuste.

# Exercícios
1. O que muda dentro do modelo durante o treinamento?
a) Os exemplos
b) Os parâmetros
c) O computador
d) As respostas certas

2. Um modelo aprende com fotos já marcadas como "gato" ou "cachorro". Que tipo de aprendizado é esse?
a) Supervisionado
b) Não supervisionado
c) Por reforço
d) Sem dados

3. Por que se guarda uma parte dos dados para teste?
a) Para o treino ficar mais rápido
b) Para medir o desempenho em casos novos
c) Para economizar memória
d) Para corrigir as respostas

4. Um modelo acerta 98% no treino e 55% no teste. Qual é o problema mais provável?
a) Sobreajuste
b) Excesso de dados de teste
c) Falta de internet
d) Nenhum

5. Um programa joga milhares de partidas e melhora com os pontos que ganha ou perde. Que tipo de aprendizado é esse?
a) Supervisionado
b) Não supervisionado
c) Por reforço
d) Por cópia

# Gabarito
1-b
2-a
3-b
4-a
5-c`],[`linguagem`,`Modelos de linguagem`,`# Objetivo
Entender como funcionam as IAs que escrevem e por que elas erram com tanta segurança.

# Explicação
**Modelo de linguagem** é um modelo treinado para prever a continuação de um texto. Ele escreve um pedaço por vez, sempre olhando para o que já foi escrito.

**Token** é o pedaço de texto que o modelo lê e escreve. Pode ser uma palavra curta, parte de uma palavra ou um sinal.

**Janela de contexto** é a quantidade máxima de tokens que o modelo consegue considerar de uma vez. O que fica fora dela não influencia a resposta.

**Alucinação** é uma informação falsa escrita de forma convincente. Acontece porque o modelo procura a continuação mais provável, e o provável nem sempre é verdadeiro.

**Prompt** é o texto do pedido. Um bom pedido diz a tarefa, o contexto e o formato. Entregar o material de base também ajuda, porque o modelo passa a se apoiar nele.

# Exemplo resolvido
Compare dois pedidos.

Pedido 1: "Fale de juros."

Pedido 2: "Explique juros compostos para quem está no ensino médio, em três parágrafos, com um exemplo em reais. Use só o texto abaixo."

O segundo é melhor por três motivos: define o público, define o formato e dá uma fonte. Com a fonte, fica mais fácil conferir a resposta.

# Erros comuns
Confiar porque o texto está bem escrito. Clareza não é prova; confira fatos, datas e contas em outra fonte.

Pedir que a IA confirme a própria resposta e parar aí. Ela pode repetir o mesmo erro.

# Resumo
Um modelo de linguagem prevê a continuação do texto, token por token. Ele pode inventar com segurança. Pedidos claros e com fonte reduzem o erro, mas não eliminam.

# Exercícios
1. O que um modelo de linguagem é treinado para fazer?
a) Buscar a verdade em um banco de dados
b) Prever a continuação de um texto
c) Copiar páginas da internet
d) Traduzir palavra por palavra

2. O que é uma alucinação, nesse assunto?
a) Uma resposta muito curta
b) Uma informação falsa escrita de forma convincente
c) Uma falha de energia
d) Um texto em outra língua

3. O que é a janela de contexto?
a) A tela em que o texto aparece
b) O máximo de tokens considerado de uma vez
c) O tempo de resposta
d) A lista de assuntos proibidos

4. Qual atitude mais ajuda a descobrir um erro da IA?
a) Ver se o texto está bem escrito
b) Perguntar se ela tem certeza
c) Conferir em outra fonte confiável
d) Pedir um texto mais longo

5. Qual pedido é mais completo?
a) Fale de células
b) Células, por favor
c) Explique mitose para o ensino médio, em cinco passos, usando este texto
d) Escreva muito sobre biologia

# Gabarito
1-b
2-b
3-b
4-c
5-c`]],on=[[`simple-past`,`Simple past`,`# Objetivo
Contar em inglês o que aconteceu e já terminou.

# Explicação
**Simple past** é o tempo verbal usado para ações terminadas em um momento definido do passado. Combina com yesterday, last week, in 2020 e two days ago.

Nos **verbos regulares**, a forma do passado ganha -ed: work, worked. Se já termina em e, ganha só -d: live, lived. Consoante mais y vira -ied: study, studied.

Os **verbos irregulares** têm forma própria, que precisa ser aprendida: go, went; have, had; see, saw; buy, bought; make, made.

Na negativa e na pergunta, quem marca o passado é **did**, e o verbo volta à forma normal. I worked. I did not work. Did you work?

O verbo to be não usa did. As formas são was (I, he, she, it) e were (you, we, they): She was tired. Were they at home?

# Exemplo resolvido
Passe para a negativa e para a pergunta: She went to school yesterday.

1º passo: went é o passado de go. Com did, o verbo volta a go.

2º passo, negativa: She didn't go to school yesterday.

3º passo, pergunta: Did she go to school yesterday?

# Erros comuns
Marcar o passado duas vezes. Did you went? está errado; o certo é Did you go?

Usar did com to be. O certo é Was she happy?, e não Did she was happy?

# Resumo
Ação terminada no passado: verbo com -ed ou forma irregular. Negativa e pergunta: did e verbo na forma normal. To be: was e were.

# Exercícios
1. Complete: They ____ a movie last night.
a) see
b) saw
c) seen
d) seeing

2. Qual é a negativa correta de "I bought a book"?
a) I didn't bought a book
b) I don't bought a book
c) I didn't buy a book
d) I wasn't buy a book

3. Qual é o passado de study?
a) studyed
b) studied
c) studed
d) studying

4. Complete: ____ you at home yesterday?
a) Did
b) Was
c) Were
d) Do

5. Qual pergunta está correta?
a) Did she go to work?
b) Did she went to work?
c) Does she went to work?
d) Was she go to work?

# Gabarito
1-b
2-c
3-b
4-c
5-a`],[`present-perfect`,`Present perfect`,`# Objetivo
Saber quando usar have done em vez de did.

# Explicação
**Present perfect** é o tempo verbal que liga o passado ao presente. A forma é have ou has mais o particípio do verbo: I have finished. She has arrived.

Has vale para he, she e it. Have vale para os outros.

Ele é usado em três situações principais. Na primeira, uma experiência sem dizer quando: I have visited Recife. Na segunda, algo que começou no passado e continua: I have lived here for five years. Na terceira, um fato recente com efeito agora: I have lost my keys.

**For** indica duração: for two hours. **Since** indica o ponto de início: since 2020, since Monday.

Se a frase diz quando aconteceu, e esse momento acabou, use o simple past: I visited Recife in 2022.

# Exemplo resolvido
Complete: I ____ (know) Ana since 2019.

1º passo: since 2019 mostra que começou no passado e ainda vale.

2º passo: isso pede present perfect: have mais particípio.

3º passo: o particípio de know é known. A frase fica: I have known Ana since 2019.

# Erros comuns
Usar o presente simples para algo que dura até hoje. I live here since 2020 está errado; o certo é I have lived here since 2020.

Juntar present perfect com data encerrada. I have seen him yesterday está errado; o certo é I saw him yesterday.

# Resumo
Have ou has mais particípio. Sem momento definido, ou ainda valendo: present perfect. Com momento encerrado: simple past.

# Exercícios
1. Complete: She ____ her homework. Now she can rest.
a) has finished
b) have finished
c) has finish
d) finishing

2. Complete: We have lived here ____ 2018.
a) for
b) since
c) from
d) ago

3. Qual frase está correta?
a) I have seen him yesterday
b) I saw him yesterday
c) I have saw him yesterday
d) I seen him yesterday

4. Complete: They have worked together ____ ten years.
a) since
b) ago
c) for
d) at

5. Qual frase fala de uma experiência, sem dizer quando?
a) I went to Chile in 2021
b) I have been to Chile
c) I am going to Chile
d) I was in Chile last week

# Gabarito
1-a
2-b
3-b
4-c
5-b`]],sn=[[`porcentagem`,`Porcentagem`,`# Objetivo
Calcular porcentagens, aumentos e descontos sem decorar regra solta.

# Explicação
Porcentagem é uma fração com denominador 100. Dizer 25% é o mesmo que dizer 25/100, ou 0,25.

Para achar uma parte, multiplique. 25% de 80 é 0,25 x 80 = 20.

**Fator de aumento** é o número que já dá o valor final. Depois de um aumento de 10%, você tem 100% + 10% = 110% do valor, então multiplica por 1,10. Depois de um desconto de 10%, sobra 100% - 10% = 90%, então multiplica por 0,90.

Mudanças seguidas multiplicam os fatores; as porcentagens não se somam. Subir 10% e depois mais 10% é 1,10 x 1,10 = 1,21, um aumento de 21%, e não de 20%.

Para descobrir quantos por cento uma parte representa, divida a parte pelo total. 12 acertos em 15 questões são 12/15 = 0,80, ou 80%.

# Exemplo resolvido
Um tênis de R$ 200 tem 15% de desconto. Depois, quem paga à vista ganha mais 10%. Quanto fica?

1º passo: o primeiro fator é 100% - 15% = 85%, ou 0,85. O preço vai para 200 x 0,85 = 170.

2º passo: o segundo fator é 0,90. O preço vai para 170 x 0,90 = 153.

O tênis sai por R$ 153. O desconto total foi de 47 em 200, ou 23,5%, e não 25%.

# Erros comuns
Somar descontos seguidos. O segundo desconto é calculado sobre o preço que já baixou.

Desfazer um aumento com a mesma porcentagem. Se 100 sobe 20%, vira 120. Se 120 cai 20%, vira 96, e não 100.

# Resumo
Porcentagem é fração de 100. Para aumentar ou descontar, multiplique pelo fator. Em mudanças seguidas, multiplique os fatores.

# Exercícios
1. Quanto é 30% de 150?
a) 30
b) 45
c) 50
d) 120

2. Um produto de R$ 80 aumentou 5%. Qual é o novo preço?
a) R$ 84
b) R$ 85
c) R$ 120
d) R$ 76

3. Qual fator corresponde a um desconto de 12%?
a) 1,12
b) 0,12
c) 0,88
d) 0,98

4. Um valor sobe 20% e depois cai 20%. O que acontece com ele no fim?
a) Volta ao valor inicial
b) Fica 4% maior
c) Fica 4% menor
d) Fica 40% menor

5. Em 40 questões, uma pessoa acertou 26. Qual foi a porcentagem de acertos?
a) 26%
b) 60%
c) 65%
d) 74%

# Gabarito
1-b
2-a
3-c
4-c
5-c`],[`semelhanca`,`Semelhança de triângulos`,`# Objetivo
Reconhecer triângulos semelhantes e usar a proporção para achar medidas.

# Explicação
**Triângulos semelhantes** são triângulos com a mesma forma: os ângulos são iguais, e os lados correspondentes são proporcionais. Um é uma ampliação do outro.

**Razão de semelhança** é o número pelo qual se multiplicam os lados de um para obter os do outro. Se os lados 3, 4 e 5 viram 6, 8 e 10, a razão é 2.

Basta mostrar que dois ângulos são iguais. Como os ângulos de um triângulo somam 180°, o terceiro também será igual.

O perímetro cresce na mesma razão dos lados. A área cresce na razão ao quadrado: se os lados dobram, a área fica 4 vezes maior.

Uma reta paralela a um dos lados, cortando os outros dois, forma um triângulo menor semelhante ao maior. É a situação mais comum em provas.

# Exemplo resolvido
Os lados de um triângulo medem 4, 6 e 8. Um triângulo semelhante tem o maior lado igual a 20. Qual é o perímetro dele?

1º passo: compare os lados correspondentes. Maior com maior: 20 / 8 = 2,5. Essa é a razão.

2º passo: o perímetro do primeiro é 4 + 6 + 8 = 18.

3º passo: o perímetro segue a mesma razão: 18 x 2,5 = 45.

Conferindo: os lados novos são 10, 15 e 20, que somam 45.

# Erros comuns
Comparar lados que não se correspondem. Compare sempre o lado oposto ao mesmo ângulo, ou maior com maior e menor com menor.

Usar a razão simples na área. Para a área, eleve a razão ao quadrado.

# Resumo
Ângulos iguais, lados proporcionais. Ache a razão com um par de lados conhecido. O perímetro usa a razão; a área usa a razão ao quadrado.

# Exercícios
1. Dois triângulos são semelhantes. Os lados do primeiro são 3, 5 e 6, e o menor lado do segundo é 9. Qual é a razão de semelhança do primeiro para o segundo?
a) 2
b) 3
c) 6
d) 9

2. Os lados de um triângulo medem 5, 7 e 10. Um semelhante a ele tem o maior lado igual a 30. Qual é o perímetro do segundo?
a) 22
b) 42
c) 52
d) 66

3. Para garantir que dois triângulos são semelhantes, basta que tenham:
a) Um lado igual
b) O mesmo perímetro
c) Dois ângulos iguais
d) A mesma área

4. Os lados de um triângulo foram triplicados. O que acontece com a área?
a) Triplica
b) Fica 6 vezes maior
c) Fica 9 vezes maior
d) Não muda

5. Uma pessoa de 1,5 m faz uma sombra de 2 m. No mesmo instante, um poste faz uma sombra de 8 m. Qual é a altura do poste?
a) 4 m
b) 6 m
c) 7,5 m
d) 12 m

# Gabarito
1-b
2-d
3-c
4-c
5-b`],[`equacao-1`,`Equações do 1º grau`,`# Objetivo
Resolver equações do 1º grau e montar a equação de um problema.

# Explicação
**Equação** é uma igualdade com um valor desconhecido, a incógnita. Resolver é achar o número que torna a igualdade verdadeira.

Pense em uma balança: o que você faz de um lado precisa fazer do outro. Se x + 5 = 12, tire 5 dos dois lados e sobra x = 7.

Por isso se diz que um número "passa para o outro lado" com a operação contrária: quem soma passa subtraindo, e quem multiplica passa dividindo. É só um atalho para a ideia da balança.

Quando há parênteses, tire-os primeiro, multiplicando tudo o que está dentro. 3(x - 2) vira 3x - 6.

Quando há frações, multiplique os dois lados pelo denominador. Em x/4 = 3, multiplique por 4 e obtenha x = 12.

# Exemplo resolvido
O triplo de um número, menos 4, é igual ao próprio número mais 10. Que número é esse?

1º passo: chame o número de x e traduza a frase: 3x - 4 = x + 10.

2º passo: junte os termos com x: 3x - x = 10 + 4, ou seja, 2x = 14.

3º passo: divida por 2: x = 7.

Conferindo: 3 x 7 - 4 = 17, e 7 + 10 = 17. Os dois lados são iguais.

# Erros comuns
Esquecer de multiplicar o segundo termo dos parênteses. 2(x + 3) é 2x + 6, e não 2x + 3.

Trocar o sinal de quem está multiplicando. Em -2x = 8, o -2 passa dividindo com o mesmo sinal: x = -4.

# Resumo
Mantenha a balança igual dos dois lados. Tire parênteses e frações, junte os termos com x e isole. No fim, troque x pelo resultado e confira.

# Exercícios
1. Qual é a solução de 2x + 6 = 20?
a) 7
b) 10
c) 13
d) 26

2. Qual é a solução de 5x - 3 = 2x + 9?
a) 2
b) 3
c) 4
d) 6

3. Qual é a solução de 3(x - 1) = 12?
a) 3
b) 4
c) 13/3
d) 5

4. Uma corrida custa R$ 6 fixos mais R$ 2 por quilômetro. Quem pagou R$ 30 andou quantos quilômetros?
a) 12
b) 15
c) 18
d) 24

5. A soma de três números inteiros seguidos é 48. Qual é o menor deles?
a) 14
b) 15
c) 16
d) 17

# Gabarito
1-a
2-c
3-d
4-a
5-b`],[`equacao-2`,`Equações do 2º grau`,`# Objetivo
Achar as raízes de uma equação do 2º grau pela fórmula ou por soma e produto.

# Explicação
**Equação do 2º grau** é a que pode ser escrita como ax² + bx + c = 0, com a diferente de zero. Os números a, b e c são os coeficientes.

**Raiz** é um valor de x que torna a igualdade verdadeira. Uma equação do 2º grau tem no máximo duas raízes reais.

**Discriminante** é o número D = b² - 4ac. Se D é positivo, há duas raízes reais diferentes. Se D é zero, há uma só. Se D é negativo, não há raiz real.

A fórmula é x = (-b + raiz de D) / 2a para uma raiz e x = (-b - raiz de D) / 2a para a outra.

Quando a = 1, há um caminho rápido: as raízes somam -b e, multiplicadas, dão c. Em x² - 5x + 6 = 0, dois números que somam 5 e multiplicam 6 são 2 e 3.

# Exemplo resolvido
Resolva 2x² - 3x - 5 = 0.

1º passo: a = 2, b = -3 e c = -5.

2º passo: D = (-3)² - 4 x 2 x (-5) = 9 + 40 = 49. A raiz de 49 é 7.

3º passo: x = (3 + 7) / 4 = 2,5 e x = (3 - 7) / 4 = -1.

Conferindo com x = -1: 2 x 1 + 3 - 5 = 0. Está certo.

# Erros comuns
Errar o sinal de b ao quadrado. (-3)² é 9, sempre positivo.

Dividir por x para simplificar. Em x² = 4x, dividir por x faz perder a raiz zero. O certo é x² - 4x = 0, que dá x(x - 4) = 0, com raízes 0 e 4.

# Resumo
Deixe tudo de um lado, igual a zero. Calcule D = b² - 4ac e olhe o sinal. Use a fórmula ou, com a = 1, soma e produto.

# Exercícios
1. Quais são as raízes de x² - 7x + 10 = 0?
a) 1 e 10
b) 2 e 5
c) -2 e -5
d) 3 e 4

2. Qual é o discriminante de x² + 4x + 1 = 0?
a) 0
b) 8
c) 12
d) 20

3. Quantas raízes reais tem x² + 2x + 5 = 0?
a) Nenhuma
b) Uma
c) Duas
d) Infinitas

4. Quais são as raízes de x² = 9x?
a) Só 9
b) 3 e -3
c) 9 e -9
d) 0 e 9

5. Um terreno retangular tem 40 m² de área, e o comprimento tem 3 m a mais que a largura. Qual é a largura?
a) 4 m
b) 5 m
c) 8 m
d) 10 m

# Gabarito
1-b
2-c
3-a
4-d
5-b`],[`funcao-afim`,`Função afim`,`# Objetivo
Reconhecer uma função afim, montar sua fórmula e ler o gráfico.

# Explicação
**Função** é uma regra que liga cada valor de entrada a um único valor de saída. Na notação f(x), x é a entrada e f(x) é a saída.

**Função afim** é a que tem a forma f(x) = ax + b. O gráfico dela é uma reta.

O número a é a taxa de variação: quanto f(x) muda quando x aumenta 1. Se a é positivo, a reta sobe. Se a é negativo, a reta desce.

O número b é o valor inicial: o resultado quando x = 0. É onde a reta corta o eixo vertical.

Para achar a a partir de dois pontos, divida a variação de y pela variação de x. Entre (1, 5) e (3, 11), a = (11 - 5) / (3 - 1) = 3.

O zero da função é o x em que f(x) = 0, ou seja, onde a reta corta o eixo horizontal.

# Exemplo resolvido
Uma gráfica cobra R$ 20 para preparar o arquivo e R$ 0,50 por página. Quantas páginas dá para imprimir com R$ 95?

1º passo: o valor inicial é 20 e a taxa é 0,50. A função é f(x) = 0,50x + 20.

2º passo: faça f(x) = 95: 0,50x + 20 = 95, então 0,50x = 75.

3º passo: divida: x = 75 / 0,50 = 150.

Dá para imprimir 150 páginas.

# Erros comuns
Trocar a e b. O valor fixo é b; o que se repete a cada unidade é a.

Achar a dividindo y por x de um ponto só. Isso só funciona quando b = 0. Use dois pontos.

# Resumo
f(x) = ax + b tem gráfico em reta. O a diz quanto muda a cada unidade, e o b é o valor em x = 0. Com dois pontos, você acha a, e depois b.

# Exercícios
1. Em f(x) = 3x - 7, quanto vale f(4)?
a) 5
b) 12
c) 19
d) -5

2. Qual é o zero de f(x) = 2x - 10?
a) -10
b) -5
c) 5
d) 8

3. Uma reta passa por (0, 4) e (2, 10). Qual é a função?
a) f(x) = 4x + 3
b) f(x) = 5x + 4
c) f(x) = 6x + 4
d) f(x) = 3x + 4

4. O gráfico de f(x) = -2x + 5:
a) Sobe e corta o eixo vertical em 5
b) Desce e corta o eixo vertical em 5
c) Desce e corta o eixo vertical em -2
d) Sobe e corta o eixo vertical em -2

5. Um tanque com 300 litros perde 12 litros por hora. Depois de quantas horas ele esvazia?
a) 20
b) 24
c) 25
d) 30

# Gabarito
1-a
2-c
3-d
4-b
5-c`]],cn=[[`condicoes`,`Variáveis e condições`,`# Objetivo
Guardar valores em variáveis e fazer o programa escolher um caminho.

# Explicação
**Variável** é um nome que aponta para um valor guardado na memória. Em Python, escreve-se nota = 7. O sinal = quer dizer "guarde", e não "é igual a".

Todo valor tem um **tipo**. Os mais comuns são int (inteiro, como 7), float (com casas decimais, como 7.5), str (texto, como "Ana") e bool (True ou False).

**Condição** é uma expressão que resulta em True ou False. As comparações são == (igual), != (diferente), <, >, <= e >=.

O if executa um bloco só quando a condição é verdadeira. O elif testa outra condição se as anteriores falharam, e o else cobre o resto. Só um dos blocos é executado.

O recuo, os espaços no começo da linha, mostra o que está dentro do bloco.

# Exemplo resolvido
Mostrar a situação de um aluno pela nota.

\`\`\`
nota = 6.5
if nota >= 7:
    print("Aprovado")
elif nota >= 5:
    print("Recuperação")
else:
    print("Reprovado")
\`\`\`

1º passo: 6.5 >= 7 é False, então o primeiro bloco é pulado.

2º passo: 6.5 >= 5 é True. O programa mostra Recuperação e ignora o else.

# Erros comuns
Trocar = por ==. O primeiro guarda; o segundo compara.

Colocar as condições na ordem errada. Se nota >= 5 viesse primeiro, uma nota 9 mostraria Recuperação, porque a primeira condição verdadeira vence.

# Resumo
Variável guarda um valor. Condição dá True ou False. No if, elif e else, só o primeiro bloco verdadeiro é executado.

# Exercícios
1. Em Python, o que x = 5 faz?
a) Pergunta se x é igual a 5
b) Guarda 5 em x
c) Soma 5 a x
d) Mostra 5 na tela

2. Qual é o tipo de "10", entre aspas?
a) int
b) float
c) str
d) bool

3. Se idade vale 16, qual é o resultado de idade >= 18?
a) True
b) False
c) 16
d) Um erro

4. Com nota = 8, o que aparece? if nota >= 5 mostra A; elif nota >= 7 mostra B; else mostra C.
a) A
b) B
c) A e B
d) C

5. Qual operador compara se dois valores são iguais?
a) =
b) ==
c) !=
d) >=

# Gabarito
1-b
2-c
3-b
4-a
5-b`],[`lacos`,`Laços de repetição`,`# Objetivo
Repetir tarefas com for e while sem copiar código.

# Explicação
**Laço** é um comando que repete um bloco de código.

O **for** percorre uma sequência, um item por vez. Serve quando você sabe o que vai percorrer. O range(5) gera 0, 1, 2, 3 e 4: começa em 0 e para antes do 5.

O **while** repete enquanto uma condição for verdadeira. Serve quando você não sabe quantas vezes vai repetir.

**Acumulador** é uma variável criada antes do laço e atualizada dentro dele. É assim que se soma uma lista ou se conta algo.

O break sai do laço na hora. O continue pula para a próxima repetição.

# Exemplo resolvido
Somar os números de 1 a 4.

\`\`\`
total = 0
for n in range(1, 5):
    total = total + n
print(total)
\`\`\`

1º passo: total começa em 0, e n vai de 1 a 4, porque o 5 fica de fora.

2º passo: total passa por 1, 3, 6 e 10.

3º passo: o print está fora do laço, então mostra só o resultado final: 10.

# Erros comuns
Esquecer de mudar a variável do while. A condição nunca fica falsa, e o programa não para.

Contar errado o range. O número final nunca entra.

# Resumo
For para percorrer; while para repetir até uma condição mudar. Crie o acumulador antes do laço. O fim do range não entra.

# Exercícios
1. Quais números range(3) gera?
a) 1, 2, 3
b) 0, 1, 2
c) 0, 1, 2, 3
d) Só o 3

2. Quando o while é a melhor escolha?
a) Para percorrer uma lista inteira
b) Quando não se sabe quantas repetições serão necessárias
c) Quando nada se repete
d) Para guardar um texto

3. Com total = 0, o que vale total depois de somar cada n de range(1, 4)?
a) 3
b) 4
c) 6
d) 10

4. O que o break faz?
a) Pula para a próxima repetição
b) Sai do laço
c) Reinicia o laço
d) Encerra o computador

5. x = 3, e o laço é while x > 0, sem mudar x lá dentro. O que acontece?
a) Repete 3 vezes
b) Não repete nenhuma vez
c) Repete sem parar
d) Repete uma vez

# Gabarito
1-b
2-b
3-c
4-b
5-c`]],ln=`Apostila que vem com o app, escrita pelo Claude, uma IA da Anthropic, em dezembro de 2026. Nenhum professor revisou: se algo parecer estranho, confira com o livro.`,A=e=>e.normalize(`NFD`).replace(/\p{M}/gu,``).toLowerCase().trim(),j=[[[`biologia`],st],[[`fisica`],ct],[[`geografia`],lt],[[`historia`,`historia do brasil`],ut],[[`portugues`,`lingua portuguesa`,`gramatica`],dt],[[`quimica`],en],[[`redacao`],tn],[[`matematica`],sn],[[`economia`,`educacao financeira`],nn],[[`ingles`,`lingua inglesa`],on],[[`frances`,`lingua francesa`],rn],[[`programacao`,`computacao`,`informatica`],cn],[[`inteligencia artificial`,`ia`],an]],un=e=>(j.find(([t])=>t.includes(A(e)))?.[1]??[]).map(([e,t,n])=>({key:e,topic:t,text:n}));j.flatMap(([,e])=>e.map(([e,t,n])=>({key:e,topic:t,text:n})));var M=[[`Matemática`,[`matematica`],`Operações com frações e decimais|Potências e raízes|Razão, proporção e regra de três|Porcentagem|Equações do 1º grau|Equações do 2º grau|Sistemas de equações|Conjuntos e intervalos|Função afim|Função quadrática|Função exponencial|Logaritmos|Juros simples e compostos|Média, mediana e moda|Leitura de gráficos e tabelas|Semelhança de triângulos|Análise combinatória|Probabilidade|Ângulos e triângulos|Teorema de Pitágoras|Trigonometria no triângulo retângulo|Áreas de figuras planas|Volumes de sólidos|Progressão aritmética|Progressão geométrica|Geometria analítica: ponto e reta|Matrizes e determinantes`],[`Português`,[`portugues`,`lingua portuguesa`,`gramatica`],`Classes de palavras|Acentuação e ortografia|Pontuação|Sujeito e predicado|Complementos verbais e nominais|Concordância verbal e nominal|Regência e crase|Período composto por coordenação|Período composto por subordinação|Coesão e coerência|Conectivos|Interpretação de texto|Gêneros e tipos textuais|Figuras de linguagem|Variação linguística|Funções da linguagem`],[`Redação`,[`redacao`],`Estrutura do texto dissertativo-argumentativo|Leitura da proposta e dos textos de apoio|Tese|Introdução|Parágrafo de desenvolvimento|Tipos de argumento|Repertório sociocultural|Conectivos entre parágrafos|Conclusão com proposta de intervenção|Erros de gramática mais comuns na redação|Revisão do próprio texto`],[`Literatura`,[`literatura`],`Gêneros literários|Quinhentismo|Barroco|Arcadismo|Romantismo|Realismo e Naturalismo|Parnasianismo e Simbolismo|Pré-Modernismo|Semana de Arte Moderna e primeira fase do Modernismo|Segunda fase do Modernismo|Terceira fase do Modernismo|Literatura contemporânea`],[`Física`,[`fisica`],`Unidades de medida e notação científica|Velocidade média e movimento uniforme|Movimento uniformemente variado|Queda livre e lançamentos|Vetores|Leis de Newton|Atrito e plano inclinado|Trabalho e energia|Potência|Impulso e quantidade de movimento|Gravitação|Pressão e hidrostática|Temperatura e escalas|Calor e mudanças de estado|Leis da Termodinâmica|Reflexão e espelhos|Refração e lentes|Ondas e som|Carga elétrica e lei de Coulomb|Corrente elétrica e lei de Ohm|Circuitos elétricos|Magnetismo e indução`],[`Química`,[`quimica`],`Matéria, substâncias e misturas|Separação de misturas|Modelos atômicos|Tabela periódica|Ligações químicas|Forças intermoleculares|Ácidos, bases, sais e óxidos|Balanceamento de reações|Mol e massa molar|Estequiometria|Gases|Soluções e concentração|Termoquímica|Velocidade das reações|Equilíbrio químico|pH|Oxirredução e pilhas|Eletrólise|Cadeias carbônicas e hidrocarbonetos|Funções orgânicas|Isomeria|Reações orgânicas e polímeros`],[`Biologia`,[`biologia`],`Características dos seres vivos|Água, carboidratos, lipídios e proteínas|Célula: membrana e organelas|Fotossíntese e respiração celular|DNA, RNA e síntese de proteínas|Mitose e meiose|Leis de Mendel|Grupos sanguíneos e herança ligada ao sexo|Biotecnologia|Evolução|Vírus e bactérias|Protozoários e fungos|Grupos de animais|Grupos de plantas|Digestão e nutrição|Circulação e respiração|Sistema nervoso e hormônios|Sistema imunológico e vacinas|Cadeias alimentares e fluxo de energia|Ciclos da matéria|Relações entre os seres vivos|Biomas brasileiros|Problemas ambientais`],[`História`,[`historia`],`Grécia Antiga|Roma Antiga|Idade Média e feudalismo|Renascimento e Reformas religiosas|Expansão marítima|Povos indígenas e chegada dos portugueses|Brasil Colônia: açúcar e escravidão|Brasil Colônia: mineração e revoltas|Iluminismo|Revolução Francesa|Revolução Industrial|Independência do Brasil|Primeiro Reinado e Regência|Segundo Reinado|Abolição da escravidão|Proclamação da República|República Velha|Primeira Guerra Mundial|Revolução Russa|Crise de 1929|Nazismo e fascismo|Segunda Guerra Mundial|Era Vargas|Guerra Fria|República de 1946 a 1964|Ditadura militar no Brasil|Redemocratização e Constituição de 1988|Descolonização da África e da Ásia`],[`Geografia`,[`geografia`],`Coordenadas geográficas e fusos horários|Mapas, escalas e projeções|Estrutura da Terra e placas tectônicas|Relevo e solos|Clima|Vegetação e biomas|Bacias hidrográficas e água|População e migrações|Urbanização|Agropecuária e questão agrária|Indústria|Fontes de energia|Transportes e comércio|Globalização e blocos econômicos|Regiões do Brasil|Geopolítica e conflitos atuais|Problemas ambientais e mudanças climáticas`],[`Filosofia`,[`filosofia`],`O que é Filosofia e a passagem do mito à razão|Pré-socráticos|Sócrates e os sofistas|Platão|Aristóteles|Filosofia medieval|Racionalismo e empirismo|Contrato social: Hobbes, Locke e Rousseau|Kant|Hegel e Marx|Nietzsche|Existencialismo|Ética|Escola de Frankfurt|Filosofia política contemporânea`],[`Sociologia`,[`sociologia`],`O que é Sociologia|Durkheim e o fato social|Weber e a ação social|Marx e as classes sociais|Cultura e diversidade|Socialização e instituições sociais|Trabalho e sociedade|Desigualdade e estratificação social|Estado, poder e democracia|Cidadania e direitos|Movimentos sociais|Indústria cultural e meios de comunicação|Formação da sociedade brasileira`],[`Inglês`,[`ingles`,`lingua inglesa`],`Verbo to be|Artigos e plural|Pronomes pessoais e possessivos|Simple present|Present continuous|There is e there are|Perguntas com wh-|Preposições de tempo e lugar|Simple past|Verbos irregulares|Past continuous|Futuro com will e going to|Comparativos e superlativos|Modal verbs|Present perfect|Condicionais|Voz passiva|Phrasal verbs comuns|Falsos cognatos|Leitura de textos em inglês`],[`Espanhol`,[`espanhol`,`lingua espanhola`],`Alfabeto e pronúncia|Cumprimentos e apresentação|Artigos e o neutro lo|Verbos ser e estar|Presente do indicativo|Números, horas e datas|Verbo gustar|Possessivos e demonstrativos|Verbos irregulares no presente|Pretérito perfeito e indefinido|Pretérito imperfeito|Futuro com ir a|Pronomes complemento|Falsos cognatos|Subjuntivo presente|Leitura de textos em espanhol`],[`Francês`,[`frances`,`lingua francesa`],`Cumprimentos e apresentação|O verbo être|Avoir, idade e artigos|Verbos em -er e negação|Fazer perguntas|Le, la, les e contrações|Números e horas|Possessivos e família|Aller e futuro próximo|Comidas e artigos partitivos|Pedir informações na rua|Verbos em -ir e -re|Passé composé com avoir|Passé composé com être|Imparfait|Pronomes complemento|Compras e restaurante|Futuro simples`],[`Programação`,[`programacao`,`computacao`,`informatica`],`O que é um algoritmo|Variáveis e tipos de dados|Entrada e saída|Operadores|Condições com if e else|Repetição com while|Repetição com for|Listas|Textos|Funções|Dicionários|Leitura e correção de erros|Arquivos|Busca e ordenação|Recursão|Classes e objetos|Controle de versão com Git|Primeiro projeto completo`],[`Economia`,[`economia`,`educacao financeira`],`Orçamento pessoal|Escassez e custo de oportunidade|Oferta e demanda|Inflação|Juros simples e compostos|Crédito e dívidas|Reserva de emergência|Renda fixa: como funciona|Ações: o que são|Risco e diversificação|Impostos|PIB|Taxa Selic e Banco Central|Câmbio|Estruturas de mercado|Políticas fiscal e monetária`],[`Inteligência Artificial`,[`inteligencia artificial`,`ia`],`O que é inteligência artificial|Dados: coleta e qualidade|Aprendizado supervisionado|Treino, validação e teste|Regressão linear|Classificação|Árvores de decisão|Sobreajuste|Aprendizado não supervisionado|Redes neurais|Como uma rede aprende|Modelos de linguagem|Como escrever bons pedidos à IA|Erros e alucinações|Vieses e ética`]],dn=e=>M.find(([,t])=>t.includes(A(e)))?.[0]??null,er=e=>M.find(([,t])=>t.includes(A(e)))?.[2].split(`|`)??[],tr=M.map(([e,,t])=>({label:e,topics:t.split(`|`)})),nr=new Set(`a o as os e em de da do das dos no na nos nas ao aos com para por que um uma entre como sobre`.split(` `)),rr=e=>new Set(A(e).split(/[^\p{L}\d]+/u).filter(e=>e&&!nr.has(e)));async function ir(e,t){let n=dn(e);if(!n)return null;let{NOTES:r}=await o(async()=>{let{NOTES:e}=await import(`./notes-BPCw6M_e.js`);return{NOTES:e}},[]),i=r[n]??[],a=rr(t),s=i.filter(([e])=>{let t=rr(e);return a.size>0&&(a.isSubsetOf(t)||t.size>1&&t.isSubsetOf(a))}),c=i.find(([e])=>A(e)===A(t))??(s.length===1?s[0]:void 0);return c?{topic:c[0],facts:c[1],example:c[2],mistake:c[3]}:null}var N=`Você é um professor do ensino médio brasileiro. Escreva em português correto, com frases curtas e simples. Só afirme o que tem certeza; não invente datas, números, nomes nem fontes. Escreva fórmulas em texto comum, como J = C x i x t, sem LaTeX.`,P=n().trim().min(1),ar=c({objetivo:P.max(250),explicacao:P.max(1800),exemplo:P.max(700),erros_comuns:P.max(500),resumo:P.max(400)}),F=n().max(500),or=c({parte1:F,parte2:F,parte3:F}),ee=c({questoes:s(c({pergunta:P,certa:P,erradas:s(P).length(3)})).min(4).max(6)}),I=[`a`,`b`,`c`,`d`],cr=c({letra:d([...I,`e`])}),lr=c({explicacao:P,exemplo:P,pergunta:P}),L=(e,t=tt())=>n=>et({db:e,accountId:de,models:ot(),clients:t,clearance:null},n),R=e=>e.replace(/\s+/g,` `).trim(),z=e=>/^[^]*[.?!…](?=["”’)]?(?:\s|$))["”’)]?/.exec(e.trim())?.[0]??``,B=e=>R(e).toLocaleLowerCase(`pt-BR`).replace(/[.;]$/,``);function ur(e,t,n=4e3){let r=B(t).split(/[^\p{L}\d]+/u).filter(e=>e.length>3).map(e=>e.slice(0,6)),i=e.split(/\n{2,}/).map(e=>e.trim()).filter(Boolean),a=i.filter(e=>r.some(t=>e.toLocaleLowerCase(`pt-BR`).includes(t))),o=``;for(let e of a.length?a:i){if(o.length+e.length>n){o||=e.slice(0,n);break}o+=`${e}

`}return o.trim()}async function dr(e,t,n){n(`Criando os exercícios`);let{questoes:r}=await e({task:`exercises`,instructions:N,schema:ee,maxOutputTokens:800,input:`Texto da aula:
${t}

Crie 4 questões que se respondem só com este texto, cada uma sobre um ponto diferente. Em cada uma: a pergunta, a resposta certa e 3 respostas erradas, diferentes entre si e claramente falsas.`}),i=r.flatMap(({pergunta:e,certa:t,erradas:n},r)=>{let i=[t,...n].map(R);if(new Set(i.map(B)).size<4||i.some(e=>e.length>300))return[];let a=nt(i,r+1+e.length);return[{statement:R(e),options:a,answer:a.indexOf(R(t))}]}).filter((e,t,n)=>n.findIndex(t=>B(t.statement)===B(e.statement))===t),a=[];for(let[r,o]of i.entries()){n(`Conferindo o exercício ${r+1} de ${i.length}`);let{letra:s}=await e({task:`exercises`,instructions:`Responda à questão usando só o texto. Faça as contas com cuidado. Devolva a letra da alternativa certa.`,schema:cr,maxOutputTokens:30,input:`Texto:
${t}

Questão: ${o.statement}
${o.options.map((e,t)=>`${I[t]}) ${e}`).join(`
`)}
e) Nenhuma das outras está certa.`});s===I[o.answer]&&a.push(o)}return a}var ei=e=>e.length===0?``:`

# Exercícios
${e.map((e,t)=>`${t+1}. ${e.statement}
${e.options.map((e,t)=>`${I[t]}) ${e}`).join(`
`)}`).join(`

`)}

# Gabarito
${e.map((e,t)=>`${t+1}-${I[e.answer]}`).join(`
`)}`,ti=new Set([`Inglês`,`Espanhol`,`Francês`]),V=e=>new Set((e.toLocaleLowerCase(`pt-BR`).match(/\p{L}{6,}/gu)??[]).map(e=>e.slice(0,6))),ni=(e,t)=>{let n=V(e);return n.intersection(V(t)).size>=n.size*.6},H=e=>e.match(/\d+(?:[.,]\d+)*/g)??[];async function ri(e,t,n){let r=`${n.facts}
Exemplo: ${n.example}
Erro comum: ${n.mistake}`,i=n.facts.split(/(?<=[.?!]) (?=[\p{Lu}\d"¿])/u),a=i.map(e=>`- ${e}`).join(`
`),o=(e,t=``)=>`# Objetivo
Entender o essencial de ${n.topic}, com um exemplo e o engano mais comum.

# Explicação
${e}

# Exemplo resolvido
${n.example}

# Erros comuns
${n.mistake}${t}`;if(ti.has(dn(t)??``))return{base:r,explained:!1,body:o(a)};let s=e=>Math.round(e*i.length/3),c=[0,1,2].map(e=>i.slice(s(e),s(e+1)).join(` `)),l=await e({task:`lesson`,instructions:N,schema:or,maxOutputTokens:700,input:`Matéria: ${t}
Assunto: ${n.topic}

${c.map((e,t)=>`Parte ${t+1}: ${e}`).join(`
`)}

Reescreva cada parte como você falaria para um aluno que está vendo isso pela primeira vez. Diga a mesma coisa com palavras mais fáceis, sem mudar o sentido. Mantenha os termos da matéria e não acrescente nenhuma informação nova.`}),u=new Set(H(r)),d=[l.parte1,l.parte2,l.parte3].map(e=>z(R(e))).map((e,t)=>e&&c[t]&&ni(c[t],e)&&H(e).every(e=>e.length===1||u.has(e))?e:``);return{base:r,explained:d.some(Boolean),body:o(d.map((e,t)=>e||c[t]).filter(Boolean).join(`

`),`${d.some(Boolean)?`

# Resumo
${a}`:``}`)}}async function ii(e,{subject:t,topic:n,source:r,previous:i=null},a){a(`Escrevendo a explicação`);let o=r||i?null:await ir(t,n),s=async(t,n,r=!0)=>{let i=await dr(e,n,a).catch(e=>(console.error(e),[]));return{text:t+ei(i),questions:i.length,grounded:o!==null,explained:r}};if(o){let{body:n,base:r,explained:i}=await ri(e,t,o);return s(n,r,i)}let c=await e({task:`lesson`,instructions:N,schema:ar,maxOutputTokens:1200,input:`${r?`Material do estudante:
${ur(r.text,n)}

Use só o que está no material.
`:``}${i?`O estudante já estudou “${i.title}”:
${i.text.slice(0,2500)}

Escreva a parte seguinte. Não repita essas explicações: use o que ele já sabe e ensine só coisas novas, um pouco mais difíceis.
`:``}Escreva uma apostila curta.
Matéria: ${t}
Assunto: ${n}

objetivo: uma frase. explicacao: três ou quatro parágrafos, do simples ao difícil, definindo cada termo novo. exemplo: um caso com todos os passos. erros_comuns: dois enganos e como evitar. resumo: três frases.`});return s(`# Objetivo
${c.objetivo}

# Explicação
${z(c.explicacao)||c.explicacao}

# Exemplo resolvido
${c.exemplo}

# Erros comuns
${c.erros_comuns}

# Resumo
${c.resumo}`,`${c.explicacao}
${c.exemplo}`)}async function ai(e,{subject:t,goal:n,level:r,known:a}){let o=new Set(a.map(v)),l=er(t).filter(e=>!o.has(v(e))),u=l.length>=3,f=u?d(l):P.max(120),{assuntos:p}=await e({task:`lesson`,instructions:`Você é um professor brasileiro. Escreva em português correto e simples.`,schema:c({assuntos:s(f).min(3).max(8)}),maxOutputTokens:350,input:`Matéria: ${t}
Objetivo do estudante: ${n||`aprender a matéria`}
Nível atual: ${se[r]}

${u?`Assuntos da matéria:
${l.map(e=>`- ${e}`).join(`
`)}

Escolha da lista só os assuntos que mais ajudam neste objetivo, de 3 a 8. Deixe de fora o que não tem a ver com ele. Não repita.`:`Monte o sumário de um curso de 8 aulas, da mais fácil à mais difícil. Cada aula tem um nome curto que diz exatamente o que se aprende nela, e é diferente das outras.
Exemplo para Culinária: Medir os ingredientes; Cortar legumes; Cozinhar arroz; Fazer um molho de tomate; Assar um frango.`}`}),m=p.map(e=>R(e).slice(0,100)).filter(e=>e.length>=2&&o.size!==o.add(v(e)).size);if(m.length===0)throw new i(`A IA não achou assuntos novos para esta matéria. Mude o objetivo ou escreva os assuntos você.`);return u?l.filter(e=>m.includes(e)):m}async function oi(e,{subject:t,quote:n,around:r}){let i=await e({task:`lesson`,instructions:N,schema:lr,maxOutputTokens:350,input:`Matéria: ${t}
Texto que o estudante está lendo:
${r.slice(0,2500)}

Ele não entendeu este trecho: "${n}"

explicacao: explique o trecho com palavras simples, em até quatro frases. exemplo: um exemplo do dia a dia. pergunta: uma pergunta curta para ele ver se entendeu.`});return`${i.explicacao}

Exemplo: ${i.exemplo}

Para pensar: ${i.pergunta}`}var si=globalThis,U=si.travessiaJobs??=new Map,W=(e,t)=>{let n=U.get(t);return n?.studentId===e?n:void 0},ci=(e,t)=>[...U.values()].find(n=>n.studentId===e&&n.kind===t&&n.state===`running`);function G(e,t,n,r=`handout`){if(U.has(t))return U.get(t);if([...U.values()].some(e=>e.state===`running`))throw new i(`A IA já está escrevendo outra coisa. Espere terminar ou cancele.`);for(let e of[...U.values()].filter(e=>Date.now()-e.startedAt>36e5))U.delete(e.id);let a={kind:r,id:t,studentId:e,step:`Abrindo a IA`,state:`running`,message:``,startedAt:Date.now()};return U.set(t,a),T(),n(e=>{if(a.state!==`running`)throw new i(`Cancelado.`);a.step=e},()=>a.state!==`running`).then(async e=>{await l().save(),a.state===`running`&&Object.assign(a,e,{state:`done`})},e=>{a.state===`running`&&(e instanceof i||console.error(e),Object.assign(a,{state:`failed`,message:T()??(e instanceof i?e.message:`A IA não terminou. Tente de novo.`)}))}),a}async function li(e,t,n){let r=(await x(e,t)).find(e=>!e.archivedAt&&y(e.name,n));return r?(await _(e,t)).filter(e=>e.subjectId===r.id).map(e=>e.title):[]}async function ui(e,t,{subject:n,level:r,titles:o}){return e.transaction(async e=>{await a(e,t);let s=(await x(e,t)).filter(e=>y(e.name,n)),c=s.find(e=>!e.archivedAt)??s[0],l=c?await b(e,t,c.id):await oe(e,t,{name:n,level:r,category:ie(n)??``,purpose:``,description:``,importance:2,difficulty:2}),u=new Set((await _(e,t)).filter(e=>e.subjectId===l.id).map(e=>v(e.title))),d=o.filter(e=>u.size!==u.add(v(e)).size);if(d.length===0)throw new i(`Todos estes assuntos já estão em ${l.name}.`,`titles`);return await ae(e,t,{subjectId:l.id,parentId:null,titles:d,estimatedMinutes:100}),{subjectId:l.id,added:d.length}})}var K=e(`Item inválido. Atualize a página.`),q=t([h(``).transform(()=>null),K]).nullable().default(null),J={sessionId:q,subjectId:q},Y=e=>e.sessionId!==null||e.subjectId!==null,X={error:`Escolha a matéria.`,path:[`subjectId`]},di=c({id:K,...J,topic:n(`Escreva o assunto.`).trim().min(2,`Escreva pelo menos 2 letras.`).max(100,`Use até 100 caracteres.`).refine(e=>S.shape.titles.safeParse(e).success,`Escreva um assunto só.`),text:n(`Cole a apostila.`).max(5e5,`O texto é grande demais. Divida em duas apostilas.`).refine(e=>e.trim().length>0,`Cole a apostila aqui.`),confirmed:n().default(``)}),ea=di.refine(Y,X),ta=di.shape.topic,na=c({id:K,...J,topic:ta,basis:n().default(``).transform((e,t)=>{if(!e)return null;let n=e.startsWith(`depois:`),r=K.safeParse(n?e.slice(7):e);return r.success?{materialId:r.data,follows:n}:(t.addIssue({code:`custom`,message:`Escolha um material da lista.`}),g)})}).refine(Y,X),{name:ra,level:ia}=ce.shape,aa=c({id:K,subject:ra,level:ia,goal:n().trim().max(200,`Use até 200 caracteres.`).default(``)}),oa=c({subject:ra,level:ia,titles:n(`Escreva os assuntos.`).max(2e4).transform(e=>e.split(`
`).map(e=>e.replace(/^\s*(?:[-*•–]|\d{1,2}[.)-])\s+/,``).replace(/\*\*|__|`/g,``).trim()).filter(Boolean).join(`
`)).pipe(S.shape.titles)}),sa=c({id:K,materialId:K,sectionId:K,quote:n().trim().min(1,`Selecione um trecho.`).max(1e3,`Escolha um trecho de até 1000 caracteres.`)}),ca=c({id:K,...J,key:n().max(60)}).refine(Y,X),la=c({id:K}),Z=(e,t)=>e?`/estudar/${e}?material=${t}`:`/biblioteca/${t}`;async function ua(e,t,{sessionId:n,subjectId:r}){if(!n)return(await b(e,t,r)).name;let a=await it(e,t,n);if(!a||a.archivedAt)throw new i(`Esta sessão não existe mais. Volte ao Início.`);return a.subject}var da=async e=>u(ea,Object.fromEntries(e),async(e,t,n)=>({message:`Apostila salva.`,href:Z(n.sessionId,await E(e,t,n))})),eo=async e=>u(aa,Object.fromEntries(e),async(e,t,{id:n,subject:r,goal:i,level:a})=>{let o=await li(e,t,r);return G(t,n,async t=>(t(`Escolhendo os assuntos`),{message:`Confira a lista antes de salvar.`,text:(await ai(L(e),{subject:r,goal:i,level:a,known:o})).join(`
`)}),`plan`),`Pedido aceito.`}),to=async e=>u(oa,Object.fromEntries(e),async(e,t,n)=>({message:`Plano salvo.`,href:`/ia?materia=${(await ui(e,t,n)).subjectId}`})),no=async e=>u(na,Object.fromEntries(e),async(e,t,{id:n,sessionId:r,subjectId:a,topic:o,basis:s})=>{let c=await ua(e,t,{sessionId:r,subjectId:a}),l=s?await C(e,t,s.materialId):void 0;if(s&&(!l||l.trashedAt))throw new i(`Este material não está mais na Biblioteca. Escolha outro.`);let u=l?{title:l.title,text:l.sections.filter(e=>!rt(e.title)).map(e=>w(e.content).text).join(`

`)}:null,[d,f]=s?.follows?[null,u]:[u,null];return G(t,n,async(s,l)=>{let{text:u,questions:p,grounded:m,explained:h}=await ii(L(e),{subject:c,topic:o,source:d,previous:f},s);if(l())throw new i(`Cancelado.`);let g=d?`Rascunho escrito pela IA deste navegador a partir de “${d.title.slice(0,120)}”. Pode ter erros: compare com o material.`:f?`Rascunho escrito pela IA deste navegador para continuar “${f.title.slice(0,120)}”. Ela é pequena e erra: confira com o livro antes de decorar.`:m?`${h?`Explicação e exercícios escritos`:`Exercícios escritos`} pela IA deste navegador, que é pequena e pode errar. ${h?`O exemplo, os erros comuns e o resumo`:`A explicação, o exemplo e os erros comuns`} vêm das notas do app, escritas pelo Claude, uma IA da Anthropic, sem revisão de professor. ${h?`Se a explicação e o resumo discordarem, siga o resumo e confira no livro.`:`Na dúvida, confira no livro.`}`:`Rascunho escrito pela IA deste navegador, sem material de base. Ela é pequena e erra fatos e datas: confira com o livro antes de decorar.`;return await E(e,t,{id:n,sessionId:r,subjectId:a,topic:o,text:u,confirmed:``},g),{href:Z(r,n),message:p===0?`Apostila pronta. Nenhum exercício passou na conferência, então ela veio sem eles.`:`Apostila pronta, com ${p===1?`1 exercício conferido`:`${p} exercícios conferidos`}.`}}),`Pedido aceito.`}),ro=async e=>u(sa,e,async(e,t,{id:n,materialId:r,sectionId:a,quote:o})=>{let s=await C(e,t,r),c=s?.sections.find(e=>e.id===a);if(!s||!c)throw new i(`O texto mudou. Atualize a página e selecione de novo.`);let l=w(c.content).text,u=Math.max(0,l.replace(/\s+/g,` `).indexOf(o.replace(/\s+/g,` `)));return G(t,n,async()=>({message:``,text:await oi(L(e),{subject:s.subject,quote:o,around:l.replace(/\s+/g,` `).slice(Math.max(0,u-1e3),u+o.length+1e3)})}),`explain`),`Pedido aceito.`}),io=async e=>u(la,{id:e},async(e,t,n)=>(function(e,t){let n=W(e,t);n?.state===`running`&&(Object.assign(n,{state:`failed`,message:`Cancelado. Nada foi salvo.`}),ue())}(t,n.id),`Cancelado.`)),ao=async e=>u(ca,Object.fromEntries(e),async(e,t,{id:n,sessionId:r,subjectId:a,key:o})=>{let s=un(await ua(e,t,{sessionId:r,subjectId:a})).find(e=>e.key===o);if(!s)throw new i(`Esta apostila não existe mais. Atualize a página.`);return{message:`Pronto.`,href:Z(r,await E(e,t,{id:n,sessionId:r,subjectId:a,topic:s.topic,text:s.text,confirmed:``},ln))}}),oo=r(da),so=r(eo),co=r(to),lo=r(no),uo=r(ro),es=r(io),ts=r(ao);async function ns(e,{params:t}){let{student:n}=await te(),r=W(n.id,(await t).pedido);if(!r)return Response.json({state:`failed`,message:`O app foi reiniciado e este pedido se perdeu. Peça de novo.`},{status:404});let{state:i,step:a,message:o,href:s,text:c,startedAt:l}=r;return Response.json({state:i,step:a,message:o,href:s,text:c,seconds:Math.round((Date.now()-l)/1e3)},{headers:{"cache-control":`no-store`}})}function Q(e){let[t,n]=D.useState(null);return D.useEffect(()=>{if(!e)return;let t,r=!1,i=async()=>{try{let t=await(await ns(new Request(location.href),{params:Promise.resolve({pedido:e})})).json();if(r||(n({id:e,view:le()>0?{...t,step:`${t.step}: ${le()} palavras`}:t}),t.state!==`running`))return}catch{}r||(t=setTimeout(i,1500))};return i(),()=>{r=!0,clearTimeout(t)}},[e]),t?.id===e?t.view:null}f([Q]);var rs=e=>`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`;function $({id:e,job:t}){return O.jsxs(`div`,{className:`flex flex-wrap items-center gap-3 rounded-lg border border-control p-4`,children:[O.jsxs(`p`,{role:`status`,className:`font-semibold`,children:[t?.step??`Abrindo a IA`,`…`]}),O.jsx(`span`,{className:`text-muted tabular-nums`,children:rs(t?.seconds??0)}),O.jsx(`button`,{type:`button`,className:`button button-text`,onClick:()=>void es(e),children:`Cancelar`})]})}function is({id:e,place:t,subject:n,topic:r,materials:i,running:a,follows:o=null}){let s=sr(),[c,l]=D.useState(e),[u,d]=D.useState(a),f=Q(u),p=f?.state===`done`?f.href:void 0;return D.useEffect(()=>{p&&(s.push(p),s.refresh())},[p,s]),u&&f?.state!==`failed`?O.jsxs(`div`,{className:`grid gap-3`,children:[f?.state===`done`?O.jsxs(`p`,{role:`status`,children:[f.message,` Abrindo…`]}):O.jsx($,{id:u,job:f}),O.jsx(`p`,{className:`max-w-[60ch] text-muted`,children:`Leva de 3 a 20 minutos, conforme o aparelho; com outros programas abertos, demora mais. Pode usar outras telas do site: a apostila é salva na Biblioteca do mesmo jeito. Só não feche nem recarregue esta aba.`})]}):O.jsxs(`div`,{className:`grid gap-4`,children:[f?.state===`failed`&&O.jsx(`p`,{role:`alert`,className:`text-danger`,children:f.message}),O.jsxs(re,{action:async e=>{let t=await lo(e);return t.ok&&(d(c),l(crypto.randomUUID())),t},submitLabel:`Escrever a apostila`,children:[O.jsx(`input`,{type:`hidden`,name:`id`,value:c}),O.jsx(`input`,{type:`hidden`,name:Object.keys(t)[0],value:Object.values(t)[0]}),O.jsxs(`label`,{className:`grid gap-1.5 font-semibold`,children:[`O que você quer estudar em `,n,`?`,O.jsx(`input`,{name:`topic`,className:`control font-normal`,maxLength:100,required:!0,autoComplete:`off`,defaultValue:r}),O.jsx(`span`,{className:`text-sm font-normal text-muted`,children:`Um assunto só, com poucas palavras. Exemplo: Juros.`})]}),i.length>0&&O.jsxs(ne,{name:`basis`,label:`De onde tirar o conteúdo`,defaultValue:o?`depois:${o.id}`:``,hint:`Com um material seu de base, ela erra menos.`,children:[o&&O.jsxs(`option`,{value:`depois:${o.id}`,children:[`Continuar de onde parei: `,o.title]}),O.jsx(`option`,{value:``,children:`Do que a IA sabe`}),i.map(e=>O.jsx(`option`,{value:e.id,children:e.title},e.id))]})]})]})}f([$,is]);export{ts as a,so as c,A as d,un as f,uo as i,ci as l,is as n,oo as o,k as p,Q as r,co as s,$ as t,tr as u};