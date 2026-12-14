'use strict'
const fs = require('fs')
const path = require('path')
const crypto = require('crypto')

// Reconhece o formato real, sem converter a mídia nem confiar na extensão.
const formato = b => {
  if (!Buffer.isBuffer(b) || b.length < 12) return null
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { tipo: 'image', mimetype: 'image/jpeg' }
  if (b.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) return { tipo: 'image', mimetype: 'image/png' }
  if (b.toString('ascii',4,8) === 'ftyp' && !['heic','heix','hevc','hevx','mif1','msf1','avif','avis','qt  '].includes(b.toString('ascii',8,12))) return { tipo: 'video', mimetype: 'video/mp4' }
  return null
}

const salvar = (dir, buffer, esperado) => {
  const info = formato(buffer)
  if (!info || info.tipo !== esperado) throw Object.assign(new Error('Formato inválido'), { code: 'MENU_FORMATO' })
  fs.mkdirSync(dir, { recursive: true })
  const video = path.join(dir, 'fotomenu.mp4')
  const imagem = path.join(dir, 'fotomenu.png')
  // Mantém os nomes históricos, inclusive para JPEG, para os menus existentes.
  const destino = info.tipo === 'video' ? video : imagem
  const outro = info.tipo === 'video' ? imagem : video
  const temp = destino + '.' + crypto.randomBytes(8).toString('hex') + '.tmp'
  try {
    fs.writeFileSync(temp, buffer, { flag: 'wx' })
    fs.renameSync(temp, destino)
    try { fs.unlinkSync(outro) } catch (err) { if (err.code !== 'ENOENT') throw err }
  } finally {
    try { fs.unlinkSync(temp) } catch {}
  }
  return info
}
module.exports = { formato, salvar }
