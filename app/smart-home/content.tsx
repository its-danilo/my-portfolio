"use client";

import CaseNav from '@/components/case-nav';
import Footer from '@/components/footer';
import RelatedProjects, { type RelatedProject } from '@/components/related-projects';
import { useLanguage, type Localized } from '@/lib/i18n';
import CameraSection from './camera-section';
import ServerSection from './server-section';

const stack = ['Python', 'Tuya LAN protocol 3.5', 'systemd', 'GTK 4', 'libadwaita', 'Kotlin', 'Jetpack Compose', 'Media3 ExoPlayer', 'Tailscale', 'iptables', 'go2rtc', 'Vosk', 'faster-whisper'];

const related: RelatedProject[] = [
  { title: { en: '3D Room', pt: 'Quarto 3D' }, text: { en: 'the playable twin of the room, whose lamp switches the real bulb', pt: 'o gêmeo jogável do quarto, cuja luminária acende a lâmpada de verdade' }, href: '/room-3d' },
  { title: { en: 'My Desktop', pt: 'Meu Desktop' }, text: { en: 'the PC that runs the bulb service and does the heavy camera work', pt: 'o PC que roda o serviço da lâmpada e faz o trabalho pesado da câmera' }, href: '/desktop' },
]

const en = {
  category: 'Smart home / Full-stack IoT',
  intro:
    'Everything smart in my home, joined into one system I control from my desktop, my phone and my voice. A Wi-Fi bulb, a pan-and-tilt camera and the PC itself feed one service, which follows a light curve through the day, respects the hours when my grandmother sleeps in the room and runs automations I write myself, like "when the movie starts, dim to my Film color". Underneath, a TV box turned home server runs the camera, filters the DNS and wakes the PC, and a Pico W board watches the box from outside. Everything runs at home, with no cloud.',
  originTitle: 'Why one project',
  origin:
    'It started as two separate things: the room camera, and a cheap RGB bulb I wanted to control without the vendor app. Each grew its own service and its own phone app, and they kept needing each other: the camera knows when I leave home, the bulb should turn off when I do. So I merged them. One service owns the bulb, the camera service shares what it sees, and one PC app and one Android app show both, side by side. The home server under them and the board that watches it joined the same page and the same phone app.',
  flow: ['Bulb, camera and PC', 'Home service (Python)', 'Rules + automations', 'Local API', 'Desktop app · Android app · voice'],
  sections: [
    { id: 'lampada', label: 'The bulb' },
    { id: 'camera', label: 'Room camera' },
    { id: 'servidor', label: 'Home server' },
    { id: 'pico', label: 'Pico W watchdog' },
    { id: 'apps', label: 'The phone app' },
  ],
  bulbEyebrow: 'Smart lighting',
  bulbTitle: 'The bulb',
  bulbText: 'A cheap RGB bulb driven over the local network by a service on my PC, with no vendor app and no cloud.',
  note: 'The automations, favorites and states in these screenshots are made up. The code lives in private repositories; addresses, keys and the room itself are left out.',
  facts: [
    { value: '0', label: 'calls to any vendor cloud: the bulb is driven over the local network' },
    { value: '8 × 6', label: 'triggers and actions to build your own "when → do" automations' },
    { value: '125', label: 'automated tests for the light rules, run before every install' },
  ],
  desktopTitle: 'The desktop app',
  desktopText:
    'A native GTK 4 and libadwaita app that takes its colors from my desktop theme. The bulb has Control, Automations and Settings; the camera sits in the same window, one click away in the sidebar.',
  desktopShots: [
    { image: '/smart-home/pc-controle.webp', title: 'Control', text: 'A live preview of the real color and brightness, who is in charge right now, white and color, and favorites.' },
    { image: '/smart-home/pc-automacoes.webp', title: 'Automations', text: 'My own rules on top, each with a test button and an on/off switch, then the light curve and the desktop links.' },
  ],
  editorTitle: 'Writing an automation',
  editorText:
    'A rule is a trigger, the days it applies and an action. It can say how long it lasts, and a sentence in plain words shows what it will do before you save it.',
  phoneTitle: 'The Android app',
  phoneText:
    'One Kotlin and Jetpack Compose app for the whole house, painted with the same theme colors as the desktop. Its side menu holds the bulb, the full camera app (live view, recordings, reminders, reports), the voice assistant and a home-server corner: the button that wakes the PC, the Pico W watchdog, and the DNS filter, the status page and the alert feed opened inside the app. When the PC is off, it talks to the bulb directly.',
  phoneShots: [
    { image: '/smart-home/cel-controle.webp', title: 'The bulb' },
    { image: '/smart-home/cel-menu.webp', title: 'The whole house, one menu away' },
    { image: '/smart-home/cel-servidor.webp', title: 'Waking the PC, and the watchdog' },
    { image: '/camera/app-relatorios.webp', title: 'Morning summary' },
  ],
  partsTitle: 'How it works',
  parts: [
    {
      title: 'One connection, no cloud',
      text: 'The bulb speaks Tuya’s encrypted LAN protocol 3.5 and accepts very few sessions, so a single Python service on my PC holds the connection and everything else goes through its API: the apps, the command line, desktop hooks and voice. It listens to what the bulb reports on its own, keeps the link alive and finds the bulb again when the router gives it a new address.',
    },
    {
      title: 'Stacked sources, the newest wins',
      text: 'At the bottom sits the light curve of the day. On top, each active source (Night Light, Cave Mode, a movie on the TV, Game Mode, a rule of mine, a manual change) stacks in the order it started, and the newest one is in charge. When it ends, the one below takes over: leaving the movie at 6 pm brings back the 6 pm white of the curve, not an old snapshot.',
    },
    {
      title: 'A curve for the whole day',
      text: 'Cold white in the morning, warming up in the afternoon, dimming in the evening to the warmest 1% white, then a deep orange from the RGB channel that goes down to 0.1%, and off at midnight. Dimming moves by the same proportion every minute, so going from 100% to 1% feels even to the eye instead of collapsing at the end. With the sun in the sky the bulb stays off, from the real sunrise and sunset of my city, computed for each date.',
    },
    {
      title: 'Rules for a shared room',
      text: 'My grandmother sleeps in this room, so from 9:30 pm to 9:30 am no automation ever turns the bulb on and its brightness is capped. If she switches it on at the wall, the service notices the power cycle and gives her a soft white, never the dark orange and never off. Anything I do by hand locks the bulb as it is, and nothing automatic touches it until I hand it back.',
    },
    {
      title: 'My own automations',
      text: 'Eight triggers (a time, sunrise or sunset, the PC screen mode, the movie, Game Mode, leaving or arriving home, the PC going idle, the blinds) and six actions (the curve, a white, a color, a favorite, off, off in N minutes), with days of the week and an optional duration. They follow the same rules as everything else: they wait while the bulb is locked by hand and never light it while my grandmother sleeps. Each one has a test button.',
    },
    {
      title: 'Working with the PC off',
      text: 'When the PC shuts down, the service writes the light curve into the bulb’s own schedule, so the light keeps changing through the day by itself. The phone then talks to the bulb directly on the home Wi-Fi, and away from home it goes through my TV box, where a single forwarding rule reaches the bulb. The box finds the bulb by its hardware address, because my router can’t reserve IPs.',
    },
    {
      title: 'The camera feeds the house',
      text: 'The room camera already knows whether I am home, from my phone on the Wi-Fi, a geofence and the PC in use, so leaving turns the light off and arriving after dark turns it on. Its photos also tell when the blinds close or open, which any automation can use as a trigger.',
    },
    {
      title: 'Waking up and going to bed',
      text: 'One shortcut says "I’m going to sleep": the bulb goes off, the PC dims its screens and nothing turns the light back on for the night. In the morning, marking "I’m up" in the camera’s morning summary turns on a full cold white for an hour, the gentlest alarm for a room where opening the curtains would wake everyone.',
    },
    {
      title: 'Voice, offline',
      text: 'The offline voice assistant from the camera project controls the light too: "turn on the light", "dim it", "warmer", "good night". It only acts when called by name, and at night it only takes orders from the phone button, never from the room microphone.',
    },
    {
      title: 'Built to be trusted',
      text: 'Every rule above has automated tests (125 so far), the installer runs them before replacing the running service, and each feature was checked on the real bulb before it shipped. The service runs as a systemd user unit, and its API answers on a local socket, on Tailscale for my own devices only, and on the home network only with a token.',
    },
  ],
};

const copy: Localized<typeof en> = {
  en,
  pt: {
    category: 'Casa inteligente / IoT full-stack',
    intro:
      'Tudo o que é inteligente na minha casa junto num sistema só, que eu controlo pelo desktop, pelo celular e pela voz. Uma lâmpada Wi-Fi, uma câmera com giro e o próprio PC alimentam um serviço que segue uma curva de luz ao longo do dia, respeita o horário em que minha avó dorme no quarto e roda automações que eu mesmo escrevo, como "quando o filme começar, baixa para a minha cor Filme". Por baixo, uma TV box virou servidor de casa: roda a câmera, filtra o DNS e acorda o PC, e uma placa Pico W vigia a caixa de fora. Tudo roda em casa, sem nuvem.',
    originTitle: 'Por que um projeto só',
    origin:
      'Começou como duas coisas separadas: a câmera do quarto e uma lâmpada RGB barata que eu queria controlar sem o app do fabricante. Cada uma ganhou seu serviço e seu app de celular, e uma vivia precisando da outra: a câmera sabe quando eu saio de casa, a lâmpada deveria apagar quando eu saio. Então juntei. Um serviço cuida da lâmpada, o serviço da câmera compartilha o que vê, e um app de PC e um app Android mostram os dois, lado a lado. O servidor de casa por baixo deles e a placa que o vigia entraram na mesma página e no mesmo app do celular.',
    flow: ['Lâmpada, câmera e PC', 'Serviço de casa (Python)', 'Regras + automações', 'API local', 'App do PC · app Android · voz'],
    sections: [
      { id: 'lampada', label: 'A lâmpada' },
      { id: 'camera', label: 'Câmera do quarto' },
      { id: 'servidor', label: 'Servidor de casa' },
      { id: 'pico', label: 'Vigia Pico W' },
      { id: 'apps', label: 'O app do celular' },
    ],
    bulbEyebrow: 'Iluminação inteligente',
    bulbTitle: 'A lâmpada',
    bulbText: 'Uma lâmpada RGB barata controlada pela rede local por um serviço no meu PC, sem app do fabricante e sem nuvem.',
    note: 'As automações, favoritas e estados destes prints são inventados. O código fica em repositórios privados; endereços, chaves e o próprio quarto ficaram de fora.',
    facts: [
      { value: '0', label: 'chamadas a nuvem de fabricante: a lâmpada é controlada pela rede local' },
      { value: '8 × 6', label: 'gatilhos e ações para montar as próprias automações "quando → faça"' },
      { value: '125', label: 'testes automáticos das regras da luz, rodados antes de cada instalação' },
    ],
    desktopTitle: 'O app do PC',
    desktopText:
      'Um app nativo em GTK 4 e libadwaita que pega as cores do tema do meu desktop. A lâmpada tem Controle, Automações e Ajustes; a câmera fica na mesma janela, a um clique na barra lateral.',
    desktopShots: [
      { image: '/smart-home/pc-controle.webp', title: 'Controle', text: 'Uma prévia ao vivo da cor e do brilho reais, quem manda agora, branco e cor, e as favoritas.' },
      { image: '/smart-home/pc-automacoes.webp', title: 'Automações', text: 'As minhas regras no topo, cada uma com botão de teste e liga/desliga, depois a curva do dia e as ligações com o desktop.' },
    ],
    editorTitle: 'Escrevendo uma automação',
    editorText:
      'Uma regra é um gatilho, os dias em que vale e uma ação. Ela pode dizer quanto tempo dura, e uma frase em palavras simples mostra o que vai acontecer antes de salvar.',
    phoneTitle: 'O app Android',
    phoneText:
      'Um app só em Kotlin e Jetpack Compose para a casa toda, pintado com as mesmas cores do tema do desktop. O menu lateral tem a lâmpada, o app completo da câmera (ao vivo, gravações, lembretes, relatórios), o assistente de voz e um canto do servidor de casa: o botão que acorda o PC, o vigia Pico W e o filtro de DNS, a página de status e os alertas abertos dentro do app. Com o PC desligado, ele fala direto com a lâmpada.',
    phoneShots: [
      { image: '/smart-home/cel-controle.webp', title: 'A lâmpada' },
      { image: '/smart-home/cel-menu.webp', title: 'A casa toda a um menu' },
      { image: '/smart-home/cel-servidor.webp', title: 'Acordar o PC e o vigia' },
      { image: '/camera/app-relatorios.webp', title: 'Bom dia' },
    ],
    partsTitle: 'Como funciona',
    parts: [
      {
        title: 'Uma conexão só, sem nuvem',
        text: 'A lâmpada fala o protocolo local criptografado da Tuya (3.5) e aceita pouquíssimas sessões, então um único serviço em Python no meu PC guarda a conexão e todo o resto passa pela API dele: os apps, a linha de comando, os ganchos do desktop e a voz. Ele ouve o que a lâmpada informa sozinha, mantém a conexão viva e reencontra a lâmpada quando o roteador muda o endereço dela.',
      },
      {
        title: 'Fontes empilhadas, a mais nova manda',
        text: 'Embaixo de tudo fica a curva de luz do dia. Por cima, cada fonte ativa (Night Light, Cave Mode, um filme na TV, Game Mode, uma regra minha, um ajuste na mão) entra na ordem em que começou, e a mais recente manda. Quando ela acaba, a de baixo assume: sair do filme às 18h traz o branco das 18h da curva, não uma foto velha.',
      },
      {
        title: 'Uma curva para o dia inteiro',
        text: 'Branco frio de manhã, amarelando à tarde, descendo à noite até o branco mais quente a 1%, depois um laranja do canal RGB que desce a 0,1%, e apagada à meia-noite. As descidas andam na mesma proporção a cada minuto, então ir de 100% a 1% parece uniforme aos olhos, em vez de despencar no fim. Com o sol no céu a lâmpada fica apagada, pelo nascer e pôr do sol reais da minha cidade, calculados para cada data.',
      },
      {
        title: 'Regras para um quarto dividido',
        text: 'Minha avó dorme neste quarto, então das 21h30 às 9h30 nenhuma automação acende a lâmpada e o brilho fica limitado. Se ela acende no interruptor, o serviço percebe o religar e dá a ela um branco suave, nunca o laranja escuro e nunca apagada. Qualquer coisa que eu faço na mão trava a lâmpada como ficou, e nada automático mexe nela até eu devolver.',
      },
      {
        title: 'As minhas automações',
        text: 'Oito gatilhos (um horário, nascer ou pôr do sol, o modo da tela do PC, o filme, o Game Mode, sair ou chegar em casa, o PC parado, a persiana) e seis ações (a curva, um branco, uma cor, uma favorita, apagar, apagar daqui a N minutos), com dias da semana e um prazo opcional. Elas seguem as mesmas regras de todo o resto: esperam enquanto a lâmpada está travada na mão e nunca acendem enquanto minha avó dorme. Cada uma tem um botão de teste.',
      },
      {
        title: 'Funciona com o PC desligado',
        text: 'Quando o PC desliga, o serviço grava a curva de luz na agenda da própria lâmpada, então a luz continua mudando ao longo do dia sozinha. O celular passa a falar direto com a lâmpada no Wi-Fi de casa e, fora de casa, vai pela minha TV box, onde uma única regra de repasse alcança a lâmpada. A caixa acha a lâmpada pelo endereço de hardware, porque meu roteador não reserva IP.',
      },
      {
        title: 'A câmera alimenta a casa',
        text: 'A câmera do quarto já sabe se estou em casa, pelo celular no Wi-Fi, por uma cerca geográfica e pelo PC em uso, então sair apaga a luz e chegar depois de escurecer acende. As fotos dela também dizem quando a persiana fecha ou abre, e qualquer automação pode usar isso como gatilho.',
      },
      {
        title: 'Acordar e ir dormir',
        text: 'Um atalho diz "vou dormir": a lâmpada apaga, o PC escurece as telas e nada acende a luz de novo naquela noite. De manhã, marcar "acordei" no resumo de bom dia da câmera acende um branco frio total por uma hora, o despertador mais gentil para um quarto onde abrir a cortina acordaria todo mundo.',
      },
      {
        title: 'Voz, offline',
        text: 'O assistente de voz offline do projeto da câmera também controla a luz: "acende a luz", "luz fraquinha", "mais quente", "boa noite". Ele só age quando chamado pelo nome e, à noite, só aceita ordens pelo botão do celular, nunca pelo microfone do quarto.',
      },
      {
        title: 'Feito para dar confiança',
        text: 'Cada regra acima tem testes automáticos (125 até agora), o instalador roda todos antes de trocar o serviço em execução, e cada função foi conferida na lâmpada de verdade antes de entrar. O serviço roda como unidade de usuário do systemd, e a API responde num socket local, pelo Tailscale só para os meus aparelhos e, na rede de casa, só com um token.',
      },
    ],
  },
};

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
              <img src="/smart-home-capa.webp" alt="Smart Home" width={1600} height={1000} className="w-full h-auto block" />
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

        <section id="lampada" className="scroll-mt-16">
        <span className="text-sm font-medium text-terra mb-3 block">{t.bulbEyebrow}</span>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{t.bulbTitle}</h2>
        <p className="max-w-3xl text-lg text-foreground/60 leading-relaxed mb-12">{t.bulbText}</p>

        <h3 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">{t.desktopTitle}</h3>
        <p className="max-w-3xl text-foreground/60 leading-relaxed mb-8">{t.desktopText}</p>
        <div className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.desktopShots.map((shot) => (
            <section key={shot.image}>
              <div className="premium-card border border-line/[0.1] shadow-xl shadow-scrim/10 mb-4">
                <img src={shot.image} alt={shot.title} width={1216} height={1016} loading="lazy" className="w-full h-auto block" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-1">{shot.title}</h3>
              <p className="text-sm text-foreground/60 leading-relaxed">{shot.text}</p>
            </section>
          ))}
        </div>

        <section className="mb-20 grid grid-cols-1 md:grid-cols-5 gap-8 items-center">
          <div className="md:col-span-3 premium-card border border-line/[0.1] shadow-xl shadow-scrim/10">
            <img src="/smart-home/pc-editor.webp" alt={t.editorTitle} width={1216} height={1016} loading="lazy" className="w-full h-auto block" />
          </div>
          <div className="md:col-span-2">
            <h3 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">{t.editorTitle}</h3>
            <p className="text-foreground/60 leading-relaxed">{t.editorText}</p>
          </div>
        </section>

        <h3 className="text-2xl md:text-3xl font-semibold text-foreground mb-8">{t.partsTitle}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
          {t.parts.map((part) => (
            <section key={part.title}>
              <h4 className="text-xl md:text-2xl font-semibold text-foreground mb-3">{part.title}</h4>
              <p className="text-foreground/60 leading-relaxed">{part.text}</p>
            </section>
          ))}
        </div>
        </section>

        <CameraSection />
        <ServerSection />

        <section id="apps" className="mt-28 scroll-mt-16">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{t.phoneTitle}</h2>
        <p className="max-w-3xl text-foreground/60 leading-relaxed mb-8">{t.phoneText}</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {t.phoneShots.map((shot) => (
            <section key={shot.image}>
              <div className="premium-card border border-line/[0.1] shadow-xl shadow-scrim/10 mb-3 aspect-[9/20] overflow-hidden">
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
