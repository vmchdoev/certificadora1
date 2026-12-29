const PREFIX = 'vidaMais'

function read(key, fallback = []) {
  try {
    const value = localStorage.getItem(`${PREFIX}:${key}`)
    return value ? JSON.parse(value) : fallback
  } catch (error) {
    console.error(`Não foi possível ler ${key} do armazenamento local.`, error)
    return fallback
  }
}

function write(key, value) {
  localStorage.setItem(`${PREFIX}:${key}`, JSON.stringify(value))
}

export const storage = {
  listMedicamentos: () => read('medicamentos'),
  saveMedicamentos: (items) => write('medicamentos', items),
  listAlarmes: () => read('alarmes'),
  saveAlarmes: (items) => write('alarmes', items),
  listReceitas: () => read('receitas'),
  saveReceitas: (items) => write('receitas', items),
  listHistorico: () => read('historico'),
  saveHistorico: (items) => write('historico', items)
}

export function createId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`
}
