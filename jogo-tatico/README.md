# LINHA VERMELHA — Resgate Tático 5v5 (3D)

Jogo de tiro tático em primeira pessoa, 5 contra 5, feito em JavaScript com **Three.js**.
Um time **ataca** um armazém para resgatar um refém; o outro **defende** o cativeiro.
Você joga com um operador e os outros 9 são bots com IA.

## Como jogar

Abra `index.html` no navegador (Chrome/Edge/Firefox). Não precisa de servidor: todo o jogo está em `dist/game.js`.

Para editar o código-fonte (`src/`) e gerar o pacote de novo:

```bash
npm install
npm run build   # gera dist/game.js
npm run dev     # recompila automaticamente ao salvar
```

## O diferencial

- **Modo Comando (tecla T)** — o tempo desacelera para 12%, a câmera sobe acima do prédio (o teto some), e você vê a inteligência do time: inimigos avistados, tiros ouvidos, refém e extração. Selecione operadores (1–4, 5 = todos) e clique no mapa para mover, abrir brecha com a carga do Trovão, lançar granadas, fumaça, EMP, incendiária ou mandar a médica curar alguém. Um FPS com camada de tática em tempo real.
- **Transferência de comando** — ao morrer, aperte Espaço e assuma um operador vivo do seu esquadrão.
- **Eco sonoro** — áudio 3D (HRTF) 100% procedural com oclusão: tiros atrás de paredes soam abafados, e indicadores sutis mostram de onde veio o som.
- **Balística realista** — tiro na cabeça mata, ferimento na perna faz mancar, no braço piora o recuo, ferimentos fortes sangram até aplicar torniquete (H). Projéteis atravessam drywall e barricadas perdendo energia; supressão desfoca a visão.
- **Destruição** — paredes macias explodem com a carga hidráulica, barricadas quebram a tiros ou coronhadas, janelas estilhaçam, paredes reforçadas só cedem à carga do Trovão.

## Operadores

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
- `src/models.js` — armas, operadores e refém modelados proceduralmente
- `src/effects.js` — partículas, decalques, traçantes, cápsulas e destroços
- `src/audio.js` — sons sintetizados com Web Audio
- `src/textures.js` — texturas procedurais com mapas de normal
