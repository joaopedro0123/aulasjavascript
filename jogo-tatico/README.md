# LINHA VERMELHA — Resgate Tático 5v5 (3D)

Jogo de tiro tático em primeira pessoa, 5 contra 5, feito em JavaScript com **Three.js**.
Um time **ataca** um armazém para resgatar um refém; o outro **defende** o cativeiro.
Você joga com um operador e os outros 9 são bots com IA.

## Como jogar

### Solo contra bots (sem instalar nada)

Abra `index.html` no navegador (Chrome/Edge/Firefox/Safari). Todo o jogo está em `dist/game.js`.
Sem servidor, seu perfil de convidado (XP, abates, vitórias) fica salvo só neste navegador.

### Online com amigos + contas no banco de dados

O servidor (`server/server.mjs`) entrega o jogo, guarda as contas num banco **SQLite** e cria as salas multiplayer via **WebSocket**. Precisa de Node.js 22.13 ou mais novo.

```bash
npm install
npm run build   # gera dist/game.js
npm start       # http://localhost:8080 (use PORT=3000 npm start para mudar a porta)
```

- Abra `http://localhost:8080` e vá em **CONTA** para criar sua conta ou entrar. As senhas são guardadas com hash `scrypt` e sal, nunca em texto puro; a sessão usa um token aleatório que expira em 30 dias.
- Em **MULTIPLAYER ONLINE**, crie uma sala e passe o código para os amigos, ou entre numa sala aberta. Cada pessoa escolhe lado e operador; as vagas que sobram viram bots. O criador da sala hospeda a simulação.
- Para jogar pela Internet, hospede o servidor num lugar acessível (uma VPS, Render, Railway, Fly.io…) ou abra a porta no roteador e passe o endereço. Quem abrir o `index.html` local pode apontar para o servidor em **CONTA → Endereço do servidor**.
- O banco fica em `server/linha-vermelha.db` (mude com `DB_PATH`). Ele guarda usuários, sessões e o histórico de partidas, e é a base do ranking.

### Na página publicada no Claude

Ali o perfil usa sua conta Claude (você só escolhe um codinome). Quem abre o mesmo link pode criar e entrar em salas sem servidor próprio.

### Celular e tablet

Os controles de toque são ativados automaticamente:

- analógico virtual à esquerda (empurre até a borda para correr);
- arrastar na tela para mirar;
- botão de fogo que também mira ao arrastar;
- botões de mira, recarregar, agachar, habilidade, granada, inclinar, Modo Comando e pausa.

Os botões de soltar o refém, de torniquete e de assumir operador só aparecem quando podem ser usados. Jogue com o aparelho na horizontal; no celular os gráficos começam no modo Baixo.

### Desenvolvimento

```bash
npm run dev     # recompila automaticamente ao salvar
```

## O diferencial

- **Modo Comando (tecla T)** — o tempo desacelera para 12%, a câmera sobe acima do prédio (o teto some), e você vê a inteligência do time: inimigos avistados, tiros ouvidos, refém e extração. Selecione operadores (1–4, 5 = todos) e clique no mapa para mover, abrir brecha com a carga do Trovão, lançar granadas, fumaça, EMP, incendiária ou mandar a médica curar alguém. Um FPS com camada de tática em tempo real.
- **Transferência de comando** — ao morrer, aperte Espaço e assuma um operador vivo do seu esquadrão.
- **Eco sonoro** — áudio 3D (HRTF) 100% procedural com oclusão: tiros atrás de paredes soam abafados, e indicadores sutis mostram de onde veio o som.
- **Balística realista** — tiro na cabeça mata, ferimento na perna faz mancar, no braço piora o recuo, ferimentos fortes sangram até aplicar torniquete (H). Projéteis atravessam drywall e barricadas perdendo energia; supressão desfoca a visão.
- **Destruição** — paredes macias explodem com a carga hidráulica, barricadas quebram a tiros ou coronhadas, janelas estilhaçam, paredes reforçadas só cedem à carga do Trovão.

## Operadores

Cada operador tem visual próprio: camuflagem real gerada proceduralmente e equipamento exclusivo nas costas e na cintura. Os padrões de camuflagem são multicam, woodland, tigre, digital, urbano, flecktarn, ártico e liso. Também variam:

- o equipamento da cabeça: chapéu boonie, capacete com escudo facial, boné com headset, capuz com visor térmico, shemagh, NVG quádruplo, gorro, máscara de gás e máscara balística;
- o colete (placas com fitas MOLLE, chest rig, colete pesado com ombreiras, colete de médica), com porta-carregadores, rádio, cinto de combate, coldre de perna, joelheiras, botas com sola e luvas com protetor de dedos;
- o porte físico.

Os soldados têm articulações no quadril, joelho e tornozelo e uma animação de marcha procedural: o pé fica no chão durante o apoio e o joelho dobra no balanço. A passada segue a direção real do movimento, então eles andam de lado e de costas. Na corrida há fase de voo e inclinação do tronco; também existem o andar agachado, o ajoelhar parado, passinhos ao girar no lugar e respiração em repouso. A cabeça fica estabilizada enquanto o corpo balança.

## Mapa

Cada cômodo tem acabamento próprio: tinta com sujeira perto do chão, rodapé, lambri na recepção, azulejo na cozinha, forro de placas no escritório e vigas metálicas aparentes na garagem e no depósito. As passagens têm batentes e vergas. Os móveis são modelados em detalhe e servem de cobertura:

- carro com placa;
- viatura com giroflex;
- racks de servidor;
- estantes industriais;
- bancada com pegboard e armário de ferramentas;
- arquivos de aço;
- geladeira, fogão, pia e armários;
- mesa de jantar;
- vasos de planta;
- paletes;
- condensadoras de ar;
- sacos de areia;
- gerador.

Também há detalhes que não bloqueiam a passagem:

- dentro do prédio:
  - quadros, relógios e arandelas;
  - câmeras de segurança e letreiro na recepção;
  - colchão e tripé com câmera no cativeiro;
  - manchas de óleo e talha de corrente na garagem;
  - papéis espalhados pelo chão;
- fachada e telhado:
  - rodapé de concreto e peitoris na fachada;
  - calhas e fiação até os postes;
  - caixa d'água e antena no telhado;
- na rua:
  - fita de isolamento da polícia, cones, sacos de lixo, bueiros e faixas.

O que é pendurado em parede destrutível cai junto com ela. Peças estáticas são agrupadas por material (`src/merge.js`) para manter a taxa de quadros.

| Ataque | Função | Habilidade | Arma |
|---|---|---|---|
| VULTO | Reconhecimento | Pulso Sísmico: revela defensores a 15 m através das paredes | HK416 |
| TROVÃO | Brecha pesada | Carga Hidráulica: abre rombo de 3 m, inclusive em parede reforçada | Benelli M4 |
| ÉGIDE | Médica | Estimulante: +45 de vida, estanca sangramento | MP5A3 |
| NÉVOA | Ocultação | Fumaça + visor térmico que enxerga através dela | FN SCAR-L |
| FALCÃO | Atirador / anti-gadget | Granada EMP: destrói câmeras e minas | Mk 14 EBR |

| Defesa | Função | Habilidade | Arma |
|---|---|---|---|
| MURALHA | Fortificação | Reforço Balístico em paredes macias | KRISS Vector |
| ARAPUCA | Armadilhas | Mina de choque: dano, atordoamento e revelação | HK UMP45 |
| SENTINELA | Vigilância | Câmera blindada que marca invasores | AK-12 |
| BRASA | Negação de área | Granada incendiária | Saiga-12K |
| ESPECTRO | Inteligência | Sensor de batimentos a 20 m | FN P90 |

## Controles

WASD mover · Shift correr / prender respiração · C agachar · Alt andar em silêncio · Q/E inclinar ·
clique esquerdo atirar · clique direito mirar · R recarregar · 1/2 trocar arma · F habilidade ·
G granada · V coronhada · X resgatar refém · H torniquete · L lanterna · T Modo Comando · Tab placar.

## Estrutura

- `src/map.js` — mapa em grade, colisão, linha de visão (DDA 3D), A* e geometria
- `src/world.js` — cenário, luzes, chuva, relâmpagos, céu e pós-processamento
- `src/game.js` — rodadas, jogador, IA dos bots, balística, habilidades, Modo Comando e HUD
- `src/models.js` — armas, operadores e refém modelados proceduralmente, e a animação de marcha
- `src/props.js` — móveis e veículos do mapa
- `src/decor.js` — detalhes de parede, chão, fachada, telhado e rua
- `src/merge.js` — agrupamento de malhas estáticas por material
- `src/effects.js` — partículas, decalques, traçantes, cápsulas e destroços
- `src/audio.js` — sons sintetizados com Web Audio
- `src/textures.js` — texturas procedurais com mapas de normal e camuflagens
- `src/net.js` — contas (servidor / Claude / convidado) e transporte das salas
- `src/netgame.js` — partida em rede: o anfitrião simula, os convidados enviam entradas e recebem instantâneos e eventos
- `src/online.js` — telas de conta, ranking, salas e lobby
- `src/touch.js` — controles de toque para celular
- `server/server.mjs` — servidor HTTP + API de contas (SQLite) + salas WebSocket
