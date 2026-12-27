import{$n as e,Hn as t,Jn as n,M as i,Wn as r,Yn as a,Zn as o,_ as s,cr as c,dr as l,er as w,mr as d,pr as f,rr as p,sr as m,ur as h}from"./index-CawWy0eZ.js";import{r as g}from"./time-AsZTZBeU.js";import{o as _,r as ee,s as te}from"./dates-C1loVIyZ.js";import{n as ne}from"./crypto-DY_4-6Nf.js";import{t as v}from"./action-button-UOShSXnO.js";import{a as re,o as ie,s as T,t as b}from"./form-zkrCSozU.js";import{c as ae}from"./schema-BpH6bIec.js";import{a as x}from"./service-CnVH0MhM.js";import{r as S}from"./markdown-VPxHRUIX.js";import{a as oe,i as se,n as ce,p as le,r as ue}from"./actions-BGMzWjra.js";import{c as de,d as et,f as C,g as tt,n as nt,o as rt,r as it,s as at,t as ot,u,y}from"./ledger-C8PZLjzp.js";import{r as st}from"./prompts-BUVGmvHj.js";import{a as ct,o as lt,r as E,t as D}from"./service-Dpm1WnAN.js";var O=d(),k=f();function A({materialId:e,version:t,notes:n,readOnly:r}){let[i,a]=O.useState([]),o=n.filter(e=>i.includes(e.id)).map(e=>e.id);return k.jsxs(`div`,{className:`grid gap-5`,children:[n.length===0&&k.jsx(`p`,{className:`text-muted`,children:r?`Nenhuma anotação.`:`Nenhuma anotação ainda. Selecione um trecho do texto para grifar, ou escreva abaixo sobre o material inteiro.`}),n.length>0&&k.jsx(`ul`,{className:`border-t border-line`,children:n.map(e=>k.jsx(ut,{note:e,readOnly:r,isChosen:i.includes(e.id),onToggle:()=>(e=>a(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e]))(e.id)},e.id))}),!r&&n.length>0&&k.jsx(`div`,{className:`flex flex-wrap items-center gap-3`,children:o.length>0?k.jsxs(h,{href:`/biblioteca/novo?trechos=${o.join(`,`)}`,className:`button button-quiet`,children:[`Criar resumo com `,o.length===1?`1 anotação`:`${o.length} anotações`]}):k.jsx(`p`,{className:`text-sm text-muted`,children:`Escolha anotações na lista para montar um resumo com elas.`})}),!r&&k.jsxs(`details`,{className:`rounded-lg border border-line px-4`,children:[k.jsx(`summary`,{className:`min-h-11 content-center font-semibold`,children:`Nova anotação`}),k.jsx(`div`,{className:`pb-4`,children:k.jsxs(b,{action:ce,submitLabel:`Salvar anotação`,resetOnSuccess:!0,children:[k.jsx(`input`,{type:`hidden`,name:`id`,value:e}),k.jsx(`input`,{type:`hidden`,name:`seen`,value:t}),k.jsx(T,{name:`note`,label:`Anotação`,rows:3,maxLength:4e3}),k.jsx(T,{name:`quote`,label:`Trecho do texto`,rows:2,maxLength:2e3,hint:`Opcional. Copie o trecho como está no texto; sem ele, a anotação vale para o material inteiro.`})]})})]})]})}function ut({note:e,readOnly:t,isChosen:n,onToggle:r}){let[i,a]=O.useState(!1),o=(e.quote??e.note).slice(0,60);return k.jsxs(`li`,{role:`group`,"aria-label":`Anotação: ${o}`,className:`grid gap-2 border-b border-line py-4`,children:[e.quote!==null&&k.jsxs(`p`,{className:`text-muted wrap-anywhere`,children:[`“`,e.quote.replace(/\s+/g,` `),`”`]}),e.state===`lost`&&k.jsx(`p`,{className:`text-sm`,children:`Este trecho não está mais no texto. A anotação ficou guardada.`}),e.state===`uncertain`&&k.jsxs(`div`,{className:`grid gap-2 rounded-lg border border-control p-3`,children:[k.jsxs(`p`,{children:[`O texto mudou e não dá para ter certeza de onde este trecho está. `,e.options.length>0&&`Qual destes é?`]}),!t&&k.jsx(`ul`,{className:`grid gap-2`,children:e.options.map(t=>k.jsxs(`li`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[k.jsxs(`span`,{className:`min-w-0 flex-1 text-sm wrap-anywhere`,children:[`…`,t.before,k.jsx(`strong`,{children:e.quote}),t.after,`…`]}),k.jsx(v,{className:`button-quiet`,action:oe.bind(null,e.id,e.version,t.sectionId,t.start),children:`É este`})]},`${t.sectionId}-${t.start}`))})]}),i?k.jsxs(b,{action:le,submitLabel:`Salvar`,onSuccess:()=>a(!1),secondary:k.jsx(`button`,{type:`button`,className:`button button-text`,onClick:()=>a(!1),children:`Cancelar`}),children:[k.jsx(`input`,{type:`hidden`,name:`id`,value:e.id}),k.jsx(re,{value:String(e.version)}),k.jsx(T,{name:`note`,label:`Anotação`,rows:3,maxLength:4e3,defaultValue:e.note,autoFocus:!0})]}):e.note&&k.jsx(`p`,{className:`max-w-[65ch] whitespace-pre-wrap wrap-anywhere`,children:e.note}),!i&&k.jsxs(`div`,{className:`flex flex-wrap items-center gap-x-2`,children:[!t&&k.jsxs(`label`,{className:`mr-2 flex min-h-11 items-center gap-2`,children:[k.jsx(`input`,{type:`checkbox`,className:`size-4 accent-sign`,checked:n,onChange:r}),`Usar no resumo`]}),e.quote!==null&&e.state===`placed`&&k.jsx(`a`,{href:`#a-${e.id}`,className:`button button-text`,children:`Ver no texto`}),!t&&k.jsx(`button`,{type:`button`,className:`button button-text`,onClick:()=>a(!0),children:e.note?`Editar`:`Anotar`}),!t&&k.jsx(v,{className:`button-text button-danger`,confirm:e.note?{question:`Excluir esta anotação?`,label:`Excluir`}:void 0,action:ue.bind(null,e.id,e.version),children:e.note?`Excluir`:`Desmarcar`})]})]})}function j({text:e,children:t,className:n=`button-primary`}){let[r,i]=O.useState(),[a,o]=O.useState(!1);return k.jsxs(`div`,{className:`grid min-w-0 gap-2`,children:[k.jsxs(`div`,{className:`flex flex-wrap items-center gap-3`,children:[k.jsx(`button`,{type:`button`,className:`button ${n}`,onClick:async()=>{try{await navigator.clipboard.writeText(e),i(e),o(!1)}catch{o(!0)}},children:t}),k.jsx(`span`,{role:`status`,className:`text-muted`,children:r===e&&!a&&`Copiado.`})]}),a&&k.jsxs(`label`,{className:`grid gap-1.5 font-semibold`,children:[`Copie este texto`,k.jsx(`textarea`,{readOnly:!0,rows:6,className:`control font-normal`,value:e,onFocus:e=>e.target.select()})]})]})}l([A]),l([j]);var dt=[`summarize`,`plan`,`exercises`,`grade`,`lesson`];function en(e={}){return Object.fromEntries(dt.map(t=>[t,(e[`AI_MODEL_${t.toUpperCase()}`]??``).trim()]))}var M=n().int().min(0).max(1e9),tn=a({inputTokens:M,outputTokens:M,cacheReadTokens:M,cacheWriteTokens:M}),nn=e=>tn.safeParse(e).data??null,rn=class extends Error{reason;retryAfterSeconds;constructor(e,t){super(e),this.reason=e,this.retryAfterSeconds=t}},an=60,on=86400,sn=500;async function cn(e,t){let n=JSON.stringify([e.accountId,t.task,t.instructions,t.input]);if(N.has(n))throw new i(`Este mesmo pedido já está em andamento. Espere a resposta.`);N.add(n);try{return await ln(e,t)}finally{N.delete(n)}}var N=new Set;async function ln(e,t){let{db:n,accountId:r,clients:a,clearance:o,clock:s=()=>new Date}=e,c=function(e,t){let n=new Set(et.filter(e=>e.status===`authorized`).map(e=>e.id)),r=u.filter(t=>t.status===`authorized`&&n.has(t.provider)&&t.tasks.includes(e)).map(C);return[...new Set([...t?[t]:[],...r])]}(t.task,e.models[t.task]);c.length===0&&c.push(null);let l={runId:ne(),task:t.task,tokens:function(e){let t=e.instructions+e.input+JSON.stringify(w(e.schema));return new TextEncoder().encode(t).byteLength+sn+e.maxOutputTokens}(t),capabilities:[`structured_output`,...t.capabilities??[]],isConnected:e=>a.has(e)},d=[];for(let[e,w]of c.entries()){let c=o?.covers(u.find(e=>C(e)===w)?.provider??``,t.input)??!1,f=await de(n,r,{...l,allowCloud:c,reference:w,attempt:e+1},s()),p;if(!f.ok){d.push(f);continue}c&&(o.spend(),await rt(n,r,l.runId,o.record,s()));try{p=await a.get(f.provider.id).send(f.model.id,t)}catch(e){if(!(e instanceof rn)){await it(n,f.id),d.push({reason:`interrupted`,retryAt:null});continue}let t=Number.isFinite(e.retryAfterSeconds)?Math.min(Math.max(e.retryAfterSeconds,1),on):an,r=e.reason===`rate_limited`||e.reason===`unavailable`?new Date(s().getTime()+t*1e3):null;if(await at(n,f.id,e.reason,r,s()),e.reason===`rejected`)throw new i(`A IA não aceitou o pedido. Nada foi processado.`);d.push({reason:e.reason,retryAt:r});continue}let m=p.complete?t.schema.safeParse(p.output):void 0;if(await nt(n,f.id,nn(p.usage),m?.success?null:`invalid_response`,s()),!m?.success)throw new i(`A IA não entregou uma resposta completa. Nada foi salvo; tente de novo.`);return m.data}throw new i(function(e){let t=e.some(e=>e.reason===`interrupted`)?` Uma chamada foi interrompida e fica pendente em Consumo de IA.`:``,n=e.flatMap(e=>e.retryAt?[e.retryAt.getTime()]:[]);if(n.length>0){let e=new Date(Math.min(...n)+6e4);return`Nenhum modelo gratuito está disponível agora. Tente de novo a partir de ${ee(te(e))}, às ${g(_(e))}.${t}`}return t?`Nenhum modelo gratuito respondeu.${t}`:e.every(e=>e.reason===`not_connected`)?`A IA ainda não está conectada. Nada foi enviado nem cobrado.`:`Nenhum modelo gratuito autorizado pode fazer esta tarefa. Nada foi enviado nem cobrado.`}(d))}var P=`Você é um professor do ensino médio brasileiro. Escreva em português correto, com frases curtas e simples. Só afirme o que tem certeza; não invente datas, números, nomes nem fontes. Escreva fórmulas em texto comum, como J = C x i x t, sem LaTeX.`,F=o().trim().min(1),un=a({objetivo:F,explicacao:F,exemplo:F,erros_comuns:F,resumo:F}),dn=a({questoes:r(a({pergunta:F,certa:F,erradas:r(F).length(3)})).min(4).max(6)}),I=[`a`,`b`,`c`,`d`],er=a({letra:t(I)}),tr=a({explicacao:F,exemplo:F,pergunta:F}),L=(e,t=tt())=>n=>cn({db:e,accountId:ot,models:en(),clients:t,clearance:null},n),R=e=>e.replace(/\s+/g,` `).trim(),z=e=>R(e).toLocaleLowerCase(`pt-BR`).replace(/[.;]$/,``);function nr(e,t,n=4e3){let r=z(t).split(/[^\p{L}\d]+/u).filter(e=>e.length>3).map(e=>e.slice(0,6)),i=e.split(/\n{2,}/).map(e=>e.trim()).filter(Boolean),a=i.filter(e=>r.some(t=>e.toLocaleLowerCase(`pt-BR`).includes(t))),o=``;for(let e of a.length?a:i){if(o.length+e.length>n){o||=e.slice(0,n);break}o+=`${e}

`}return o.trim()}async function rr(e,t,n){n(`Criando os exercícios`);let{questoes:r}=await e({task:`exercises`,instructions:P,schema:dn,maxOutputTokens:800,input:`Texto da aula:
${t}

Crie 4 questões que se respondem só com este texto, cada uma sobre um ponto diferente. Em cada uma: a pergunta, a resposta certa e 3 respostas erradas, diferentes entre si e claramente falsas.`}),i=r.flatMap(({pergunta:e,certa:t,erradas:n},r)=>{let i=[t,...n].map(R);if(new Set(i.map(z)).size<4||i.some(e=>e.length>300))return[];let a=st(i,r+1+e.length);return[{statement:R(e),options:a,answer:a.indexOf(R(t))}]}).filter((e,t,n)=>n.findIndex(t=>z(t.statement)===z(e.statement))===t),a=[];for(let[r,o]of i.entries()){n(`Conferindo o exercício ${r+1} de ${i.length}`);let{letra:s}=await e({task:`exercises`,instructions:`Responda à questão usando só o texto. Faça as contas com cuidado. Devolva a letra da alternativa certa.`,schema:er,maxOutputTokens:30,input:`Texto:
${t}

Questão: ${o.statement}
${o.options.map((e,t)=>`${I[t]}) ${e}`).join(`
`)}`});I.indexOf(s)===o.answer&&a.push(o)}return a}var ir=e=>e.length===0?``:`

# Exercícios
${e.map((e,t)=>`${t+1}. ${e.statement}
${e.options.map((e,t)=>`${I[t]}) ${e}`).join(`
`)}`).join(`

`)}

# Gabarito
${e.map((e,t)=>`${t+1}-${I[e.answer]}`).join(`
`)}`;async function ar(e,{subject:t,topic:n,source:r,previous:i=null},a){a(`Escrevendo a explicação`);let o=await e({task:`lesson`,instructions:P,schema:un,maxOutputTokens:1e3,input:`${r?`Material do estudante:
${nr(r.text,n)}

Use só o que está no material.
`:``}${i?`O estudante já estudou “${i.title}”:
${i.text.slice(0,2500)}

Escreva a parte seguinte. Não repita essas explicações: use o que ele já sabe e ensine só coisas novas, um pouco mais difíceis.
`:``}Escreva uma apostila curta.
Matéria: ${t}
Assunto: ${n}

objetivo: uma frase. explicacao: três ou quatro parágrafos, do simples ao difícil, definindo cada termo novo. exemplo: um caso com todos os passos. erros_comuns: dois enganos e como evitar. resumo: três frases.`}),s=`# Objetivo
${o.objetivo}

# Explicação
${o.explicacao}

# Exemplo resolvido
${o.exemplo}

# Erros comuns
${o.erros_comuns}

# Resumo
${o.resumo}`,c=await rr(e,`${o.explicacao}
${o.exemplo}`,a).catch(e=>(console.error(e),[]));return{text:s+ir(c),questions:c.length}}async function or(e,{subject:t,quote:n,around:r}){let i=await e({task:`lesson`,instructions:P,schema:tr,maxOutputTokens:350,input:`Matéria: ${t}
Texto que o estudante está lendo:
${r.slice(0,2500)}

Ele não entendeu este trecho: "${n}"

explicacao: explique o trecho com palavras simples, em até quatro frases. exemplo: um exemplo do dia a dia. pergunta: uma pergunta curta para ele ver se entendeu.`});return`${i.explicacao}

Exemplo: ${i.exemplo}

Para pensar: ${i.pergunta}`}var sr=globalThis,B=sr.travessiaJobs??=new Map,cr=(e,t)=>{let n=B.get(t);return n?.studentId===e?n:void 0},lr=e=>[...B.values()].find(t=>t.studentId===e&&t.state===`running`);function V(e,t,n){if(B.has(t))return B.get(t);if([...B.values()].some(e=>e.state===`running`))throw new i(`A IA já está escrevendo outra coisa. Espere terminar ou cancele.`);for(let e of[...B.values()].filter(e=>Date.now()-e.startedAt>36e5))B.delete(e.id);let r={id:t,studentId:e,step:`Abrindo a IA`,state:`running`,message:``,startedAt:Date.now()};return B.set(t,r),y(),n(e=>{if(r.state!==`running`)throw new i(`Cancelado.`);r.step=e},()=>r.state!==`running`).then(e=>{r.state===`running`&&Object.assign(r,e,{state:`done`})},e=>{r.state===`running`&&(e instanceof i||console.error(e),Object.assign(r,{state:`failed`,message:y()??(e instanceof i?e.message:`A IA não terminou. Tente de novo.`)}))}),r}var ur=[[`juros`,`Juros simples e compostos`,`# Objetivo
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
5-b`]],dr=[[`fr-1`,`Francês 1: cumprimentos e apresentação`,`# Objetivo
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
5-c`]],ei=[[`aprendizado`,`Como uma máquina aprende`,`# Objetivo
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
5-c`]],ti=[[`simple-past`,`Simple past`,`# Objetivo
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
5-b`]],ni=[[`porcentagem`,`Porcentagem`,`# Objetivo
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
5-b`]],ri=[[`condicoes`,`Variáveis e condições`,`# Objetivo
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
5-c`]],ii=`Apostila que vem com o app, escrita pelo Claude, uma IA da Anthropic, em 26/12/2026. Nenhum professor revisou: se algo parecer estranho, confira com o livro.`,H=e=>e.normalize(`NFD`).replace(/\p{M}/gu,``).toLowerCase().trim(),U=[[[`matematica`],ni],[[`economia`,`educacao financeira`],ur],[[`ingles`,`lingua inglesa`],ti],[[`frances`,`lingua francesa`],dr],[[`programacao`,`computacao`,`informatica`],ri],[[`inteligencia artificial`,`ia`],ei]],W=e=>(U.find(([t])=>t.includes(H(e)))?.[1]??[]).map(([e,t,n])=>({key:e,topic:t,text:n}));U.flatMap(([,e])=>e.map(([e,t,n])=>({key:e,topic:t,text:n})));var G=e(`Item inválido. Atualize a página.`),K=a({id:G,sessionId:G,topic:o(`Escreva o assunto.`).trim().min(2,`Escreva pelo menos 2 letras.`).max(100,`Use até 100 caracteres.`).refine(e=>ae.shape.titles.safeParse(e).success,`Escreva um assunto só.`),text:o(`Cole a apostila.`).max(5e5,`O texto é grande demais. Divida em duas apostilas.`).refine(e=>e.trim().length>0,`Cole a apostila aqui.`),confirmed:o().default(``)}),ai=K.shape.topic,oi=a({id:G,sessionId:G,topic:ai,basis:o().default(``).transform((e,t)=>{if(!e)return null;let n=e.startsWith(`depois:`),r=G.safeParse(n?e.slice(7):e);return r.success?{materialId:r.data,follows:n}:(t.addIssue({code:`custom`,message:`Escolha um material da lista.`}),p)})}),si=a({id:G,materialId:G,sectionId:G,quote:o().trim().min(1,`Selecione um trecho.`).max(1e3,`Escolha um trecho de até 1000 caracteres.`)}),ci=a({id:G,sessionId:G,key:o().max(60)}),li=a({id:G}),q=(e,t)=>`/estudar/${e}?material=${t}`,ui=async e=>s(K,Object.fromEntries(e),async(e,t,n)=>({message:`Apostila salva.`,href:q(n.sessionId,await E(e,t,n))})),di=async e=>s(oi,Object.fromEntries(e),async(e,t,{id:n,sessionId:r,topic:a,basis:o})=>{let s=await D(e,t,r);if(!s||s.archivedAt)throw new i(`Esta sessão não existe mais. Volte ao Início.`);let c=o?await x(e,t,o.materialId):void 0;if(o&&(!c||c.trashedAt))throw new i(`Este material não está mais na Biblioteca. Escolha outro.`);let l=c?{title:c.title,text:c.sections.filter(e=>!lt(e.title)).map(e=>S(e.content).text).join(`

`)}:null,[w,d]=o?.follows?[null,l]:[l,null];return V(t,n,async(o,c)=>{let{text:l,questions:f}=await ar(L(e),{subject:s.subject,topic:a,source:w,previous:d},o);if(c())throw new i(`Cancelado.`);let p=w?`Rascunho escrito pela IA deste navegador a partir de “${w.title.slice(0,120)}”. Pode ter erros: compare com o material.`:d?`Rascunho escrito pela IA deste navegador para continuar “${d.title.slice(0,120)}”. Ela é pequena e erra: confira com o livro antes de decorar.`:`Rascunho escrito pela IA deste navegador, sem material de base. Ela é pequena e erra fatos e datas: confira com o livro antes de decorar.`;return await E(e,t,{id:n,sessionId:r,topic:a,text:l,confirmed:``},p),{href:q(r,n),message:f===0?`Apostila pronta. Nenhum exercício passou na conferência, então ela veio sem eles.`:`Apostila pronta, com ${f===1?`1 exercício conferido`:`${f} exercícios conferidos`}.`}}),`Pedido aceito.`}),ea=async e=>s(si,e,async(e,t,{id:n,materialId:r,sectionId:a,quote:o})=>{let s=await x(e,t,r),c=s?.sections.find(e=>e.id===a);if(!s||!c)throw new i(`O texto mudou. Atualize a página e selecione de novo.`);let l=S(c.content).text,w=Math.max(0,l.replace(/\s+/g,` `).indexOf(o.replace(/\s+/g,` `)));return V(t,n,async()=>({message:``,text:await or(L(e),{subject:s.subject,quote:o,around:l.replace(/\s+/g,` `).slice(Math.max(0,w-1e3),w+o.length+1e3)})})),`Pedido aceito.`}),ta=async e=>s(li,{id:e},async(e,t,n)=>(function(e,t){let n=cr(e,t);n?.state===`running`&&Object.assign(n,{state:`failed`,message:`Cancelado. Nada foi salvo.`})}(t,n.id),`Cancelado.`)),J=async e=>s(ci,Object.fromEntries(e),async(e,t,{id:n,sessionId:r,key:a})=>{let o=await D(e,t,r),s=o&&W(o.subject).find(e=>e.key===a);if(!s)throw new i(`Esta apostila não existe mais. Atualize a página.`);return{message:`Pronto.`,href:q(r,await E(e,t,{id:n,sessionId:r,topic:s.topic,text:s.text,confirmed:``},ii))}}),na=c(ui),ra=c(di),ia=c(ea),aa=c(ta),oa=c(J);function Y(e){let[t,n]=O.useState(null);return O.useEffect(()=>{if(!e)return;let t,r=!1,i=async()=>{try{let t=await(await fetch(`/estudar/ia/${e}`,{cache:`no-store`})).json();if(r||(n({id:e,view:t}),t.state!==`running`))return}catch{}r||(t=setTimeout(i,1500))};return i(),()=>{r=!0,clearTimeout(t)}},[e]),t?.id===e?t.view:null}l([Y]);var sa=e=>`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`;function X({id:e,job:t}){return k.jsxs(`div`,{className:`flex flex-wrap items-center gap-3 rounded-lg border border-control p-4`,children:[k.jsxs(`p`,{role:`status`,className:`font-semibold`,children:[t?.step??`Abrindo a IA`,`…`]}),k.jsx(`span`,{className:`text-muted tabular-nums`,children:sa(t?.seconds??0)}),k.jsx(`button`,{type:`button`,className:`button button-text`,onClick:()=>void aa(e),children:`Cancelar`})]})}function Z({id:e,sessionId:t,subject:n,topic:r,materials:i,running:a,follows:o=null}){let s=m(),[c,l]=O.useState(e),[w,d]=O.useState(a),f=Y(w),p=f?.state===`done`?f.href:void 0;return O.useEffect(()=>{p&&(s.push(p),s.refresh())},[p,s]),w&&f?.state!==`failed`?k.jsxs(`div`,{className:`grid gap-3`,children:[f?.state===`done`?k.jsxs(`p`,{role:`status`,children:[f.message,` Abrindo…`]}):k.jsx(X,{id:w,job:f}),k.jsx(`p`,{className:`max-w-[60ch] text-muted`,children:`Leva uns 6 minutos. Pode sair desta tela: a apostila é salva na Biblioteca do mesmo jeito. Só não feche o app.`})]}):k.jsxs(`div`,{className:`grid gap-4`,children:[f?.state===`failed`&&k.jsx(`p`,{role:`alert`,className:`text-danger`,children:f.message}),k.jsxs(b,{action:async e=>{let t=await ra(e);return t.ok&&(d(c),l(crypto.randomUUID())),t},submitLabel:`Escrever a apostila`,children:[k.jsx(`input`,{type:`hidden`,name:`id`,value:c}),k.jsx(`input`,{type:`hidden`,name:`sessionId`,value:t}),k.jsxs(`label`,{className:`grid gap-1.5 font-semibold`,children:[`O que você quer estudar em `,n,`?`,k.jsx(`input`,{name:`topic`,className:`control font-normal`,maxLength:100,required:!0,autoComplete:`off`,defaultValue:r}),k.jsx(`span`,{className:`text-sm font-normal text-muted`,children:`Um assunto só, com poucas palavras. Exemplo: Juros.`})]}),i.length>0&&k.jsxs(ie,{name:`basis`,label:`De onde tirar o conteúdo`,defaultValue:o?`depois:${o.id}`:``,hint:`Com um material seu de base, ela erra menos.`,children:[o&&k.jsxs(`option`,{value:`depois:${o.id}`,children:[`Continuar de onde parei: `,o.title]}),k.jsx(`option`,{value:``,children:`Do que a IA sabe`}),i.map(e=>k.jsx(`option`,{value:e.id,children:e.title},e.id))]})]})]})}function Q({materialId:e,sectionId:t,quote:n,onKeep:r}){let[i,a]=O.useState(null),[o,s]=O.useState(``),c=Y(i);return i&&c?.state===`done`?k.jsxs(`div`,{className:`grid gap-3`,children:[k.jsx(`p`,{role:`status`,className:`max-h-[45dvh] overflow-y-auto whitespace-pre-wrap wrap-anywhere`,children:c.text}),k.jsx(`p`,{className:`text-sm text-muted`,children:`Escrito pela IA deste navegador. Ela erra, até em contas simples: confira.`}),k.jsx(`div`,{className:`flex flex-wrap items-center gap-2`,children:k.jsx(`button`,{type:`button`,className:`button button-quiet`,onClick:async()=>{let e=await r(`Explicação da IA:
${c.text}`.slice(0,4e3));e.ok||s(e.message)},children:`Guardar no bloco de notas`})}),o&&k.jsx(`p`,{role:`alert`,className:`text-sm text-danger`,children:o})]}):i&&c?.state!==`failed`?k.jsxs(k.Fragment,{children:[k.jsx(X,{id:i,job:c}),k.jsx(`p`,{className:`text-sm text-muted`,children:`Leva cerca de um minuto.`})]}):k.jsxs(`div`,{className:`grid justify-items-start gap-2`,children:[k.jsx(`button`,{type:`button`,className:`button button-primary`,onClick:async()=>{let r=crypto.randomUUID();s(``),a(null);let i=await ia({id:r,materialId:e,sectionId:t,quote:n}).catch(()=>({ok:!1,message:`O aplicativo não respondeu. Recarregue a página e tente de novo.`}));i.ok?a(r):s(i.message)},children:`Explicar com a IA`}),(o||c?.message)&&k.jsx(`p`,{role:`alert`,className:`text-sm text-danger`,children:o||c?.message})]})}function $({id:e,version:t,subject:n,hasAi:r}){let i=m(),[a,o]=O.useState(null),[s,c]=O.useState(!1),[l,w]=O.useState(!1);if(O.useEffect(()=>{if(s||l)return;let e=()=>o(function(){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return null;let t=e.getRangeAt(0),n=t.commonAncestorContainer,r=(n instanceof Element?n:n.parentElement)?.closest(`[data-reading]`),i=t.toString();if(!r?.dataset.reading||!i.trim())return null;let a=document.createRange();return a.selectNodeContents(r),a.setEnd(t.startContainer,t.startOffset),{sectionId:r.dataset.reading,letters:a.toString().replace(/\s+/g,``).length,quote:i,isLow:t.getBoundingClientRect().bottom>window.innerHeight/2}}());return document.addEventListener(`selectionchange`,e),()=>document.removeEventListener(`selectionchange`,e)},[s,l]),!a)return null;let d=()=>{c(!1),w(!1),o(null),window.getSelection()?.removeAllRanges()},{isLow:f,...p}=a,g=async(t,n)=>se({id:e,...p,note:t,seen:n}),_=a.quote.trim().replace(/\s+/g,` `);return k.jsxs(`div`,{role:`region`,"aria-label":`Trecho selecionado`,className:`fixed inset-x-3 z-20 mx-auto max-w-lg rounded-lg border border-control bg-bg p-4 shadow-lg ${f?`top-3`:`bottom-20 md:bottom-6`}`,children:[k.jsxs(`p`,{className:`mb-3 line-clamp-2 text-sm text-muted wrap-anywhere`,children:[`“`,_.length>140?`${_.slice(0,140)}…`:_,`”`]}),s?k.jsx(b,{action:e=>g(String(e.get(`note`)??``),t),submitLabel:`Salvar anotação`,onSuccess:()=>{d(),i.refresh()},secondary:k.jsx(`button`,{type:`button`,className:`button button-text`,onClick:d,children:`Cancelar`}),children:k.jsx(T,{name:`note`,label:`Anotação`,rows:3,maxLength:4e3,autoFocus:!0})}):l?k.jsxs(`div`,{className:`grid gap-3`,children:[r&&k.jsx(Q,{materialId:e,sectionId:a.sectionId,quote:_.slice(0,1e3),onKeep:async e=>{let n=await g(e,t);return n.ok&&(d(),i.refresh()),n}}),_.split(` `).length<=4&&k.jsx(h,{href:`/biblioteca?busca=${encodeURIComponent(_.slice(0,100))}`,className:`button button-quiet justify-self-start`,children:`Procurar nos meus materiais`}),k.jsx(`p`,{className:`text-sm text-muted`,children:`Ou copie a pergunta pronta e leve para um professor ou para outra IA que você já possa usar.`}),k.jsxs(`div`,{className:`flex flex-wrap items-start gap-2`,children:[k.jsx(j,{text:ct(n,_),className:`button-quiet`,children:`Copiar a pergunta`}),k.jsx(`button`,{type:`button`,className:`button button-text`,onClick:d,children:`Fechar`})]})]}):k.jsxs(`div`,{className:`flex flex-wrap gap-2`,onMouseDown:e=>e.preventDefault(),children:[k.jsx(ca,{onMark:()=>g(``,t),onDone:()=>{d(),i.refresh()}}),k.jsx(`button`,{type:`button`,className:`button button-quiet`,onClick:()=>c(!0),children:`Anotar`}),k.jsx(`button`,{type:`button`,className:`button button-quiet`,onClick:()=>w(!0),children:`Ajuda`})]})]})}function ca({onMark:e,onDone:t}){let[n,r]=O.useState(``),[i,a]=O.useState(!1);return k.jsxs(k.Fragment,{children:[k.jsx(`button`,{type:`button`,className:`button button-primary`,disabled:i,onClick:async()=>{a(!0);let n=await e().catch(()=>({ok:!1,message:`O aplicativo não respondeu. Recarregue a página e tente de novo.`}));a(!1),n.ok?t():r(n.message)},children:`Grifar`}),n&&k.jsx(`p`,{role:`alert`,className:`order-last w-full text-sm text-danger`,children:n})]})}l([X,Z]),l([Q]),l([$]);export{H as a,j as c,na as i,A as l,Z as n,W as o,oa as r,lr as s,$ as t};