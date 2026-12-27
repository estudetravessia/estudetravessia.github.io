import{At as e,C,Et as n,It as r,M as u,Ot as a,Pt as o,Rt as d,Tt as c}from"./index-DxhcNEvB.js";import{C as l,i,s,y}from"./service-BHwaadjf.js";import{n as p}from"./service-B8ExaFI3.js";var m=(e,C)=>`Escreva uma apostila de estudo em português do Brasil.
Matéria: ${e}
Assunto: ${C}
Nível: ensino médio, para quem está vendo o assunto pela primeira vez.

Responda só com a apostila, em Markdown, com exatamente estes títulos:

# Objetivo
O que vou saber fazer no fim, em uma ou duas frases.

# Explicação
Do mais simples ao mais difícil, em parágrafos curtos. Defina cada termo novo assim: "Termo é ...".

# Exemplo resolvido
Um exemplo com todos os passos.

# Erros comuns
Os enganos mais frequentes e como evitar.

# Resumo
Os pontos principais em poucas linhas.

# Exercícios
Oito questões, das fáceis às difíceis, neste formato:
1. Enunciado
a) alternativa
b) alternativa
c) alternativa
d) alternativa

# Gabarito
Uma linha por questão, neste formato: 1-b

Não invente dados, datas nem fontes. Se não tiver certeza de algo, escreva "confira no livro".`,h=(e,C)=>`Estou estudando ${e} e não entendi este trecho:

"${C.trim()}"

Explique com palavras simples, dê um exemplo e termine com uma pergunta para eu ver se entendi.`,g=e=>/^[\d.)\s*_]*(?:exerc[íi]cios?(?=\s|$|:)|quest[õo]es(?=\s|$|:)|(?:gabaritos?|respostas)\W*$)/i.test(e.normalize(`NFC`)),_=/^#{1,2}\s+(.+?)\s*#*\s*$/,v=/^\s*(?:```|~~~)/;function f(e,C=()=>crypto.randomUUID()){let n=e.normalize(`NFC`).replace(/\r\n?/g,`
`).trim(),r=/^```(?:markdown|md)?\s*\n([\s\S]*)\n```$/i.exec(n)?.[1]??n,u=[{title:y,lines:[]}],a=!1;for(let e of r.split(`
`)){v.test(e)&&(a=!a);let C=a?null:_.exec(e);if(!C){u.at(-1).lines.push(e);continue}let n=C[1].replace(/\*\*|__/g,``).trim();u.push(n.length>120?{title:`${n.slice(0,117)}…`,lines:[n,``]}:{title:n,lines:[]})}return u.map(({title:e,lines:n})=>({id:C(),title:e,content:n.join(`
`).trim()})).filter(e=>e.content)}async function b(C,u,o){let[l]=await C.select({id:c.id,status:c.status,date:c.sessionDate,startMinute:c.startMinute,endMinute:c.endMinute,subjectId:n.id,subject:n.name,archivedAt:n.archivedAt,topicId:a.id,topicTitle:a.title}).from(c).innerJoin(e,d(c.planId,e.id)).innerJoin(n,d(c.subjectId,n.id)).leftJoin(a,d(c.topicId,a.id)).where(r(d(c.id,o),d(e.studentId,u),d(e.status,`approved`)));if(!l)return;let i=(await s(C,u)).filter(e=>e.subjectId===l.subjectId),y=e=>l.topicId!==null&&e.topicId===l.topicId;return{...l,materials:[...i.filter(y),...i.filter(e=>!y(e))].map(({id:e,title:C,topic:n,topicId:r})=>({id:e,title:C,topic:n,topicId:r}))}}var x=`Feita com IA, fora do app. Pode ter erros: confira com o livro ou com um professor.`;async function S(e,n,r,a=x){let o=f(r.text),d=l(o);if(d)throw new u(d,`text`);return e.transaction(async e=>{await C(e,n);let d=await b(e,n,r.sessionId);if(!d)throw new u(`Esta sessão não existe mais. Volte ao Início.`);let c=await p(e,n,{subjectId:d.subjectId,titles:[r.topic],estimatedMinutes:100}),{id:l}=await i(e,n,{id:r.id,title:`Apostila: ${r.topic}`,content:{subjectId:d.subjectId,topicId:c},kind:`handout`,sections:o,origin:`pasted`,confirmed:r.confirmed,sources:[],description:a},{bytes:new TextEncoder().encode(r.text)});return l})}async function t(C,n,u,a){let[l]=await C.select({id:c.id}).from(c).innerJoin(e,d(c.planId,e.id)).where(r(d(e.studentId,n),d(e.status,`approved`),d(c.subjectId,u),d(c.sessionDate,a),d(c.status,`planned`))).orderBy(o(c.startMinute)).limit(1);return l?.id}export{h as a,m as i,t as n,g as o,S as r,b as t};