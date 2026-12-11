// Armas reais e operadores (originais) do jogo.

// dmg: dano por projétil | rpm | mag | reload (s) | spread (rad, quadril) | adsSpread | recoil (rad) | pellets | auto | type
export const WEAPONS = {
  HK416: { name: 'HK416', cal: '5,56×45mm', type: 'rifle', dmg: 34, rpm: 850, mag: 30, mags: 5, reload: 2.4, spread: 0.028, ads: 0.0035, recoil: 0.016, hrecoil: 0.006, auto: true, range: 40, optic: 'holo', len: 0.86, fov: 48, pitch: 1.0 },
  M4_BENELLI: { name: 'Benelli M4', cal: '12 gauge', type: 'shotgun', dmg: 17, pellets: 9, rpm: 240, mag: 7, mags: 4, reload: 0.55, perShell: true, spread: 0.07, ads: 0.05, recoil: 0.05, hrecoil: 0.015, auto: false, range: 9, optic: 'ghost', len: 0.96, fov: 58, pitch: 0.55 },
  MP5: { name: 'MP5A3', cal: '9×19mm', type: 'smg', dmg: 26, rpm: 800, mag: 30, mags: 5, reload: 2.1, spread: 0.03, ads: 0.006, recoil: 0.009, hrecoil: 0.005, auto: true, range: 20, optic: 'reddot', len: 0.68, fov: 55, pitch: 1.35 },
  SCAR: { name: 'FN SCAR-L', cal: '5,56×45mm', type: 'rifle', dmg: 37, rpm: 625, mag: 30, mags: 5, reload: 2.5, spread: 0.027, ads: 0.003, recoil: 0.018, hrecoil: 0.006, auto: true, range: 45, optic: 'acog', len: 0.89, fov: 38, pitch: 0.95 },
  MK14: { name: 'Mk 14 EBR', cal: '7,62×51mm', type: 'dmr', dmg: 64, rpm: 380, mag: 20, mags: 4, reload: 2.8, spread: 0.035, ads: 0.0012, recoil: 0.04, hrecoil: 0.008, auto: false, range: 70, optic: 'acog', len: 1.05, fov: 30, pitch: 0.8 },
  VECTOR: { name: 'KRISS Vector', cal: '.45 ACP', type: 'smg', dmg: 25, rpm: 1100, mag: 25, mags: 5, reload: 2.2, spread: 0.032, ads: 0.006, recoil: 0.008, hrecoil: 0.006, auto: true, range: 16, optic: 'reddot', len: 0.62, fov: 56, pitch: 1.2 },
  UMP45: { name: 'HK UMP45', cal: '.45 ACP', type: 'smg', dmg: 31, rpm: 600, mag: 25, mags: 5, reload: 2.3, spread: 0.03, ads: 0.0055, recoil: 0.012, hrecoil: 0.005, auto: true, range: 20, optic: 'holo', len: 0.69, fov: 55, pitch: 1.1 },
  AK12: { name: 'AK-12', cal: '5,45×39mm', type: 'rifle', dmg: 36, rpm: 700, mag: 30, mags: 5, reload: 2.6, spread: 0.03, ads: 0.0035, recoil: 0.019, hrecoil: 0.008, auto: true, range: 40, optic: 'reddot', len: 0.94, fov: 50, pitch: 0.9, curved: true },
  SAIGA: { name: 'Saiga-12K', cal: '12 gauge', type: 'shotgun', dmg: 16, pellets: 9, rpm: 300, mag: 10, mags: 3, reload: 2.9, spread: 0.075, ads: 0.055, recoil: 0.045, hrecoil: 0.016, auto: false, range: 9, optic: 'reddot', len: 0.9, fov: 58, pitch: 0.6, curved: true },
  P90: { name: 'FN P90', cal: '5,7×28mm', type: 'smg', dmg: 24, rpm: 900, mag: 50, mags: 4, reload: 2.7, spread: 0.03, ads: 0.006, recoil: 0.007, hrecoil: 0.004, auto: true, range: 22, optic: 'reddot', len: 0.5, fov: 56, pitch: 1.4, bullpup: true },
  GLOCK: { name: 'Glock 17', cal: '9×19mm', type: 'pistol', dmg: 27, rpm: 420, mag: 17, mags: 4, reload: 1.7, spread: 0.035, ads: 0.008, recoil: 0.022, hrecoil: 0.006, auto: false, range: 18, optic: 'iron', len: 0.2, fov: 62, pitch: 1.3 },
  P226: { name: 'SIG P226', cal: '9×19mm', type: 'pistol', dmg: 29, rpm: 400, mag: 15, mags: 4, reload: 1.8, spread: 0.034, ads: 0.0075, recoil: 0.024, hrecoil: 0.006, auto: false, range: 18, optic: 'iron', len: 0.2, fov: 62, pitch: 1.25 },
  USP45: { name: 'HK USP .45', cal: '.45 ACP', type: 'pistol', dmg: 35, rpm: 360, mag: 12, mags: 4, reload: 1.8, spread: 0.036, ads: 0.008, recoil: 0.03, hrecoil: 0.008, auto: false, range: 18, optic: 'iron', len: 0.21, fov: 62, pitch: 1.0 },
};

export const ATTACKERS = [
  {
    id: 'vulto', name: 'VULTO', real: 'Sgt. Iara Monteiro', origin: 'Brasil · BOPE', role: 'Reconhecimento',
    look: { camo: 'multicam', cols: [[96, 104, 70], [128, 112, 80], [70, 74, 50], [150, 136, 100]], pants: 'same', vest: 'plate', vestCol: 0x5c5a3e, head: 'boonie', headCol: 0x6a6a48, face: 'paint', skin: 0x6b4a36, gear: ['sensors', 'pouchL'], build: 0.95 },
    color: 0x2fd3ff, primary: 'HK416', secondary: 'GLOCK', speed: 1.06, armor: 1,
    ability: { key: 'pulse', name: 'Pulso Sísmico', charges: 3, desc: 'Crava um sensor no chão que lê vibrações de passos: revela todos os defensores num raio de 15 m através das paredes por 5 s para todo o time.' },
    gadget: 'flash', bio: 'Rastreadora de selva. Lê o prédio como lê a mata.',
  },
  {
    id: 'trovao', name: 'TROVÃO', real: 'Cb. Diego Arantes', origin: 'Brasil · COT/PF', role: 'Brecha pesada',
    look: { camo: 'woodland', cols: [[70, 66, 50], [44, 46, 36], [96, 84, 60], [30, 28, 24]], pants: 'same', vest: 'heavy', vestCol: 0x4a4636, head: 'faceshield', headCol: 0x3a3a30, face: 'balaclava', skin: 0x8a6048, gear: ['charges', 'toolbelt'], build: 1.12 },
    color: 0xffa21f, primary: 'M4_BENELLI', secondary: 'P226', speed: 0.94, armor: 0.85,
    ability: { key: 'breach', name: 'Carga Hidráulica', charges: 2, desc: 'Fixa uma carga de corte hidráulico em parede macia, reforçada ou barricada e abre um rombo de 3 m. Única forma de atravessar paredes reforçadas. Pressione F de novo para detonar.' },
    gadget: 'flash', bio: 'Ex-engenheiro de demolição. Nenhuma parede é definitiva.',
  },
  {
    id: 'egide', name: 'ÉGIDE', real: 'Ten. Hana Kobayashi', origin: 'Japão · SAT', role: 'Médica de combate',
    look: { camo: 'digital', cols: [[52, 64, 86], [36, 44, 62], [74, 86, 104], [26, 30, 42]], pants: 'same', vest: 'medic', vestCol: 0x2c3444, head: 'cap', headCol: 0x1e2636, face: 'bare', skin: 0xc49a7a, gear: ['medpack', 'pouchL'], build: 0.92 },
    color: 0x6dff8a, primary: 'MP5', secondary: 'GLOCK', speed: 1.0, armor: 1,
    ability: { key: 'stim', name: 'Estimulante de Campo', charges: 4, desc: 'Injeta em si ou no aliado à frente: +45 de vida, estanca sangramentos e recupera membros feridos. Ordene pelo Modo Comando para curar quem precisa.' },
    gadget: 'smoke', bio: 'Cirurgiã de trauma que trocou o hospital pela linha de frente.',
  },
  {
    id: 'nevoa', name: 'NÉVOA', real: 'Sgt. Mila Novak', origin: 'Polônia · GROM', role: 'Ocultação térmica',
    look: { camo: 'urban', cols: [[118, 120, 124], [84, 86, 90], [150, 152, 154], [56, 58, 62]], pants: 'same', vest: 'rig', vestCol: 0x3c3f44, head: 'hood', headCol: 0x4a4d52, face: 'thermal', skin: 0xd8b49a, gear: ['canisters', 'pouchL'], build: 0.94 },
    color: 0xc9c9ff, primary: 'SCAR', secondary: 'USP45', speed: 1.0, armor: 1,
    ability: { key: 'smoke', name: 'Fumaça + Visor Térmico', charges: 3, desc: 'Lança granadas de fumaça espessa. Seu visor térmico enxerga corpos quentes através da fumaça e no escuro (passivo, até 25 m).' },
    gadget: 'flash', bio: 'Some na fumaça e aparece do lado errado da sala.',
  },
  {
    id: 'falcao', name: 'FALCÃO', real: 'Sgt. Omar Haddad', origin: 'Jordânia · SRR', role: 'Atirador / anti-gadget',
    look: { camo: 'tiger', cols: [[150, 128, 90], [96, 78, 52], [184, 162, 120], [62, 50, 34]], pants: 'same', vest: 'plate', vestCol: 0x7a6748, head: 'shemagh', headCol: 0xb4a07c, face: 'goggles', skin: 0x9a6c4c, gear: ['ghillie', 'antenna'], build: 1.0 },
    color: 0xff5ec8, primary: 'MK14', secondary: 'USP45', speed: 0.98, armor: 0.95,
    ability: { key: 'emp', name: 'Granada EMP', charges: 2, desc: 'Pulso eletromagnético de 8 m: destrói câmeras, minas e cancela o sensor de batimentos inimigo. Prepara o caminho para a invasão.' },
    gadget: 'frag', bio: 'Paciência de atirador de elite, precisão cirúrgica.',
  },
];

export const DEFENDERS = [
  {
    id: 'muralha', name: 'MURALHA', real: 'Sgt. Bruna Teixeira', origin: 'Brasil · GATE', role: 'Fortificação',
    look: { camo: 'solid', cols: [[38, 40, 44], [34, 36, 40], [44, 46, 50], [30, 32, 36]], pants: 'same', vest: 'heavy', vestCol: 0x2a2c30, head: 'faceshield', headCol: 0x26282c, face: 'balaclava', skin: 0x7a5038, gear: ['plates', 'toolbelt'], build: 1.1 },
    color: 0xff4040, primary: 'VECTOR', secondary: 'GLOCK', speed: 0.92, armor: 0.82,
    ability: { key: 'reinforce', name: 'Reforço Balístico', charges: 6, desc: 'Reforça paredes macias com placas de aço: ficam imunes a tiros e explosivos comuns. Só a carga hidráulica as atravessa.' },
    gadget: 'frag', bio: 'Transforma qualquer cômodo num cofre.',
  },
  {
    id: 'arapuca', name: 'ARAPUCA', real: 'Cb. Tomás Ferreira', origin: 'Portugal · GOE', role: 'Armadilhas',
    look: { camo: 'flecktarn', cols: [[58, 62, 44], [34, 38, 28], [86, 78, 54], [22, 22, 18]], pants: 'same', vest: 'rig', vestCol: 0x3a3e2c, head: 'beanie', headCol: 0x2c2e26, face: 'goggles', skin: 0xb98a6a, gear: ['mines', 'backpack'], build: 1.0 },
    color: 0xffd23f, primary: 'UMP45', secondary: 'P226', speed: 1.0, armor: 1,
    ability: { key: 'trap', name: 'Mina de Choque', charges: 3, desc: 'Mina de pressão quase invisível no chão. Quem pisa toma 35 de dano, fica atordoado e é revelado para a equipe.' },
    gadget: 'frag', bio: 'Pensa três passos à frente do invasor.',
  },
  {
    id: 'sentinela', name: 'SENTINELA', real: 'Sgt. Ana Kowalczyk', origin: 'EUA · HRT', role: 'Vigilância',
    look: { camo: 'digital', cols: [[54, 58, 62], [34, 36, 40], [76, 80, 84], [22, 24, 26]], pants: 'same', vest: 'plate', vestCol: 0x23262a, head: 'nvg', headCol: 0x1e2024, face: 'bare', skin: 0xe0bca2, gear: ['antenna', 'tablet'], build: 0.97 },
    color: 0x45ffd2, primary: 'AK12', secondary: 'USP45', speed: 1.0, armor: 0.95,
    ability: { key: 'camera', name: 'Câmera Blindada', charges: 2, desc: 'Fixa uma câmera de visão noturna na parede. Atacantes no campo de visão são marcados para toda a equipe em tempo real.' },
    gadget: 'frag', bio: 'Vê o prédio inteiro sem sair do lugar.',
  },
  {
    id: 'brasa', name: 'BRASA', real: 'Sd. Rafael Quintero', origin: 'México · FES', role: 'Negação de área',
    look: { camo: 'tiger', cols: [[46, 42, 36], [64, 44, 32], [28, 26, 22], [74, 54, 38]], pants: 'solid', vest: 'rig', vestCol: 0x3a2e26, head: 'gasmask', headCol: 0x2a2826, face: 'gasmask', skin: 0x8a5a3e, gear: ['fueltank'], build: 1.05 },
    color: 0xff7a1a, primary: 'SAIGA', secondary: 'GLOCK', speed: 0.96, armor: 0.9,
    ability: { key: 'fire', name: 'Granada Incendiária', charges: 2, desc: 'Termita que incendeia uma área de 3 m por 10 s. Fecha corredores e expulsa invasores de cobertura.' },
    gadget: 'frag', bio: 'Se não dá pra segurar a porta, ele incendeia ela.',
  },
  {
    id: 'espectro', name: 'ESPECTRO', real: 'Ten. Lars Eriksen', origin: 'Noruega · FSK', role: 'Inteligência',
    look: { camo: 'arctic', cols: [[150, 156, 162], [110, 116, 124], [190, 194, 198], [70, 76, 84]], pants: 'solid', vest: 'plate', vestCol: 0x2e3238, head: 'helmet', headCol: 0x3a3f46, face: 'skull', skin: 0xe8c8b0, gear: ['dish', 'pouchL'], build: 1.02 },
    color: 0xa36bff, primary: 'P90', secondary: 'P226', speed: 1.04, armor: 1,
    ability: { key: 'heartbeat', name: 'Sensor de Batimentos', charges: 4, desc: 'Varredura cardíaca de 20 m: revela atacantes através de paredes por 4 s para toda a equipe.' },
    gadget: 'frag', bio: 'Ouve um coração acelerado a vinte metros.',
  },
];

export const ALL_OPS = [...ATTACKERS, ...DEFENDERS];
