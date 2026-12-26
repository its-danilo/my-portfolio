"use client";

import CaseNav from '@/components/case-nav';
import Footer from '@/components/footer';
import RelatedProjects, { type RelatedProject } from '@/components/related-projects';
import { useLanguage, type Localized } from '@/lib/i18n';
import CameraSection from './camera-section';
import ServerSection from './server-section';

const stack = ['Python', 'Tuya LAN protocol 3.5', 'Infrared (Gree, NEC, Samsung32)', 'systemd', 'GTK 4', 'libadwaita', 'Kotlin', 'Jetpack Compose', 'Armbian', 'Tailscale', 'go2rtc', 'Vosk', 'faster-whisper'];

const related: RelatedProject[] = [
  { title: { en: '3D Room', pt: 'Quarto 3D' }, text: { en: 'the playable twin of the room, whose lamp switches the real bulb', pt: 'o gêmeo jogável do quarto, cuja luminária acende a lâmpada de verdade' }, href: '/room-3d' },
  { title: { en: 'My Desktop', pt: 'Meu Desktop' }, text: { en: 'the PC the automations drive, and the reserve that takes the house over when the box is down', pt: 'o PC que as automações comandam, e a reserva que assume a casa quando a caixa cai' }, href: '/desktop' },
  { title: 'Dragole', text: { en: 'the water reminder that opens from the water tank in the drawing', pt: 'o lembrete de água que se abre pela caixa d’água do desenho' }, href: '/dragole' },
]

type Shot = { image: string; title: string; text: string };

const en = {
  category: 'Smart home / Full-stack IoT',
  intro:
    'Everything smart in my home, joined into one system I control from my desktop, my phone and my voice. Two Wi-Fi bulbs, the air conditioners and TVs of three rooms, a pan-and-tilt camera and the PC itself feed one service, which runs on a TV box turned home server. It follows a light curve through the day, respects the hours when my grandmother sleeps in the room and runs automations I write myself, like "while the movie is on, dim the light, cool the room and send the sound to the TV, then put it all back". Everything runs at home, with no cloud.',
  originTitle: 'Why one project',
  origin:
    'It started as two separate things: the room camera, and a cheap RGB bulb I wanted to control without the vendor app. They kept needing each other (the camera knows when I leave home, the bulb should turn off when I do), so I merged them into one service and one app. Then a few infrared blasters brought in the air conditioners and the TVs of three rooms, and automations that can touch any of them. The last step was the look: the menus gave way to a drawing of the house itself.',
  flow: ['Bulbs, ACs, TVs, camera, PC', 'Home service (Python, on the TV box)', 'Automations', 'Local API', 'Desktop app · Android app · voice'],
  sections: [
    { id: 'app', label: 'The app' },
    { id: 'automacoes', label: 'Automations' },
    { id: 'lampada', label: 'The bulbs' },
    { id: 'ar-tv', label: 'AC and TV' },
    { id: 'camera', label: 'Room camera' },
    { id: 'servidor', label: 'Home server' },
    { id: 'pico', label: 'Pico W watchdog' },
    { id: 'apps', label: 'The phone app' },
  ],
  note: 'For privacy, the app screens come from the interactive prototype the apps were built from, with made-up data; the apps are in Portuguese. The code lives in private repositories; addresses, keys and the rooms themselves are left out.',
  facts: [
    { value: '0', label: 'calls to any vendor cloud: the bulbs, the ACs and the TVs are driven over the local network' },
    { value: '13 → 7', label: 'triggers and kinds of action (13 of them on the PC) for "when › if › do" automations' },
    { value: '329', label: 'automated tests, run before every install on the box and on the PC' },
  ],
  appEyebrow: 'The desktop app',
  appTitle: 'The house, drawn in cross-section',
  appText:
    'A native GTK 4 and libadwaita app whose home screen is the house itself, cut open. Each room glows with the real color of its lamp, the TV lights up when it is on, the AC blows, and the sky follows the hour of the day. A sentence sums it all up: what is on, and where. Everything outside the light takes its colors from my desktop theme. I tried the idea first as an interactive prototype in plain HTML, covering every function the apps already had, and only then rebuilt them.',
  appShots: [
    { image: '/smart-home/corte-pc-casa.webp', title: 'The house', text: 'The drawing is the menu: click a room and its controls open on the right. The lamp in the drawing has the color and brightness of the real one.' },
    { image: '/smart-home/corte-pc-sala.webp', title: 'Light and scenes', text: 'The living room set for a movie. One tap for a whole mood, plus moving scenes and the ones I create.' },
    { image: '/smart-home/corte-pc-ar.webp', title: 'Air conditioning', text: 'A ruler from 16 to 30°, mode and fan. Here “Freeze” is on in all three rooms, and the drawing blows cold air.' },
    { image: '/smart-home/corte-pc-tvbox.webp', title: 'The TV box', text: 'A full remote for the living room’s Android box, which can also borrow the PC’s keyboard and mouse to type on the TV.' },
    { image: '/smart-home/corte-pc-num.webp', title: 'Statistics', text: 'Hours of light, AC and TV, energy, sleep goals and the health of the home server, over a week, a month or a year.' },
    { image: '/smart-home/corte-pc-auto.webp', title: 'Automations', text: 'Mine on the left, what the house already does by itself on the right, and what ran last.' },
  ] as Shot[],
  autoEyebrow: 'Automations',
  autoTitle: 'When › if › do, for the whole house',
  autoText:
    'One automation engine for every device. An automation has triggers, optional conditions and a list of steps that run in order, and a sentence in plain words shows what it will do before you save it.',
  autoShots: [
    { image: '/smart-home/corte-pc-editor.webp', title: 'The editor', text: 'When, Only if and Do, in this order, with the whole automation written out as a sentence at the top.' },
  ] as Shot[],
  autoParts: [
    {
      title: 'Triggers and conditions',
      text: 'A time, a date, sunrise or sunset, leaving or arriving home, the bulb changing, the PC turning on or off, the camera seeing someone, the screen mode, a movie, Game Mode, stepping away from the PC, the blinds, or a button. Conditions narrow it down: between two times, whether I am home, whether an AC or the PC is on.',
    },
    {
      title: 'Steps on any device',
      text: 'The bulb, any AC (mode, temperature, fan, timer), any TV (a sequence of keys or an exact volume), the camera’s privacy mode, a phone alert, a pause, and 13 things on the PC: play a playlist or a YouTube video on a chosen screen, open the audio visualizer full screen, switch the desktop theme, the screen brightness, the sound output, the keyboard lights, wake it up.',
    },
    {
      title: '"While", and undo',
      text: 'An automation can last only while its trigger holds. The engine remembers how each device was before, and when the trigger ends it puts everything back: the light, the AC, the TV, the theme, the sound back on the laptop speakers. With a button, the second tap undoes it.',
    },
    {
      title: 'Same rules as everything else',
      text: 'Automations respect the manual lock on the bulb and never light it while my grandmother sleeps. Button automations can become a shortcut on the phone’s home screen, and a step on the PC can wake it up first if it is asleep.',
    },
  ],
  bulbEyebrow: 'Smart lighting',
  bulbTitle: 'The bulbs',
  bulbText: 'Two RGB bulbs, one in my room and one in the living room, driven over the local network with no vendor app and no cloud. Most of what follows was built for the one in my room, the harder case.',
  partsTitle: 'How it works',
  parts: [
    {
      title: 'One connection, no cloud',
      text: 'The bulb speaks Tuya’s encrypted LAN protocol 3.5 and accepts very few sessions, so a single Python service holds the connection and everything else goes through its API: the apps, the command line, desktop hooks and voice. It listens to what the bulb reports on its own, keeps the link alive and finds the bulb again by its hardware address when the router gives it a new IP.',
    },
    {
      title: 'Stacked sources, the newest wins',
      text: 'At the bottom sits the light curve of the day. On top, each active source (Night Light, Cave Mode, a movie on the TV, Game Mode, an automation, a manual change) stacks in the order it started, and the newest one is in charge. When it ends, the one below takes over: leaving the movie at 6 pm brings back the 6 pm white of the curve, not an old snapshot.',
    },
    {
      title: 'A curve for the whole day',
      text: 'Cold white in the morning, warming up in the afternoon, then down in half-hour steps in the evening, through warm white to a deep orange from the RGB channel, and off at midnight. Dimming moves by the same proportion every minute, so going from 100% to 1% feels even to the eye. With the sun in the sky the bulb stays off, from the real sunrise and sunset of my city.',
    },
    {
      title: 'Rules for a shared room',
      text: 'My grandmother sleeps in this room, so from 9:30 pm to 9:30 am no automation ever turns the bulb on and its brightness is capped. Anything I do by hand locks the bulb as it is, and nothing automatic touches it until I hand it back.',
    },
    {
      title: 'Waking up and going to bed',
      text: 'One shortcut says "I’m going to sleep": the bulb goes off, the PC dims its screens, the AC goes into night mode and turns itself off two hours later, and the TV above the laptop comes on as a night clock. In the morning, marking "I’m up" in the camera’s morning summary turns on a full cold white for an hour.',
    },
    {
      title: 'Voice, offline',
      text: 'The offline voice assistant from the camera project controls the light too: "turn on the light", "dim it", "warmer", "good night". It only acts when called by name, and at night it takes no orders from the room microphone.',
    },
    {
      title: 'Scenes, fades and the living room',
      text: 'The living room bulb has its own curve, never dim, and comes on by itself at sunset. Both bulbs share one list of scenes, eight ready-made and the ones I create, some of them moving through colors. They also fade in and out: the living room bulb does it in its own firmware, and for the other one, which can’t, the service imitates it step by step.',
    },
  ],
  irEyebrow: 'Infrared, without the cloud',
  irTitle: 'Air conditioning and TVs',
  irText:
    'Three Wi-Fi infrared blasters, one per room, drive three split ACs and two TVs. The vendor app sends their codes through the cloud; here the service builds them itself and plays them over the local network.',
  irParts: [
    {
      title: 'Codes built, not learned',
      text: 'The service generates every code from each brand’s protocol: NEC for the LG TV, Samsung32 for the Samsung, and the 8-byte Gree state for the ACs. That gave the TVs keys their remote app never had, and discrete On and Off codes instead of a single power toggle.',
    },
    {
      title: 'Remembering what can’t be read',
      text: 'Infrared only sends, so the service keeps the last state it sent. A Gree AC receives its whole state in every press, which makes that state reliable; the TV’s energy-saving menu wraps around, so the service remembers the level and presses Down only the difference.',
    },
    {
      title: 'Timers that actually fire',
      text: '"Turn on in 40 minutes", "turn off at 1 am", "cool it fast" (turbo at 16° for 15 minutes, then back to the previous temperature): the service fires them itself, because one of the ACs ignored its own timer. A missed step is retried, and one missed by too long is dropped rather than firing by surprise.',
    },
    {
      title: 'Use, filter and leaving home',
      text: 'The service counts the hours each AC ran and estimates the kWh, shows the last seven days next to the week before, sends a weekly summary to the phone on Sunday evening and reminds me to clean the filter at 200 hours. Leaving home with an AC on sends a phone alert with an Off button; nothing turns off on its own, because someone else may be in the room.',
    },
  ],
  resilienceTitle: 'When something goes down',
  resilience: [
    {
      title: 'The house lives on the box',
      text: 'The service moved from my PC to the TV box home server, so the lights, the ACs and the automations keep working with the PC off. The PC runs a small bridge with the same local socket as before, which feeds the service the desktop’s signals (screen mode, movie, Game Mode, idle) and carries out the steps meant for the PC.',
    },
    {
      title: 'And the PC takes over',
      text: 'The bridge keeps a copy of the box’s state and settings. If the box can’t be reached for 90 seconds, the PC starts the same service as a reserve and the phone moves to it on its own; when the box comes back it waits, receives the current state and takes the house back. Only one of them ever holds the bulb, which accepts a single local connection.',
    },
    {
      title: 'And with neither',
      text: 'When the service stops, it writes the day’s curve into the bulb’s own schedule, so the light keeps changing by itself. On the home Wi-Fi the phone can then talk to the bulb directly, with the key kept encrypted in the Android Keystore.',
    },
  ],
  phoneTitle: 'The Android app',
  phoneText:
    'One Kotlin and Jetpack Compose app for the whole house, with the same drawing as the desktop. Tapping a room moves the camera into it, and dragging the scene up or down changes the light or the temperature. “Lights on” and “All ACs” sit on the first screen, and the full camera app and the button that wakes the PC live inside it too. The same code also builds a second, simpler app for my parents, with only the rooms and devices they use.',
  phoneShots: [
    { image: '/smart-home/corte-cel-dia.webp', title: 'The house, before sunset' },
    { image: '/smart-home/corte-cel-quarto.webp', title: 'A room' },
    { image: '/smart-home/corte-cel-ar.webp', title: 'Air conditioning' },
    { image: '/smart-home/corte-cel-tv.webp', title: 'The remote' },
  ],
  trustTitle: 'Built to be trusted',
  trust:
    'Every rule above has automated tests (329 so far), and the installer runs them before replacing the running service on the box or on the PC. The API answers on a local socket, on Tailscale for my own devices only, and on the home network only with a token.',
};

const copy: Localized<typeof en> = {
  en,
  pt: {
    category: 'Casa inteligente / IoT full-stack',
    intro:
      'Tudo o que é inteligente na minha casa junto num sistema só, que eu controlo pelo desktop, pelo celular e pela voz. Duas lâmpadas Wi-Fi, os ares-condicionados e as TVs de três cômodos, uma câmera com giro e o próprio PC alimentam um serviço que roda numa TV box transformada em servidor de casa. Ele segue uma curva de luz ao longo do dia, respeita o horário em que minha avó dorme no quarto e roda automações que eu mesmo escrevo, como "enquanto o filme estiver passando, baixa a luz, gela o quarto e manda o som para a TV, e depois volta tudo como estava". Tudo roda em casa, sem nuvem.',
    originTitle: 'Por que um projeto só',
    origin:
      'Começou como duas coisas separadas: a câmera do quarto e uma lâmpada RGB barata que eu queria controlar sem o app do fabricante. Uma vivia precisando da outra (a câmera sabe quando eu saio de casa, a lâmpada deveria apagar quando eu saio), então juntei as duas num serviço e num app. Depois, alguns emissores de infravermelho trouxeram os ares-condicionados e as TVs de três cômodos, e as automações passaram a mexer em qualquer um deles. O último passo foi o visual: os menus deram lugar a um desenho da própria casa.',
    flow: ['Lâmpadas, ares, TVs, câmera, PC', 'Serviço de casa (Python, na TV box)', 'Automações', 'API local', 'App do PC · app Android · voz'],
    sections: [
      { id: 'app', label: 'O app' },
      { id: 'automacoes', label: 'Automações' },
      { id: 'lampada', label: 'As lâmpadas' },
      { id: 'ar-tv', label: 'Ar e TV' },
      { id: 'camera', label: 'Câmera do quarto' },
      { id: 'servidor', label: 'Servidor de casa' },
      { id: 'pico', label: 'Vigia Pico W' },
      { id: 'apps', label: 'O app do celular' },
    ],
    note: 'Por privacidade, as telas dos apps são do protótipo interativo que deu origem a eles, com dados inventados. O código fica em repositórios privados; endereços, chaves e os próprios cômodos ficaram de fora.',
    facts: [
      { value: '0', label: 'chamadas a nuvem de fabricante: lâmpadas, ares e TVs são controlados pela rede local' },
      { value: '13 → 7', label: 'gatilhos e tipos de ação (13 deles no PC) para automações "quando › se › faça"' },
      { value: '329', label: 'testes automáticos, rodados antes de cada instalação na caixa e no PC' },
    ],
    appEyebrow: 'O app do PC',
    appTitle: 'A casa, desenhada em corte',
    appText:
      'Um app nativo em GTK 4 e libadwaita cuja tela inicial é a própria casa, aberta em corte. Cada cômodo acende com a cor real da lâmpada dele, a TV brilha quando está ligada, o ar sopra e o céu acompanha a hora do dia. Uma frase resume tudo: o que está ligado, e onde. O que não é luz pega as cores do tema do meu desktop. Testei a ideia antes num protótipo interativo em HTML puro, com todas as funções que os apps já tinham, e só depois refiz os apps.',
    appShots: [
      { image: '/smart-home/corte-pc-casa.webp', title: 'A casa', text: 'O desenho é o menu: um clique num cômodo abre os controles dele à direita. A lâmpada do desenho tem a cor e o brilho da de verdade.' },
      { image: '/smart-home/corte-pc-sala.webp', title: 'Luz e cenas', text: 'A sala pronta para um filme. Um toque troca o clima inteiro, e ainda há cenas que se movem e as que eu crio.' },
      { image: '/smart-home/corte-pc-ar.webp', title: 'Ar-condicionado', text: 'Uma régua de 16 a 30°, modo e vento. Aqui o “Congelar” está ligado nos três cômodos, e o desenho sopra ar frio.' },
      { image: '/smart-home/corte-pc-tvbox.webp', title: 'A TV box', text: 'Um controle completo para a caixa Android da sala, que também pega emprestados o teclado e o mouse do PC para escrever na TV.' },
      { image: '/smart-home/corte-pc-num.webp', title: 'Estatísticas', text: 'Horas de luz, ar e TV, energia, metas de sono e a saúde do servidor de casa, por semana, mês ou ano.' },
      { image: '/smart-home/corte-pc-auto.webp', title: 'Automações', text: 'As minhas à esquerda, o que a casa já faz sozinha à direita e o que rodou por último.' },
    ] as Shot[],
    autoEyebrow: 'Automações',
    autoTitle: 'Quando › se › faça, para a casa toda',
    autoText:
      'Um motor de automações só para todos os aparelhos. Uma automação tem gatilhos, condições opcionais e uma lista de passos que rodam em ordem, e uma frase em palavras simples mostra o que ela vai fazer antes de salvar.',
    autoShots: [
      { image: '/smart-home/corte-pc-editor.webp', title: 'O editor', text: 'Quando, Só se e Faça, nesta ordem, com a automação inteira escrita como uma frase no topo.' },
    ] as Shot[],
    autoParts: [
      {
        title: 'Gatilhos e condições',
        text: 'Um horário, uma data, o nascer ou o pôr do sol, sair ou chegar em casa, a lâmpada mudar, o PC ligar ou desligar, a câmera ver alguém, o modo da tela, um filme, o Game Mode, sair de perto do PC, a persiana ou um botão. As condições filtram: entre dois horários, se eu estou em casa, se um ar ou o PC está ligado.',
      },
      {
        title: 'Passos em qualquer aparelho',
        text: 'A lâmpada, qualquer ar (modo, temperatura, vento, timer), qualquer TV (uma sequência de teclas ou um volume exato), a privacidade da câmera, um aviso no celular, uma espera e 13 coisas no PC: tocar uma playlist ou um vídeo do YouTube numa tela escolhida, abrir o visualizador de áudio em tela cheia, trocar o tema do desktop, o brilho da tela, a saída de som, as luzes do teclado, acordar o PC.',
      },
      {
        title: '"Enquanto", e desfazer',
        text: 'Uma automação pode valer só enquanto o gatilho durar. O motor guarda como cada aparelho estava antes e, quando o gatilho acaba, devolve tudo: a luz, o ar, a TV, o tema, o som de volta nos alto-falantes do notebook. Com um botão, o segundo toque desfaz.',
      },
      {
        title: 'As mesmas regras de todo o resto',
        text: 'As automações respeitam a trava do manual da lâmpada e nunca a acendem enquanto minha avó dorme. As de botão podem virar um atalho na tela inicial do celular, e um passo no PC pode acordá-lo antes, se ele estiver dormindo.',
      },
    ],
    bulbEyebrow: 'Iluminação inteligente',
    bulbTitle: 'As lâmpadas',
    bulbText: 'Duas lâmpadas RGB, uma no meu quarto e outra na sala, controladas pela rede local, sem app do fabricante e sem nuvem. Quase tudo abaixo nasceu para a do quarto, o caso mais difícil.',
    partsTitle: 'Como funciona',
    parts: [
      {
        title: 'Uma conexão só, sem nuvem',
        text: 'A lâmpada fala o protocolo local criptografado da Tuya (3.5) e aceita pouquíssimas sessões, então um único serviço em Python guarda a conexão e todo o resto passa pela API dele: os apps, a linha de comando, os ganchos do desktop e a voz. Ele ouve o que a lâmpada informa sozinha, mantém a conexão viva e reencontra a lâmpada pelo endereço de hardware quando o roteador muda o IP dela.',
      },
      {
        title: 'Fontes empilhadas, a mais nova manda',
        text: 'Embaixo de tudo fica a curva de luz do dia. Por cima, cada fonte ativa (Night Light, Cave Mode, um filme na TV, Game Mode, uma automação, um ajuste na mão) entra na ordem em que começou, e a mais recente manda. Quando ela acaba, a de baixo assume: sair do filme às 18h traz o branco das 18h da curva, não uma foto velha.',
      },
      {
        title: 'Uma curva para o dia inteiro',
        text: 'Branco frio de manhã, amarelando à tarde e, à noite, descendo em degraus de meia hora, do branco quente até um laranja profundo do canal RGB, e apagada à meia-noite. As descidas andam na mesma proporção a cada minuto, então ir de 100% a 1% parece uniforme aos olhos. Com o sol no céu a lâmpada fica apagada, pelo nascer e pôr do sol reais da minha cidade.',
      },
      {
        title: 'Regras para um quarto dividido',
        text: 'Minha avó dorme neste quarto, então das 21h30 às 9h30 nenhuma automação acende a lâmpada e o brilho fica limitado. Qualquer coisa que eu faço na mão trava a lâmpada como ficou, e nada automático mexe nela até eu devolver.',
      },
      {
        title: 'Acordar e ir dormir',
        text: 'Um atalho diz "vou dormir": a lâmpada apaga, o PC escurece as telas, o ar entra no modo da noite e desliga sozinho duas horas depois, e a TV acima do notebook liga como relógio da noite. De manhã, marcar "acordei" no resumo de bom dia da câmera acende um branco frio total por uma hora.',
      },
      {
        title: 'Voz, offline',
        text: 'O assistente de voz offline do projeto da câmera também controla a luz: "acende a luz", "luz fraquinha", "mais quente", "boa noite". Ele só age quando chamado pelo nome e, à noite, não aceita ordens pelo microfone do quarto.',
      },
      {
        title: 'Cenas, transições e a sala',
        text: 'A lâmpada da sala tem a sua própria curva, nunca fraca, e acende sozinha no pôr do sol. As duas dividem uma lista de cenas, oito prontas e as que eu crio, algumas passeando pelas cores. Elas também acendem e apagam aos poucos: a da sala faz isso no próprio firmware e, na outra, que não sabe fazer, o serviço imita passo a passo.',
      },
    ],
    irEyebrow: 'Infravermelho, sem nuvem',
    irTitle: 'Ar-condicionado e TVs',
    irText:
      'Três emissores de infravermelho Wi-Fi, um por cômodo, controlam três splits e duas TVs. O app do fabricante manda os códigos pela nuvem; aqui o serviço monta os códigos ele mesmo e toca pela rede local.',
    irParts: [
      {
        title: 'Códigos montados, não aprendidos',
        text: 'O serviço gera cada código a partir do protocolo da marca: NEC para a TV LG, Samsung32 para a Samsung e o estado de 8 bytes do Gree para os ares. Isso deu às TVs teclas que o controle do app nunca teve, e Ligar e Desligar separados no lugar de um botão que alterna.',
      },
      {
        title: 'Lembrar o que não dá para ler',
        text: 'O infravermelho só envia, então o serviço guarda o último estado que mandou. O ar Gree recebe o estado inteiro a cada toque, o que deixa esse estado confiável; o menu de economia de energia da TV dá a volta, então o serviço lembra o nível e aperta Baixo só a diferença.',
      },
      {
        title: 'Timers que disparam de verdade',
        text: '"Ligar daqui a 40 minutos", "desligar à 1h", "gelar rápido" (turbo a 16° por 15 minutos e volta à temperatura de antes): o próprio serviço dispara, porque um dos ares ignorava o timer dele. Um passo perdido é repetido, e um perdido há tempo demais é descartado em vez de disparar de surpresa.',
      },
      {
        title: 'Uso, filtro e sair de casa',
        text: 'O serviço conta as horas que cada ar ficou ligado e estima os kWh, mostra os últimos sete dias ao lado da semana anterior, manda um resumo da semana no domingo à noite e lembra de limpar o filtro com 200 horas. Sair de casa com um ar ligado manda um aviso no celular com um botão Desligar; nada desliga sozinho, porque pode ter alguém no cômodo.',
      },
    ],
    resilienceTitle: 'Quando algo cai',
    resilience: [
      {
        title: 'A casa mora na caixa',
        text: 'O serviço saiu do meu PC e foi para a TV box servidor de casa, então as luzes, os ares e as automações continuam funcionando com o PC desligado. O PC roda uma pequena ponte com o mesmo socket local de antes, que passa ao serviço os sinais do desktop (modo da tela, filme, Game Mode, PC parado) e executa os passos feitos para o PC.',
      },
      {
        title: 'E o PC assume',
        text: 'A ponte guarda uma cópia do estado e dos ajustes da caixa. Se a caixa some por 90 segundos, o PC sobe o mesmo serviço como reserva e o celular passa para ele sozinho; quando a caixa volta, ela espera, recebe o estado atual e pega a casa de volta. Só um dos dois segura a lâmpada, que aceita uma conexão local só.',
      },
      {
        title: 'E sem nenhum dos dois',
        text: 'Quando o serviço para, ele grava a curva do dia na agenda da própria lâmpada, então a luz continua mudando sozinha. No Wi-Fi de casa o celular pode falar direto com a lâmpada, com a chave guardada criptografada no Android Keystore.',
      },
    ],
    phoneTitle: 'O app Android',
    phoneText:
      'Um app só em Kotlin e Jetpack Compose para a casa toda, com o mesmo desenho do PC. Tocar num cômodo leva a câmera até ele, e arrastar a cena para cima ou para baixo muda a luz ou a temperatura. “Acender luzes” e “Todos os ares” ficam na primeira tela, e o app completo da câmera e o botão que acorda o PC também moram nele. O mesmo código gera ainda um segundo app, mais simples, para os meus pais, só com os cômodos e aparelhos que eles usam.',
    phoneShots: [
      { image: '/smart-home/corte-cel-dia.webp', title: 'A casa, antes do pôr do sol' },
      { image: '/smart-home/corte-cel-quarto.webp', title: 'Um cômodo' },
      { image: '/smart-home/corte-cel-ar.webp', title: 'O ar-condicionado' },
      { image: '/smart-home/corte-cel-tv.webp', title: 'O controle' },
    ],
    trustTitle: 'Feito para dar confiança',
    trust:
      'Cada regra acima tem testes automáticos (329 até agora), e o instalador roda todos antes de trocar o serviço em execução na caixa ou no PC. A API responde num socket local, pelo Tailscale só para os meus aparelhos e, na rede de casa, só com um token.',
  },
};

function ShotCard({ shot }: { shot: Shot }) {
  return (
    <section>
      <div className="premium-card border border-line/[0.1] shadow-xl shadow-scrim/10 mb-4">
        <img src={shot.image} alt={shot.title} width={1770} height={1170} loading="lazy" className="w-full h-auto block" />
      </div>
      <h4 className="text-lg font-semibold text-foreground mb-1">{shot.title}</h4>
      <p className="text-sm text-foreground/60 leading-relaxed">{shot.text}</p>
    </section>
  );
}

function Parts({ items }: { items: { title: string; text: string }[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
      {items.map((part) => (
        <section key={part.title}>
          <h4 className="text-xl md:text-2xl font-semibold text-foreground mb-3">{part.title}</h4>
          <p className="text-foreground/60 leading-relaxed">{part.text}</p>
        </section>
      ))}
    </div>
  );
}

export default function SmartHomeContent() {
  const { lang } = useLanguage();
  const t = copy[lang];

  return (
    <main className="relative min-h-screen bg-paper overflow-hidden">
      <div className="absolute inset-0 dot-pattern pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 pt-16 pb-24">
        <CaseNav />

        <header className="mt-10 mb-16">
          <span className="text-sm font-medium text-terra mb-4 block">{t.category}</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">Smart Home</h1>
          <p className="max-w-3xl text-lg text-foreground/60 leading-relaxed">{t.intro}</p>

          <figure className="mt-10">
            <div className="premium-card border border-line/[0.1] shadow-2xl shadow-scrim/20 overflow-hidden">
              <img src="/smart-home-corte-capa.webp" alt="Smart Home" width={1600} height={1000} className="w-full h-auto block" />
            </div>
          </figure>

          <div className="mt-8 flex flex-wrap items-center gap-2 text-sm text-foreground/60">
            {t.flow.map((step, i) => (
              <span key={step} className="inline-flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-line/[0.06] border border-line/[0.1] text-foreground/70">
                  {step}
                </span>
                {i < t.flow.length - 1 && <span className="text-terra">→</span>}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {stack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 text-xs font-medium text-foreground/60 bg-line/[0.06] rounded-md border border-line/[0.1]"
              >
                {tech}
              </span>
            ))}
          </div>

          <p className="mt-6 max-w-3xl text-sm text-foreground/50">{t.note}</p>
        </header>

        <nav className="mb-16 flex flex-wrap gap-2" aria-label="Sections">
          {t.sections.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="px-3 py-1.5 rounded-full text-sm bg-terra/10 border border-terra/30 text-terra hover:bg-terra/20 transition-colors"
            >
              {sec.label}
            </a>
          ))}
        </nav>

        <section className="mb-16 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">{t.originTitle}</h2>
          <p className="text-lg text-foreground/70 leading-relaxed">{t.origin}</p>
        </section>

        <section className="mb-20 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {t.facts.map((fact) => (
            <div key={fact.value} className="premium-card p-6">
              <div className="relative z-10">
                <p className="text-3xl font-bold text-terra mb-1">{fact.value}</p>
                <p className="text-sm text-foreground/60">{fact.label}</p>
              </div>
            </div>
          ))}
        </section>

        <section id="app" className="scroll-mt-16">
          <span className="text-sm font-medium text-terra mb-3 block">{t.appEyebrow}</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{t.appTitle}</h2>
          <p className="max-w-3xl text-lg text-foreground/60 leading-relaxed mb-10">{t.appText}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-10">
            {t.appShots.map((shot) => <ShotCard key={shot.image} shot={shot} />)}
          </div>
        </section>

        <section id="automacoes" className="mt-28 scroll-mt-16">
          <span className="text-sm font-medium text-terra mb-3 block">{t.autoEyebrow}</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{t.autoTitle}</h2>
          <p className="max-w-3xl text-lg text-foreground/60 leading-relaxed mb-10">{t.autoText}</p>
          <div className="mb-14 max-w-3xl">
            {t.autoShots.map((shot) => <ShotCard key={shot.image} shot={shot} />)}
          </div>
          <Parts items={t.autoParts} />
        </section>

        <section id="lampada" className="mt-28 scroll-mt-16">
          <span className="text-sm font-medium text-terra mb-3 block">{t.bulbEyebrow}</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{t.bulbTitle}</h2>
          <p className="max-w-3xl text-lg text-foreground/60 leading-relaxed mb-12">{t.bulbText}</p>
          <h3 className="text-2xl md:text-3xl font-semibold text-foreground mb-8">{t.partsTitle}</h3>
          <Parts items={t.parts} />
        </section>

        <section id="ar-tv" className="mt-28 scroll-mt-16">
          <span className="text-sm font-medium text-terra mb-3 block">{t.irEyebrow}</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{t.irTitle}</h2>
          <p className="max-w-3xl text-lg text-foreground/60 leading-relaxed mb-12">{t.irText}</p>
          <Parts items={t.irParts} />

          <h3 className="mt-20 text-2xl md:text-3xl font-semibold text-foreground mb-8">{t.resilienceTitle}</h3>
          <Parts items={t.resilience} />

          <section className="mt-12 max-w-3xl">
            <h4 className="text-xl md:text-2xl font-semibold text-foreground mb-3">{t.trustTitle}</h4>
            <p className="text-foreground/60 leading-relaxed">{t.trust}</p>
          </section>
        </section>

        <CameraSection />
        <ServerSection />

        <section id="apps" className="mt-28 scroll-mt-16">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{t.phoneTitle}</h2>
        <p className="max-w-3xl text-foreground/60 leading-relaxed mb-8">{t.phoneText}</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {t.phoneShots.map((shot) => (
            <section key={shot.image}>
              <div className="premium-card border border-line/[0.1] shadow-xl shadow-scrim/10 mb-3 aspect-[402/874] overflow-hidden">
                <img src={shot.image} alt={shot.title} loading="lazy" className="w-full h-full object-cover object-top block" />
              </div>
              <h3 className="text-sm font-semibold text-foreground">{shot.title}</h3>
            </section>
          ))}
        </div>
        </section>

        <RelatedProjects items={related} />
      </div>

      <Footer />
    </main>
  );
}
