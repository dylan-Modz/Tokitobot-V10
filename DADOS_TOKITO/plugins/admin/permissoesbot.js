/* TOKITO BOT V10 — Dylan Modz */
const dylan = require('../../database/lib/comandos')
dylan.setCommand({
 nome: 'permissoesbot',
 comandos: ['permissoesbot'],
 categoria: 'grupo',
 info: { descricao: "Consulta as permissões do bot no grupo.", uso: 'permissoesbot', permissao: 'ADM' },
 async executar(ctx) {
  if (!ctx.isGroup) return ctx.reply(ctx.mess.grupo())
  if (!ctx.isGroupAdmins && !ctx.SoDono) return ctx.reply(ctx.mess.adm())
  try {
   const p = await ctx.tokito.groupPermissions(ctx.from)
   const sim = v => v ? 'Sim' : 'Não'
   return ctx.reply(ctx.mess.padraoSucesso({
    titulo: 'PERMISSÕES DO BOT',
    descricao: 'Consulta baseada nos metadados atuais do grupo.',
    detalhe: [
     'Participante: ' + sim(p.member),
     'Administrador: ' + sim(p.admin),
     'Enviar mensagens: ' + sim(p.canSendMessages),
     'Alterar configurações: ' + sim(p.canEditSettings),
     'Adicionar participantes: ' + sim(p.canAddParticipants),
     'Gerenciar participantes: ' + sim(p.canManageParticipants)
    ].join('\n')
   }))
  } catch (error) {
   console.log('[PERMISSOESBOT]', error?.message || error)
   return ctx.reply(ctx.mess.padraoErro({ titulo: "PERMISSOESBOT", descricao: 'Não foi possível consultar este recurso na sessão atual.' }))
  }
 }
})
