/*
 * TOKITO BOT V10 - verificação silenciosa de dependências
 * Author: Dylan Modz
 */

const fs = require('fs')
const path = require('path')
const { spawnSync } = require('child_process')

const raiz = path.resolve(__dirname, '..', '..', '..')
const packageFile = path.join(raiz, 'package.json')

const lerPackage = () => {
  try {
    return JSON.parse(
      fs.readFileSync(packageFile, 'utf8')
    )
  } catch {
    return {
      dependencies: {}
    }
  }
}

// A Stone vem do GitHub por commit. Sem esta conferência, o !update troca o
// package.json mas continua usando a Stone que já estava instalada.
const STONE = {
  commit: 'cc372c845a2cd9e9e2ed2cc074c00c3970633e09',
  versao: '1.1.6',
  arquivo: path.join('lib', 'VoIP', 'calls.js')
}

const stoneDesatualizada = () => {
  const esperada = String(lerPackage().dependencies?.['@stone-wpp/ofc'] || '')
  if (!esperada.endsWith('#' + STONE.commit)) return false

  try {
    const pasta = path.join(raiz, 'node_modules', '@stone-wpp', 'ofc')
    const instalada = JSON.parse(fs.readFileSync(path.join(pasta, 'package.json'), 'utf8'))
    return instalada.version !== STONE.versao || !fs.existsSync(path.join(pasta, STONE.arquivo))
  } catch {
    return true
  }
}

// Se a internet cair no meio da troca, o bot liga com a Stone antiga
// em vez de ficar parado, e tenta de novo no próximo início.
const seguirComStoneAntiga = (ausentes) => {
  if (!ausentes.length || ausentes.some(nome => nome !== '@stone-wpp/ofc')) return false
  if (!stoneDesatualizada()) return false

  try {
    require.resolve('@stone-wpp/ofc', { paths: [raiz] })
  } catch {
    return false
  }

  console.log('\x1b[43;30;1m AVISO - TOKITO \x1b[0m - Não consegui atualizar a Stone agora. Vou ligar com a versão instalada e tento de novo no próximo início.')
  return true
}

const armazenamentoCompartilhadoAndroid = () => {
  const cwd = raiz.replace(/\\/g, '/')

  return (
    cwd === '/sdcard' ||
    cwd.startsWith('/sdcard/') ||
    cwd === '/storage/emulated/0' ||
    cwd.startsWith('/storage/emulated/0/')
  )
}

const faltando = () => {
  const pkg = lerPackage()

  const deps = Object.keys(
    pkg.dependencies || {}
  )

  const ausentes = deps.filter((nome) => {
    try {
      require.resolve(nome, { paths: [raiz] })
      return false
    } catch {
      return true
    }
  })

  // Uma dependência pode existir, mas estar em versão mais antiga.
  // O Tokito fixa a versão da Stone no package.json; o comando update
  // deve instalar exatamente essa versão quando ela mudar.
  const versaoStoneEsperada = String(pkg.dependencies?.['@stone-wpp/ofc'] || '').trim()
  if (versaoStoneEsperada && /^\d+\.\d+\.\d+(?:-[\w.]+)?$/.test(versaoStoneEsperada) &&
      !ausentes.includes('@stone-wpp/ofc')) {
    let versaoStoneInstalada = ''
    try {
      const arquivo = path.join(raiz, 'node_modules', '@stone-wpp', 'ofc', 'package.json')
      versaoStoneInstalada = String(JSON.parse(fs.readFileSync(arquivo, 'utf8')).version || '').trim()
    } catch {}
    if (versaoStoneInstalada !== versaoStoneEsperada) {
      ausentes.push('@stone-wpp/ofc')
    }
  }

  // Confere a versão e os módulos esperados da Stone WPP.
  if (versaoStoneEsperada === '1.1.2' &&
      !ausentes.includes('@stone-wpp/ofc')) {
    try {
      const pastaStone = path.join(raiz, 'node_modules', '@stone-wpp', 'ofc')
      const instalada = JSON.parse(fs.readFileSync(path.join(pastaStone, 'package.json'), 'utf8'))
      if (instalada.version !== '1.1.2' ||
          !fs.existsSync(path.join(pastaStone, 'lib', 'Socket', 'stone-group-queries.js')) ||
          !fs.existsSync(path.join(pastaStone, 'lib', 'Socket', 'stone-message-actions.js')) ||
          !fs.readFileSync(path.join(pastaStone, 'lib', 'VoIP', 'Engine', 'media', 'WaAudioEngine.js'), 'utf8').includes('getLiveAudioStats') ||
          !fs.existsSync(path.join(pastaStone, 'lib', 'Utils', 'stone-newsletter-media.js')) ||
          !fs.readFileSync(path.join(pastaStone, 'lib', 'VoIP', 'Media', 'call', 'WaCallMediaPlane.js'), 'utf8').includes('scheduleRelayRecovery')) {
        ausentes.push('@stone-wpp/ofc')
      }
    } catch {
      ausentes.push('@stone-wpp/ofc')
    }
  }

  if (stoneDesatualizada() && !ausentes.includes('@stone-wpp/ofc')) {
    ausentes.push('@stone-wpp/ofc')
  }

  // Reinstala a biblioteca quando a versao local ainda nao possui
  // os sinais de seguranca utilizados pelo Anti-Invisivel.
  const monitor = path.join(raiz, 'DADOS_TOKITO', 'sistemas', 'antiinvisivel.js')
  const recepcao = path.join(raiz, 'node_modules', '@stone-wpp', 'ofc', 'lib', 'Socket', 'messages-recv.js')

  if (fs.existsSync(monitor) && !ausentes.includes('@stone-wpp/ofc')) {
    try {
      const codigo = fs.readFileSync(recepcao, 'utf8')
      if (!codigo.includes('tokito.security.ciphertext') ||
          (versaoStoneEsperada.includes('#a899f2a63acab6568692497adc100c5015963ce1') && (!codigo.includes('shouldObserveCiphertext') || !fs.readFileSync(path.join(raiz, 'node_modules', '@stone-wpp', 'ofc', 'lib', 'VoIP', 'Media', 'call', 'WaCallMediaPlane.js'), 'utf8').includes('scheduleRelayRecovery'))))
        ausentes.push('@stone-wpp/ofc')
    } catch {
      ausentes.push('@stone-wpp/ofc')
    }
  }

  return ausentes
}

const instalar = (opcoes = {}) => {
  const force = opcoes.force === true
  const ausentes = faltando()

  if (!ausentes.length && !force) {
    return {
      ok: true,
      installed: false,
      missing: []
    }
  }

  if (ausentes.length) {
    console.log(
      `\x1b[43;30;1m AVISO - TOKITO \x1b[0m - Módulos ausentes: ${ausentes.join(', ')}`
    )
  }

  console.log(
    '\x1b[41;97;1m INFO - TOKITO \x1b[0m - Instalando as dependências necessárias...'
  )

  const comando =
    process.platform === 'win32'
      ? 'npm.cmd'
      : 'npm'

  const argumentos = [
    'install',
    '--allow-git=root',
    '--no-audit',
    '--no-fund',
    ...(armazenamentoCompartilhadoAndroid()
      ? ['--no-bin-links']
      : [])
  ]

  const run = spawnSync(
    comando,
    argumentos,
    {
      cwd: raiz,
      stdio: 'inherit',

      env: {
        ...process.env,
        npm_config_allow_git: 'root'
      }
    }
  )

  if (run.error) {
    console.error(
      '\x1b[41;97;1m ERRO - TOKITO \x1b[0m - Não foi possível iniciar o npm.'
    )

    return {
      ok: seguirComStoneAntiga(faltando()),
      installed: false,
      missing: ausentes
    }
  }

  if (run.status !== 0) {
    return {
      ok: seguirComStoneAntiga(faltando()),
      installed: false,
      missing: ausentes
    }
  }

  const restantes = faltando()

  return {
    ok: restantes.length === 0 || seguirComStoneAntiga(restantes),
    installed: true,
    missing: restantes
  }
}

// O reinício do !update sobe direto a conexão, sem passar pela verificação geral.
const garantirStone = () => {
  try {
    if (stoneDesatualizada()) instalar()
  } catch (error) {
    console.error(`\x1b[41;97;1m ERRO - TOKITO \x1b[0m - Falha ao conferir a Stone: ${error?.message || error}`)
  }
}

if (require.main === module) {
  const deveInstalar =
    process.argv.includes('--install')

  const force =
    process.argv.includes('--force')

  const ausentes = faltando()

  if (!ausentes.length && !force) {
    process.exit(0)
  }

  if (!deveInstalar) {
    console.log(
      ausentes.join('\n')
    )

    process.exit(10)
  }

  const resultado = instalar({
    force
  })

  if (!resultado.ok) {
    console.error(
      `\x1b[41;97;1m ERRO - TOKITO \x1b[0m - Ainda faltam módulos: ${resultado.missing.join(', ')}`
    )

    process.exit(1)
  }

  process.exit(0)
}

module.exports = {
  faltando,
  instalar,
  garantirStone
}
