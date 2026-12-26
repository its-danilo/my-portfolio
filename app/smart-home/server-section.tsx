"use client";

// Home server (TVBox Lab) and the Pico W watchdog, sections of /smart-home (02/12: /tvbox-lab now redirects here).
import { useLanguage, type Localized } from '@/lib/i18n';

const serverStack = ['Armbian (Debian 13)', 'AdGuard Home', 'Tailscale', 'Docker Compose', 'Vaultwarden', 'Gatus', 'Homer', 'ntfy', 'systemd', 'Bash', 'Python'];


// Measured on the box with everything running (787 MB usable).
const memory: { name: Localized; mb: number; note?: Localized }[] = [
  { name: { en: 'AdGuard Home', pt: 'AdGuard Home' }, mb: 96 },
  { name: { en: 'Tailscale', pt: 'Tailscale' }, mb: 73 },
  { name: { en: 'Docker', pt: 'Docker' }, mb: 64 },
  { name: { en: 'Vaultwarden', pt: 'Vaultwarden' }, mb: 31, note: { en: 'capped at 128 MB', pt: 'limite de 128 MB' } },
  { name: { en: 'Gatus', pt: 'Gatus' }, mb: 18, note: { en: 'capped at 96 MB', pt: 'limite de 96 MB' } },
  { name: { en: 'Wake-on-WLAN button', pt: 'Botão Wake-on-WLAN' }, mb: 15 },
  { name: { en: 'Smart Home service', pt: 'Serviço do Smart Home' }, mb: 32 },
];
const free = 280;

const en = {
  title: 'Home server: TVBox Lab',
  category: 'Self-hosting / Linux',
  intro:
    "A home server built on a cheap Android TV box with 1 GB of RAM. I replaced Android with Linux and turned it into the house's DNS filter, private VPN, password vault, status monitor, the brain of the smart home above and a button that wakes my PC over Wi-Fi, running day and night on hardware that was headed for a drawer.",
  flow: ['Android TV box', 'Armbian on the eMMC', 'DNS for the house', 'Private VPN', 'Containers', 'Alerts on the phone'],
  note: 'The repository is private: it describes a real home network. This page leaves out every address, name and credential, and shows the parts that matter instead.',
  facts: [
    { value: '1 GB', label: 'of RAM, on an Amlogic S905X TV box' },
    { value: '~280 MB', label: 'still free with every service running' },
    { value: '0', label: 'ports open on the router' },
  ],
  pico: {
    eyebrow: 'Pico W Watchdog',
    title: 'A watchdog outside the box',
    text: [
      'When the box itself froze, nothing could tell me: the alerts ran on the box. So a Raspberry Pi Pico W board (a BitDogLab, from my embedded-systems course) now watches it from the living room, with its own DNS so it does not depend on the box.',
      'If the box stops answering for a few minutes, the board beeps once and sends a phone alert with a button that wakes my PC over Wi-Fi, the same way the box does. It also reads the house alert feed: its 5×5 LED matrix shows the source of the latest unread alert in that source’s color, and its small screen pages through status, alerts and network.',
      'New versions go over Wi-Fi: the board downloads them from the PC, checks the hash, and goes back to the previous version on its own if the new one fails to reach the alert feed in two starts. At night it stays dark and silent.',
    ],
    caption: 'Six of the alert icons on the LED matrix: box down, waking the PC, service down, back to normal, camera and PC.',
    stack: ['MicroPython', 'Raspberry Pi Pico W', 'SSD1306 OLED', 'WS2812 LEDs', 'ntfy', 'Wake-on-WLAN'],
  },
  memoryTitle: 'The memory budget',
  memoryIntro: 'With 787 MB usable, every service has to earn its place. Measured with everything running:',
  stillFree: 'Still free',
  parts: [
    {
      title: 'From Android to Debian',
      text: 'I backed up the stock Android, then installed Armbian on the box’s 8 GB internal storage, with zram swap to stretch the RAM. The hardware fought back: both cheap microSD cards I tried were bad, so the install goes through a USB stick, and a small USB fan took the box from 69 to 49 °C.',
    },
    {
      title: 'DNS for the whole house',
      text: 'AdGuard Home answers every device’s DNS, blocking ads and trackers, with an adult-content filter per device. A bypass blocklist (DNS-over-HTTPS, VPN and proxy endpoints) stops browsers from quietly routing around it, and the PC falls back to a filtered public resolver when the box is down.',
    },
    {
      title: 'Private by default',
      text: 'Everything with a screen is reachable only inside a Tailscale network, with HTTPS certificates issued automatically. Nothing is exposed to the internet and nothing needs port forwarding. The box also works as an exit node, so the phone browses through the home connection and its filters when away.',
    },
    {
      title: 'Services on a memory budget',
      text: 'Vaultwarden (a self-hosted, Bitwarden-compatible password vault) and Gatus (status monitoring) run in Docker with hard memory limits. The vault is backed up every day and the backup is pulled to the PC. Gatus watches my live sites and the house, and alerts the phone through ntfy, along with failed backups and IP changes.',
    },
    {
      title: 'Waking the PC over Wi-Fi',
      text: 'A button on the box wakes my PC from suspend over Wi-Fi (WoWLAN), with no network cable. Getting it reliable took a udev rule and a watcher on the PC that re-arms wake-up after every resume, and raising the router’s group rekey interval, which was dropping the sleeping PC off the network.',
    },
    {
      title: 'In the Smart Home app',
      text: 'The box also runs the Smart Home service itself, so the house keeps working with the PC off. In the phone app, my room has a tab with the button that wakes the PC, and the end of the Statistics page opens the AdGuard, Gatus and alert-feed pages inside the app, over Tailscale or, at home, through a gate on the box that asks for a token. The password vault stays in the Bitwarden app.',
    },
    {
      title: 'A manual anyone can follow',
      text: 'The repository is a 14-chapter manual that rebuilds the whole setup from scratch, with the real configuration files and secrets swapped for examples. Every chapter ends with checks that prove the step worked, and a health-check script tells at any time whether everything is up.',
    },
  ],
};

const serverCopy: Localized<typeof en> = {
  en,
  pt: {
    title: 'Servidor de casa: TVBox Lab',
    category: 'Self-hosting / Linux',
    intro:
      'Um servidor caseiro montado numa TV box Android barata, com 1 GB de RAM. Troquei o Android por Linux e transformei a caixa no filtro de DNS da casa, VPN privada, cofre de senhas, monitor de status, no cérebro da casa inteligente acima e num botão que acorda meu PC pelo Wi-Fi, rodando dia e noite num hardware que ia parar na gaveta.',
    flow: ['TV box Android', 'Armbian no eMMC', 'DNS da casa', 'VPN privada', 'Contêineres', 'Alertas no celular'],
    note: 'O repositório é privado: ele descreve uma rede doméstica real. Esta página deixa de fora todo endereço, nome e credencial, e mostra o que importa.',
    facts: [
      { value: '1 GB', label: 'de RAM, numa TV box Amlogic S905X' },
      { value: '~280 MB', label: 'ainda livres com todos os serviços rodando' },
      { value: '0', label: 'portas abertas no roteador' },
    ],
    pico: {
      eyebrow: 'Vigia Pico W',
      title: 'Um vigia fora da caixa',
      text: [
        'Quando a própria caixa travou, nada conseguiu me avisar: os alertas rodavam nela. Então uma placa Raspberry Pi Pico W (uma BitDogLab, do meu curso de sistemas embarcados) agora vigia a caixa da sala, com DNS próprio para não depender dela.',
        'Se a caixa para de responder por alguns minutos, a placa bipa uma vez e manda um alerta no celular com um botão que acorda meu PC pelo Wi-Fi, do mesmo jeito que a caixa faz. Ela também lê os alertas da casa: a matriz de LEDs 5×5 mostra a origem do último alerta não lido na cor dessa origem, e a telinha passa por status, alertas e rede.',
        'As versões novas chegam pelo Wi-Fi: a placa baixa do PC, confere o hash e volta sozinha para a versão anterior se a nova não conseguir ler os alertas em duas partidas. À noite ela fica apagada e em silêncio.',
      ],
      caption: 'Seis dos ícones de alerta na matriz de LEDs: caixa fora, acordando o PC, serviço caiu, voltou ao normal, câmera e PC.',
      stack: ['MicroPython', 'Raspberry Pi Pico W', 'OLED SSD1306', 'LEDs WS2812', 'ntfy', 'Wake-on-WLAN'],
    },
    memoryTitle: 'O orçamento de memória',
    memoryIntro: 'Com 787 MB utilizáveis, cada serviço precisa merecer o seu lugar. Medido com tudo rodando:',
    stillFree: 'Ainda livre',
    parts: [
      {
        title: 'Do Android ao Debian',
        text: 'Fiz backup do Android original e instalei o Armbian nos 8 GB de armazenamento interno da caixa, com swap em zram para esticar a RAM. O hardware resistiu: os dois microSD baratos que testei estavam ruins, então a instalação passa por um pendrive, e um pequeno ventilador USB levou a caixa de 69 para 49 °C.',
      },
      {
        title: 'DNS para a casa toda',
        text: 'O AdGuard Home responde o DNS de todos os aparelhos, bloqueando anúncios e rastreadores, com filtro de conteúdo adulto por aparelho. Uma lista de bloqueio de desvios (endereços de DNS sobre HTTPS, VPN e proxy) impede que os navegadores contornem o filtro em silêncio, e o PC recorre a um resolvedor público filtrado quando a caixa está fora do ar.',
      },
      {
        title: 'Privado por padrão',
        text: 'Tudo que tem tela só é acessível dentro de uma rede Tailscale, com certificados HTTPS emitidos automaticamente. Nada fica exposto à internet e nada precisa de redirecionamento de portas. A caixa também funciona como exit node, então, fora de casa, o celular navega pela conexão de casa e pelos filtros dela.',
      },
      {
        title: 'Serviços com orçamento de memória',
        text: 'O Vaultwarden (um cofre de senhas auto-hospedado, compatível com o Bitwarden) e o Gatus (monitoramento de status) rodam no Docker com limites rígidos de memória. O cofre tem backup diário, e o backup é puxado para o PC. O Gatus vigia meus sites no ar e a casa, e avisa o celular pelo ntfy, junto com backups que falharam e mudanças de IP.',
      },
      {
        title: 'Acordando o PC pelo Wi-Fi',
        text: 'Um botão na caixa acorda meu PC da suspensão pelo Wi-Fi (WoWLAN), sem cabo de rede. Deixar isso confiável exigiu uma regra udev e um vigia no PC que rearma o despertar depois de cada retomada, além de aumentar o intervalo de rekey de grupo do roteador, que estava derrubando da rede o PC adormecido.',
      },
      {
        title: 'Dentro do app Smart Home',
        text: 'A caixa também roda o próprio serviço do Smart Home, então a casa continua funcionando com o PC desligado. No app do celular, o meu quarto tem uma aba com o botão que acorda o PC, e o fim das Estatísticas abre as páginas do AdGuard, do Gatus e dos alertas dentro do app, pelo Tailscale ou, em casa, por um portão na caixa que pede um token. O cofre de senhas fica no app do Bitwarden.',
      },
      {
        title: 'Um manual que qualquer um consegue seguir',
        text: 'O repositório é um manual de 14 capítulos que reconstrói toda a montagem do zero, com os arquivos de configuração reais e os segredos trocados por exemplos. Cada capítulo termina com verificações que provam que o passo funcionou, e um script de checagem diz a qualquer momento se está tudo no ar.',
      },
    ],
  },
};


export default function ServerSection() {
  const { lang } = useLanguage();
  const t = serverCopy[lang];

  return (
    <>
      <section id="servidor" className="mt-28 scroll-mt-16">
        <span className="text-sm font-medium text-terra mb-3 block">{t.category}</span>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">{t.title}</h2>
        <p className="max-w-3xl text-lg text-foreground/60 leading-relaxed">{t.intro}</p>

        <div className="mt-8 flex flex-wrap items-center gap-2 text-sm text-foreground/60">
          {t.flow.map((step, i) => (
            <span key={step} className="inline-flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-line/[0.06] border border-line/[0.1] text-foreground/70">{step}</span>
              {i < t.flow.length - 1 && <span className="text-terra">→</span>}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {serverStack.map((tech) => (
            <span key={tech} className="px-2.5 py-1 text-xs font-medium text-foreground/60 bg-line/[0.06] rounded-md border border-line/[0.1]">
              {tech}
            </span>
          ))}
        </div>

        <p className="mt-6 max-w-3xl text-sm text-foreground/50">{t.note}</p>

        <div className="mt-12 mb-16 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {t.facts.map((fact) => (
            <div key={fact.value} className="premium-card p-6">
              <div className="relative z-10">
                <p className="text-3xl font-bold text-terra mb-1">{fact.value}</p>
                <p className="text-sm text-foreground/60">{fact.label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mb-16 max-w-3xl">
          <h3 className="text-2xl md:text-3xl font-semibold text-foreground mb-3">{t.memoryTitle}</h3>
          <p className="text-foreground/60 leading-relaxed mb-8">{t.memoryIntro}</p>
          <div className="premium-card p-6 md:p-8">
            <div className="relative z-10 flex flex-col gap-5">
              {memory.map((item) => (
                <div key={item.name.en}>
                  <div className="flex items-baseline justify-between gap-3 mb-2">
                    <p className="text-sm sm:text-base text-foreground">
                      {item.name[lang]}
                      {item.note && <span className="ml-2 text-xs text-foreground/40">{item.note[lang]}</span>}
                    </p>
                    <p className="shrink-0 text-sm text-foreground/60 tabular-nums">{item.mb} MB</p>
                  </div>
                  <div className="h-2.5 rounded-full bg-line/[0.08] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-terra to-amber"
                      style={{ width: `${(item.mb / free) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
              <div className="h-px bg-line/[0.1]" />
              <div>
                <div className="flex items-baseline justify-between gap-3 mb-2">
                  <p className="text-sm sm:text-base font-medium text-terra">{t.stillFree}</p>
                  <p className="shrink-0 text-sm text-foreground/60 tabular-nums">{free} MB</p>
                </div>
                <div className="h-2.5 rounded-full bg-terra/30" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
          {t.parts.map((part) => (
            <div key={part.title}>
              <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-3">{part.title}</h3>
              <p className="text-foreground/60 leading-relaxed">{part.text}</p>
            </div>
          ))}
        </div>
      </section>

        <section id="pico" className="mt-28 scroll-mt-16">
          <span className="text-sm font-medium text-terra mb-3 block">{t.pico.eyebrow}</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">{t.pico.title}</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div className="flex flex-col gap-4">
              {t.pico.text.map((para) => (
                <p key={para.slice(0, 24)} className="text-foreground/60 leading-relaxed">{para}</p>
              ))}
              <div className="mt-2 flex flex-wrap gap-2">
                {t.pico.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs font-medium text-foreground/60 bg-line/[0.06] rounded-md border border-line/[0.1]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <figure>
              <div className="premium-card border border-line/[0.1] shadow-2xl shadow-scrim/20 overflow-hidden">
                <img
                  src="/pico-capa.webp"
                  alt={t.pico.caption}
                  width={960}
                  height={600}
                  loading="lazy"
                  className="relative z-10 w-full h-auto block"
                />
              </div>
              <figcaption className="mt-3 text-sm text-foreground/50">{t.pico.caption}</figcaption>
            </figure>
          </div>
        </section>

    </>
  );
}
