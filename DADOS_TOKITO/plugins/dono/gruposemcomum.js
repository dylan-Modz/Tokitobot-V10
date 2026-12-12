/* TOKITO BOT V10 — Dylan Modz */
'use strict'
const dylan = require('../../database/lib/comandos')

dylan.setCommand({
 nome: 'gruposemcomum', comandos: ["gruposemcomum"], categoria: 'dono',
 info: { descricao: "Consulta os grupos acessíveis à sessão que incluem o contato.", uso: "gruposemcomum número", permissao: 'Dono' },
 async executar(ctx) {
  if (!ctx.SoDono) return ctx.reply(ctx.mess.onlyOwner())
  if (ctx.isGroup || ctx.isNewsletter || ctx.isStatus) return ctx.reply(ctx.mess.padraoAviso({ titulo: 'USO PRIVADO', descricao: 'Utilize no privado do bot.' }))
  const uso = () => ctx.reply(ctx.mess.padraoUso({ titulo: 'GRUPOSEMCOMUM', uso: ctx.prefix + "gruposemcomum número" }))
  try {
   const alvo = await ctx.destino()
   if (!alvo?.consulta) return uso()
   const grupos = await ctx.tokito.getCommonGroups(alvo.consulta)
   if (!Array.isArray(grupos)) throw Error('Resposta inválida')
   const linhas = grupos.slice(0,30).map((g,i) => (i+1)+'. '+String(g.subject || 'Grupo').replace(/[\r\n]/g,' ').slice(0,100))
   return ctx.reply(ctx.mess.padraoSucesso({ titulo: 'GRUPOS EM COMUM', descricao: grupos.length + ' grupo(s) acessível(is) à sessão.', detalhe: linhas.join('\n') + (grupos.length > 30 ? '\nExibindo os primeiros 30.' : '') || 'Nenhum grupo encontrado.' }))
  } catch (error) {
   console.log('[GRUPOSEMCOMUM]', error?.message || error)
   return ctx.reply(ctx.mess.padraoErro({ titulo: 'GRUPOSEMCOMUM', descricao: 'A operação não foi confirmada. Verifique os dados e a disponibilidade do WhatsApp.' }))
  }
 }
})
