"use client";

import { Download } from 'lucide-react';
import CaseNav from '@/components/case-nav';
import Footer from '@/components/footer';
import RelatedProjects, { type RelatedProject } from '@/components/related-projects';
import { useLanguage, type Localized } from '@/lib/i18n';

const stack = ['Kotlin', 'Jetpack Compose', 'Material 3', 'Exact alarms', 'App widget', 'JUnit'];

const related: RelatedProject[] = [
  { title: 'Smart Home', text: { en: 'my home app, where the water tank on the roof opens the water app', pt: 'o meu app da casa, onde a caixa d’água do desenho abre o app de água' }, href: '/smart-home' },
  { title: 'Kinetree', text: { en: 'my other health app: calisthenics training as an RPG', pt: 'o meu outro app de saúde: treino de calistenia em forma de RPG' }, href: 'https://kinetree.vercel.app' },
];

const GITHUB = 'https://github.com/its-danilo/dragole-app';

// The public build only (dev.calos.dragole). A new version is a new file name, so nobody gets an old one from the cache.
const APK = '/dragole/dragole-0.4.apk';

// The real app, on a clean emulator with made-up data.
const shots = ['/dragole/hoje.webp', '/dragole/historico.webp', '/dragole/ajustes.webp', '/dragole/abertura.webp'];

const en = {
  category: 'Mobile / Android',
  intro:
    'A water reminder for Android, for anyone. You say how big your bottle is, how many you want to drink and when you wake up and go to bed; a small dragon takes care of the rest. The bottle on the screen is the clock: it empties toward the next deadline, so one glance tells you whether yours should be lower by now.',
  download: 'Download for Android',
  downloadInfo: 'Version 0.4 · 20 MB · Android 10 or newer · app in Portuguese',
  downloadHelp: 'It is not on the Play Store, so Android will ask you to allow installing apps from your browser.',
  flow: ['Bottle, goal and hours', 'Plan for the day', 'Exact alarms', 'Reminder with buttons', 'Bottle marked', 'New plan'],
  note: 'In early testing (version 0.4), installed straight from an APK. The app is in Portuguese; the screens come from an emulator with made-up data. The code is open source, under the GPL-3.0:',
  facts: [
    { value: '0', label: 'internet permission: no account, no server, nothing leaves the phone except Android’s own backup' },
    { value: '1h30', label: 'the longest you go without at least a silent nudge between two bottles' },
    { value: '33', label: 'automated tests on the schedule, the reminders and the saved data' },
  ],
  shotsTitle: 'The app',
  shotCaptions: ['Today: the bottle is the clock', 'History, against the goal', 'Settings, one screen', 'First run, guided'],
  remindersTitle: 'A dragon that escalates',
  reminders:
    'At the deadline it simply asks. If you ignore it, it comes back after 20 minutes, then every 10, and the dragon gets more theatrical each time: it writes a poem to the bottle, sings, faints. Every reminder carries its own buttons, "Done" and "On my way", so you never need to open the app. Prefer less drama? One switch gives you a calm tone.',
  remindersAlt: 'Two real reminders: “Bottle 3. The time is now. Done?” and, an hour and a half later, “Final scene of the final act. The dragon faints. Only water can wake it up.”',
  parts: [
    {
      title: 'The plan follows you, not the clock',
      text: 'The day is split over the bottles still missing, aiming to finish an hour before bed. Mark one early, late or three at once, and every remaining time is recalculated. When what is left no longer fits, the app stops asking for it instead of piling up reminders, but you can still mark it.',
    },
    {
      title: 'It asks before it nags',
      text: 'Many people drink and forget to mark it. So one of the first reminders asks "how many so far?" rather than insisting, and the app learns the hours when you usually mark several at once and starts with the question then. In the morning, if yesterday ended incomplete, it asks whether something was left unmarked.',
    },
    {
      title: 'A day that ends while you sleep',
      text: 'The water day does not turn at midnight but in the middle of your sleep, so it works for people who go to bed at 1 am or work nights. Reminders start on their own when you wake up and stop when you go to bed, even if you never open the app.',
    },
    {
      title: 'Outside the app, too',
      text: 'A quiet pinned notification shows the current bottle, and a home-screen widget shows it emptying and marks it with one tap. The widget can be transparent, with its lettering turning light or dark to suit the wallpaper.',
    },
    {
      title: 'Built for people who are not into phones',
      text: 'One typeface, one main button, big type and plain words. Setup is guided, including the permissions Android hides, and the app warns you if the phone is delaying its reminders. It was checked on a small screen with enlarged text, in light and dark.',
    },
    {
      title: 'Testable by design',
      text: 'All the scheduling lives in plain Kotlin with no Android in it: the day is a list of what the person did, and the state, the deadlines and the reminders are always computed from it. That makes "ignored three reminders, then marked two at 6 pm" an ordinary unit test.',
    },
  ],
};

const copy: Localized<typeof en> = {
  en,
  pt: {
    category: 'Mobile / Android',
    intro:
      'Um app de lembrete de água para Android, para qualquer pessoa. Você diz o tamanho da garrafa, quantas quer beber e a que horas acorda e dorme; um dragãozinho cuida do resto. A garrafa na tela é o relógio: ela esvazia até o próximo horário, e uma olhada basta para saber se a sua já devia estar mais baixa.',
    download: 'Baixar para Android',
    downloadInfo: 'Versão 0.4 · 20 MB · Android 10 ou mais novo',
    downloadHelp: 'Ele não está na Play Store, então o Android vai pedir para você permitir a instalação de apps pelo navegador.',
    flow: ['Garrafa, meta e horários', 'Plano do dia', 'Alarmes na hora exata', 'Aviso com botões', 'Garrafa marcada', 'Plano novo'],
    note: 'Em fase inicial de testes (versão 0.4), instalado direto pelo APK. As telas são de um emulador, com dados inventados. O código é aberto, sob a GPL-3.0:',
    facts: [
      { value: '0', label: 'permissão de internet: sem conta, sem servidor, nada sai do celular além do backup do próprio Android' },
      { value: '1h30', label: 'é o máximo que se passa sem ao menos um toque silencioso entre duas garrafas' },
      { value: '33', label: 'testes automáticos dos horários, dos avisos e dos dados guardados' },
    ],
    shotsTitle: 'O app',
    shotCaptions: ['Hoje: a garrafa é o relógio', 'Histórico, ao lado da meta', 'Ajustes, numa tela só', 'Primeira abertura, guiada'],
    remindersTitle: 'Um dragão que insiste',
    reminders:
      'No horário, ele só pergunta. Se você ignora, ele volta depois de 20 minutos, depois de 10 em 10, e cada vez mais teatral: escreve um poema para a garrafa, canta, desmaia. Todo aviso tem os próprios botões, "Terminei" e "Já vou", então nem precisa abrir o app. Prefere menos drama? Uma chave troca para um tom calmo.',
    remindersAlt: 'Dois avisos de verdade: “Garrafa 3. O horário é agora. Terminou?” e, uma hora e meia depois, “Última cena do último ato. O dragão desmaia. Só água acorda ele.”',
    parts: [
      {
        title: 'O plano segue você, não o relógio',
        text: 'O dia é dividido pelas garrafas que faltam, mirando terminar uma hora antes de dormir. Marque uma cedo, tarde ou três de uma vez, e todos os horários que restam são refeitos. Quando o que falta não cabe mais no dia, o app para de cobrar em vez de amontoar avisos, mas ainda dá para marcar.',
      },
      {
        title: 'Pergunta antes de cobrar',
        text: 'Muita gente bebe e esquece de marcar. Por isso um dos primeiros avisos pergunta "quantas já foram?" em vez de insistir, e o app aprende as horas em que você costuma marcar várias juntas e, nelas, já começa pela pergunta. De manhã, se ontem ficou incompleto, ele pergunta se faltou marcar.',
      },
      {
        title: 'Um dia que acaba enquanto você dorme',
        text: 'O dia da água não vira à meia-noite, e sim no meio do seu sono, então serve para quem dorme à 1h ou trabalha de madrugada. Os avisos começam sozinhos na hora de acordar e param na de dormir, mesmo que você nunca abra o app.',
      },
      {
        title: 'Também fora do app',
        text: 'Um aviso fixo e silencioso mostra a garrafa da vez, e um widget na tela inicial mostra ela esvaziando e marca com um toque. O widget pode ser transparente, com a letra clara ou escura conforme o papel de parede.',
      },
      {
        title: 'Feito para quem não liga para celular',
        text: 'Uma fonte só, um botão principal, letra grande e palavras simples. A configuração é guiada, inclusive as permissões que o Android esconde, e o app avisa se o celular estiver atrasando os avisos. Foi conferido em tela pequena com letra aumentada, no claro e no escuro.',
      },
      {
        title: 'Feito para ser testado',
        text: 'Toda a conta dos horários fica em Kotlin puro, sem nada de Android: o dia é a lista do que a pessoa fez, e o estado, os horários e os avisos são sempre calculados a partir dela. Assim, "ignorou três avisos e marcou duas às 18h" é um teste comum.',
      },
    ],
  },
};

export default function DragoleContent() {
  const { lang } = useLanguage();
  const t = copy[lang];

  return (
    <main className="relative min-h-screen bg-paper overflow-hidden">
      <div className="absolute inset-0 dot-pattern pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 pt-16 pb-24">
        <CaseNav />

        <header className="mt-10 mb-16">
          <span className="text-sm font-medium text-terra mb-4 block">{t.category}</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">Dragole</h1>
          <p className="max-w-3xl text-lg text-foreground/60 leading-relaxed">{t.intro}</p>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href={APK} download className="btn-premium">
              <Download className="w-4 h-4" />
              {t.download}
            </a>
            <span className="text-sm text-foreground/60">{t.downloadInfo}</span>
          </div>
          <p className="mt-3 max-w-3xl text-sm text-foreground/50">{t.downloadHelp}</p>

          <figure className="mt-10">
            <div className="premium-card border border-line/[0.1] shadow-2xl shadow-scrim/20 overflow-hidden">
              <img src="/dragole-capa.webp" alt="Dragole" width={1600} height={1000} className="w-full h-auto block" />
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

          <p className="mt-6 max-w-3xl text-sm text-foreground/50">
            {t.note}{' '}
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="text-terra hover:text-terra-2 transition-colors">
              github.com/its-danilo/dragole-app ↗
            </a>
          </p>
        </header>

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

        <section className="mb-20">
          <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-8">{t.shotsTitle}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {shots.map((image, i) => (
              <figure key={image}>
                <div className="premium-card border border-line/[0.1] shadow-xl shadow-scrim/10 overflow-hidden">
                  <img src={image} alt={t.shotCaptions[i]} width={720} height={1433} loading="lazy" className="w-full h-auto block" />
                </div>
                <figcaption className="mt-3 text-sm text-foreground/50">{t.shotCaptions[i]}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">{t.remindersTitle}</h2>
            <p className="text-foreground/60 leading-relaxed">{t.reminders}</p>
          </div>
          <div className="premium-card border border-line/[0.1] shadow-xl shadow-scrim/10 overflow-hidden">
            <img src="/dragole/avisos.webp" alt={t.remindersAlt} width={1120} height={820} loading="lazy" className="w-full h-auto block" />
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
          {t.parts.map((part) => (
            <section key={part.title}>
              <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-3">{part.title}</h2>
              <p className="text-foreground/60 leading-relaxed">{part.text}</p>
            </section>
          ))}
        </div>

        <RelatedProjects items={related} />
      </div>

      <Footer />
    </main>
  );
}
