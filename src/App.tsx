import { useRef, useState, type FormEvent } from 'react'

const phone = '+370 644 34447'
const phoneLink = 'tel:+37064434447'
const email = 'mb.ralveta@gmail.com'
const frame = 'mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16'
const label = 'text-sm font-semibold tracking-[0.14em] uppercase'
const heading = 'text-[clamp(2.45rem,5.15vw,4.85rem)] font-semibold leading-[1.06] tracking-[-0.035em]'
const button = 'inline-flex min-h-12 items-center justify-center gap-5 px-5 text-sm font-semibold transition-colors'

const nav = [
  ['Paslaugos', 'paslaugos'], ['Kaip dirbame', 'eiga'], ['Atlikti darbai', 'darbai'], ['Kontaktai', 'kontaktai'],
]

const paths = {
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  diagonal: 'M6 18 18 6M7 6h11v11',
  down: 'M12 4v15m-6-6 6 6 6-6',
  phone: 'M21 16.2v3a1.8 1.8 0 0 1-2 1.8A18 18 0 0 1 3 5a1.8 1.8 0 0 1 1.8-2h3a1.8 1.8 0 0 1 1.8 1.5l.5 2.7a1.8 1.8 0 0 1-.5 1.8L8.4 10a14 14 0 0 0 5.6 5.6l1.1-1.2a1.8 1.8 0 0 1 1.8-.5l2.6.5a1.8 1.8 0 0 1 1.5 1.8Z',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  menu: 'M3 7h18M3 12h18M3 17h18',
  close: 'm5 5 14 14M19 5 5 19',
  layers: 'm2 8 10-5 10 5-10 5-10-5Zm0 4 10 5 10-5M2 16l10 5 10-5',
  ruler: 'm3 16 13-13 5 5L8 21 3 16ZM7 12l3 3m0-6 3 3m0-6 3 3',
  shield: 'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Zm-4-10 3 3 5-6',
  pin: 'M19 9c0 5-7 11-7 11S5 14 5 9a7 7 0 1 1 14 0Zm-4 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  facebook: 'M14 21v-8h3l.5-4H14V7c0-1.1.4-2 2-2h2V2.5L15 2c-3 0-5 1.8-5 5v2H7v4h3v8',
  instagram: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm9 9a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm1.5-5.5h.01',
}

function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0"><path d={paths[name]} /></svg>
}

function Brand({ light = false }: { light?: boolean }) {
  return <a href="#pradzia" aria-label="MB „Ralveta“ – į pradžią" className="inline-flex min-h-11 items-center gap-2.5">
    <svg width="34" height="35" viewBox="0 0 34 35" fill="none" aria-hidden="true">
      <path d="M4 30V10L13 5v25M17 30V9l9-5v16l-9 5m0-2 13 7" stroke={light ? '#c3a686' : '#8b6747'} strokeWidth="2.2" strokeLinejoin="round" />
    </svg>
    <span className="font-sans text-[23px] leading-none font-extrabold tracking-[0.13em]">RALVETA</span>
  </a>
}

const advantages = [
  { icon: 'shield', title: '5 metų garantija', desc: 'Visiems atliktiems darbams' },
  { icon: 'layers', title: 'Pasirūpiname medžiagomis', desc: 'Vienas pasiūlymas visam projektui' },
  { icon: 'ruler', title: 'Miltelinis dažymas', desc: 'Vartų apsauga nuo korozijos' },
  { icon: 'pin', title: 'Pilnas įrengimas', desc: 'Nuo betonavimo iki automatikos' },
] as const

const services = [
  { name: 'Tvoros', description: 'Gaminame ir montuojame ilgaamžes tvoras pagal sklypo architektūrą.', items: ['Rombo tvoros', 'Tvoralenčių tvoros', 'Segmentinės tvoros', 'Gamyba ir montavimas'] },
  { name: 'Vartai ir automatika', description: 'Gaminame ir montuojame kiemo vartus bei vartelius. Visi vartai dažomi milteliniu būdu apsaugai nuo rūdžių.', items: ['Vartų ir vartelių gamyba', 'Miltelinis dažymas', 'Vartų automatikos montavimas'] },
  { name: 'Betonavimo darbai', description: 'Įrengiame tvirtus pagrindus tvoroms, vartams ir šlaitams.', items: ['Stulpų betonavimas', 'Pakabinami borteliai', 'Vartų banketės betonavimas', 'Atraminių sienų betonavimas'] },
]

const steps = [
  ['Aptariame poreikius', 'Papasakokite, kokios tvoros ar vartų norite. Jei turite, atsiųskite sklypo nuotraukų ir apytikslius matmenis.'],
  ['Matuojame ir įvertiname', 'Atvykę į sklypą patiksliname matmenis, įvertiname reljefą ir įvažiavimą.'],
  ['Paruošiame pasiūlymą', 'Suderiname medžiagas, kainą ir terminus. Patvirtinus pasiūlymą, pradedame gamybą. Pasirūpiname visomis medžiagomis.'],
  ['Sumontuojame', 'Įrengiame pamatus, sumontuojame tvorą ar vartus ir, jei užsakyta, sureguliuojame automatiką. Darbams suteikiame 5 metų garantiją.'],
]

const projects = [
  { name: 'Rombo tvora ir kiemo vartai', tag: 'Tvoros ir vartai', image: '/images/ralveta-work-0.webp' },
  { name: 'Tvoralenčių tvora', tag: 'Metalinės tvoros', image: '/images/ralveta-work-1.webp' },
  { name: 'Betoninė atraminė siena', tag: 'Betonavimas', image: '/images/ralveta-work-2.webp' },
]

function SectionLabel({ children }: { children: string }) {
  return <div className={`${label} mb-5 flex items-center gap-3`}><span aria-hidden="true" className="h-3.5 w-px bg-bronze/75" />{children}</div>
}

function ServiceDrawing({ index }: { index: number }) {
  return <svg viewBox="0 0 320 132" fill="none" aria-hidden="true" className="h-[125px] w-full" stroke="currentColor" strokeWidth="1.35">
    <path opacity=".28" d="M18 111h284M25 115h270M42 27v83m236-83v83" strokeDasharray="3 4" />
    {index === 0 && <>
      <path d="M49 106V35h8v71m206 0V35h8v71M57 49h206m-206 45h206" />
      {Array.from({ length: 19 }, (_, i) => <path key={i} d={`M${65 + i * 10.5} 42v59`} />)}
    </>}
    {index === 1 && <>
      <path d="M47 108V36h10v72m206 0V36h10v72M57 43h206v58H57zM160 43v58m-7-31v8m14-8v8" />
      {[51, 59, 67, 75, 83, 91].map(y => <path key={y} d={`M58 ${y}h94m16 0h94`} />)}
    </>}
    {index === 2 && <>
      <path d="m44 81 75-31h153l-58 31H44Zm0 0v24h170l58-32V50M214 81v24m-136 0V81m58 24V81m37 24V81m58-9H66m182-9H87m178-9H110M140 50V33h6v17m61 0V32h6v18m-67-12h61" />
      <path d="m226 90 30-16m-196 21h7m29 0h20m35 0h9m25 0h16" opacity=".55" />
    </>}
  </svg>
}

function Photo({ src, alt, hero = false }: { src: string; alt: string; hero?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div className="absolute inset-0 grid place-items-center bg-[#393834] p-6 text-center text-sm text-white">{hero ? '' : 'Nuotrauka šiuo metu nepasiekiama'}</div>
    : <img src={src} alt={alt} onError={() => setFailed(true)} loading={hero ? 'eager' : 'lazy'} fetchPriority={hero ? 'high' : undefined} className={`absolute inset-0 size-full object-cover ${hero ? 'object-[60%_57%]' : 'object-[center_63%]'}`} />
}

export default function App() {
  const [menu, setMenu] = useState(false)
  const [service, setService] = useState('')
  const [project, setProject] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const gallery = useRef<HTMLDialogElement>(null)
  const inquiryTrigger = useRef<HTMLElement | null>(null)
  const galleryTrigger = useRef<HTMLElement | null>(null)

  function openInquiry(kind = '') {
    inquiryTrigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setService(kind)
    dialog.current?.showModal()
  }

  function sendInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = `Užklausa: ${service || 'MB „Ralveta“'}`
    const message = `Vardas: ${data.get('name')}\nKontaktai: ${data.get('contact')}\nPaslauga: ${service || 'Nepasirinkta'}\n\n${data.get('message')}`
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`
  }

  return (
    <>
      <header id="pradzia" className="relative z-10 bg-paper">
        <div className={`${frame} flex min-h-[72px] items-center justify-between gap-6 lg:min-h-[80px]`}>
          <a href="#pradzia" aria-label="MB „Ralveta“ – į pradžią" className="inline-flex min-h-11 shrink-0 items-center">
            <img src="/images/ralveta-logo.png" alt="RALVETA" width={164} height={44} className="block h-auto w-[164px]" />
          </a>
          <nav aria-label="Pagrindinė navigacija" className="hidden items-center gap-7 lg:flex xl:gap-10">
            {nav.map(([text, id]) => <a key={id} className="inline-flex min-h-11 items-center text-sm font-semibold hover:text-bronze" href={`#${id}`}>{text}</a>)}
          </nav>
          <a href={phoneLink} className="hidden min-h-11 items-center gap-2.5 border border-[#d9d0c3] px-4 text-sm font-semibold hover:bg-stone lg:inline-flex"><span className="text-bronze"><Icon name="phone" size={16} /></span>{phone}</a>
          <button type="button" className="grid size-11 place-items-center border border-[#d9d0c3] lg:hidden" aria-label={menu ? 'Uždaryti meniu' : 'Atidaryti meniu'} aria-expanded={menu} aria-controls="mobilus-meniu" onClick={() => setMenu(!menu)}><Icon name={menu ? 'close' : 'menu'} /></button>
        </div>
        <nav id="mobilus-meniu" aria-label="Mobilioji navigacija" hidden={!menu} className={`${frame} border-t border-line bg-paper py-3 lg:hidden`}>
          {nav.map(([text, id]) => <a key={id} href={`#${id}`} className="flex min-h-11 items-center text-sm font-semibold" onClick={() => setMenu(false)}>{text}</a>)}
          <a href={phoneLink} className="flex min-h-11 items-center gap-2 text-sm font-semibold text-bronze"><Icon name="phone" size={16} />{phone}</a>
        </nav>
      </header>

      <main>
        <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-graphite text-white">
          <Photo hero src="/images/ralveta-hero.webp" alt="" />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(18,18,17,0.89)_0%,rgba(18,18,17,0.62)_45%,rgba(18,18,17,0.12)_100%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgba(18,18,17,0.66)_0%,transparent_32%)]" />
          <div className={`${frame} relative flex min-h-[610px] flex-col justify-between pt-[clamp(3.5rem,6vw,6.2rem)] pb-5 md:min-h-[650px]`}>
            <div className="max-w-[920px]">
              <p className={`${label} mb-6 flex items-center gap-3 text-[#ead6bd]`}><span className="h-px w-8 bg-[#c3a686]" />Tvoros · Vartai · Betonavimas</p>
              <h1 id="hero-title" className="text-[clamp(2.35rem,5.15vw,4.85rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
                <span className="md:block">Tvorų ir vartų gamyba</span>{' '}
                <span className="md:block">bei montavimas</span>{' '}
                <span className="md:block">Vilniuje ir visoje Lietuvoje</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#f0ece6] md:text-[18px]">Patikimi aptvėrimo sprendimai nuo pamatų betonavimo iki milteliniu būdu dažytų vartų ir automatikos. Pasirūpiname medžiagomis, darbams suteikiame 5 metų garantiją.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button className={`${button} bg-[#d0b392] text-graphite hover:bg-[#e1c8aa]`} onClick={() => openInquiry()}>Gauti pasiūlymą <Icon name="diagonal" size={17} /></button>
                <a className={`${button} border border-[#e7ded3] bg-[#181817]/40 hover:bg-graphite`} href={phoneLink}><Icon name="phone" size={16} />{phone}</a>
              </div>
            </div>
            <div className="mt-11 flex items-center justify-between gap-4 border-t border-white/40">
              <a href="#paslaugos" className={`${label} inline-flex min-h-11 items-center gap-2.5 text-[#f0ece6] hover:text-[#ead6bd]`}><Icon name="down" size={15} /> Paslaugos</a>
              <span className={`${label} hidden text-[#f0ece6] sm:inline`}>Vilnius / Lietuva</span>
            </div>
          </div>
        </section>

        <section aria-label="Privalumai" className="border-b border-line bg-stone">
          <ul className={`${frame} grid grid-cols-1 gap-x-5 py-2 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-0 lg:py-6`}>
            {advantages.map(({ icon, title, desc }, i) => <li key={title} className={`flex items-start gap-3.5 border-line py-4 sm:py-5 lg:min-h-[82px] lg:py-2 ${i ? 'border-t sm:border-t-0 lg:border-l lg:pl-5 xl:pl-7' : ''}`}>
              <span className="mt-0.5 text-bronze"><Icon name={icon} size={26} /></span>
              <div><h2 className="text-base leading-snug font-bold">{title}</h2><p className="mt-1 text-sm leading-snug text-muted">{desc}</p></div>
            </li>)}
          </ul>
        </section>

        <section id="paslaugos" className={`${frame} scroll-mt-5 py-16 lg:py-24`}>
          <SectionLabel>Paslaugos</SectionLabel>
          <div className="mb-9 grid gap-5 lg:mb-12 lg:grid-cols-[1.55fr_1fr] lg:items-end">
            <h2 className={heading}>Nuo pamatų iki vartų</h2>
            <p className="max-w-[28rem] text-base leading-relaxed text-muted lg:justify-self-end">Galime pasirūpinti visu projektu arba atlikti tik tuos darbus, kurių reikia jūsų sklypui.</p>
          </div>
          <div className="grid gap-px border border-line bg-line md:grid-cols-3">
            {services.map(({ name, description, items }, i) => <article key={name} className="flex flex-col bg-paper p-5 sm:p-7">
              <div className="mb-6 bg-stone px-3 pt-8 text-bronze">
                <ServiceDrawing index={i} />
              </div>
              <h3 className="text-[27px] leading-tight font-semibold tracking-[-0.025em] lg:text-[30px]">{name}</h3>
              <p className="mt-3 mb-5 text-base leading-relaxed text-muted">{description}</p>
              <ul className="mt-auto mb-4 border-t border-line pt-3 text-sm leading-relaxed">
                {items.map(item => <li key={item} className="flex gap-2 py-1"><span className="text-bronze" aria-hidden="true">—</span>{item}</li>)}
              </ul>
              <button onClick={() => openInquiry(name)} className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold text-bronze hover:underline" aria-label={`Teirautis apie paslaugą: ${name}`}>Teirautis <Icon name="diagonal" size={16} /></button>
            </article>)}
          </div>
        </section>

        <section id="eiga" className="scroll-mt-5 border-y border-line bg-stone">
          <div className={`${frame} py-16 lg:py-24`}>
            <SectionLabel>Darbų eiga</SectionLabel>
            <h2 className={`${heading} mb-9 lg:mb-13`}>Kaip dirbame</h2>
            <ol className="grid gap-x-7 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map(([title, desc], i) => <li key={title} className="border-t border-[#c5b49f] pt-5">
                <span className="text-sm font-semibold tabular-nums text-bronze">0{i + 1} /</span>
                <h3 className="mt-3 text-[22px] font-semibold leading-tight tracking-[-0.025em]">{title}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted">{desc}</p>
              </li>)}
            </ol>
          </div>
        </section>

        <section id="darbai" className={`${frame} scroll-mt-5 py-16 lg:py-24`}>
          <SectionLabel>Galerija</SectionLabel>
          <div className="mb-9 grid gap-5 lg:mb-12 lg:grid-cols-[1.55fr_1fr] lg:items-end">
            <h2 className={heading}>Atlikti darbai</h2>
            <p className="max-w-[28rem] text-base leading-relaxed text-muted lg:justify-self-end">Kol ruošiame savo darbų galeriją, čia pateikiame iliustracinius tvorų, vartų ir betonavimo pavyzdžius.</p>
          </div>
          <div className="grid gap-x-5 gap-y-8 md:grid-cols-[1.25fr_1fr_1fr]">
            {projects.map(({ name, tag, image }, i) => <button key={name} className="group w-full text-left" onClick={() => {
              galleryTrigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
              setProject(i)
              gallery.current?.showModal()
            }} aria-label={`Peržiūrėti pavyzdį: ${name}`}>
              <div className="relative h-[clamp(250px,31vw,410px)] overflow-hidden bg-graphite">
                <Photo src={image} alt={name} />
                <span className="absolute right-3 bottom-3 grid size-11 place-items-center bg-paper text-graphite transition-colors group-hover:bg-[#d0b392]"><Icon name="diagonal" size={18} /></span>
              </div>
              <div className="mt-3 border-b border-line pb-3">
                <p className={`${label} text-bronze`}>{tag}</p>
                <h3 className="mt-1 text-xl font-semibold tracking-[-0.02em]">{name}</h3>
              </div>
            </button>)}
          </div>
        </section>
      </main>

      <footer id="kontaktai" className="bg-graphite text-[#f3efe9]">
        <div className={`${frame} pt-14 lg:pt-19`}>
          <div className="grid gap-10 pb-12 lg:grid-cols-[1.38fr_1fr_0.8fr]">
            <div>
              <p className={`${label} mb-4 flex items-center gap-3 text-[#d5bda0]`}><span aria-hidden="true" className="h-3.5 w-px bg-[#d5bda0]" />Kontaktai</p>
              <h2 className="max-w-lg text-[clamp(2.35rem,4.85vw,4.45rem)] leading-[1.06] font-semibold tracking-[-0.035em]">Kontaktinė informacija</h2>
              <button onClick={() => openInquiry()} className={`${button} mt-6 bg-[#d0b392] text-graphite hover:bg-[#e1c8aa]`}>Siųsti užklausą <Icon name="diagonal" size={17} /></button>
            </div>
            <div className="lg:pt-10">
              <h3 className={`${label} mb-3 text-[#d5bda0]`}>Susisiekite</h3>
              <a href={phoneLink} className="flex min-h-11 w-fit items-center gap-3 font-semibold hover:underline"><Icon name="phone" size={17} />{phone}</a>
              <a href={`mailto:${email}`} className="flex min-h-11 w-fit items-center gap-3 font-semibold hover:underline"><Icon name="mail" size={18} />{email}</a>
            </div>
            <div className="lg:pt-10">
              <h3 className={`${label} mb-4 text-[#d5bda0]`}>Įmonės rekvizitai</h3>
              <p className="font-semibold">MB Ralveta</p>
              <ul className="mt-2 text-sm leading-relaxed text-[#d7d1c9]">
                <li>V. Nagevičiaus g. 3, LT-08237 Vilnius</li>
                <li>Įmonės kodas: 308183987</li>
                <li>PVM mokėtojo kodas: LT100021200919</li>
              </ul>
              <div className="mt-4 flex items-center gap-2.5 text-[#d7d1c9]">
                <Icon name="facebook" size={17} /><Icon name="instagram" size={17} />
                <span className="text-sm">Socialinių tinklų nuorodos ruošiamos</span>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-[#55534d] py-5">
            <Brand light />
            <p className="text-sm text-[#d7d1c9]">© {new Date().getFullYear()} MB „Ralveta“</p>
            <a href="#pradzia" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline">Į viršų <Icon name="diagonal" size={16} /></a>
          </div>
        </div>
      </footer>

      <dialog ref={dialog} aria-labelledby="inquiry-title" onClose={() => inquiryTrigger.current?.focus()} className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-auto border border-line bg-paper p-5 text-graphite backdrop:bg-black/70 sm:p-8">
        <div className="flex items-start justify-between gap-3">
          <h2 id="inquiry-title" className="text-3xl leading-tight font-semibold tracking-[-0.025em]">Siųsti užklausą</h2>
          <button type="button" autoFocus onClick={() => dialog.current?.close()} aria-label="Uždaryti užklausą" className="grid size-11 shrink-0 place-items-center border border-line hover:bg-stone"><Icon name="close" /></button>
        </div>
        <p className="mt-2 mb-5 text-sm leading-relaxed text-muted">Forma paruoš laišką jūsų el. pašto programoje, bet jo automatiškai neišsiųs.</p>
        <form onSubmit={sendInquiry} className="grid gap-4">
          <label className="grid gap-1.5 text-sm font-semibold">Jūsų vardas<input name="name" autoComplete="name" required className="min-h-11 border border-line bg-white p-2.5" /></label>
          <label className="grid gap-1.5 text-sm font-semibold">Telefonas arba el. paštas<input name="contact" required className="min-h-11 border border-line bg-white p-2.5" /></label>
          <label className="grid gap-1.5 text-sm font-semibold">Paslauga<select value={service} onChange={event => setService(event.target.value)} className="min-h-11 border border-line bg-white p-2.5"><option value="">Pasirinkite paslaugą</option>{services.map(({ name }) => <option key={name}>{name}</option>)}<option>Kelių paslaugų derinys</option></select></label>
          <label className="grid gap-1.5 text-sm font-semibold">Apie jūsų projektą<textarea name="message" required rows={3} className="min-h-20 resize-y border border-line bg-white p-2.5" /></label>
          <button className={`${button} justify-self-start bg-graphite text-white hover:bg-[#50453a]`} type="submit">Paruošti laišką <Icon name="diagonal" size={17} /></button>
        </form>
      </dialog>

      <dialog ref={gallery} aria-labelledby="gallery-title" onClose={() => galleryTrigger.current?.focus()} className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-auto bg-paper p-4 text-graphite backdrop:bg-black/75 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div><p className={`${label} text-bronze`}>Iliustracinis pavyzdys</p><h2 id="gallery-title" className="text-xl font-semibold">{projects[project].name}</h2></div>
          <button type="button" autoFocus onClick={() => gallery.current?.close()} aria-label="Uždaryti nuotrauką" className="grid size-11 shrink-0 place-items-center border border-line hover:bg-stone"><Icon name="close" /></button>
        </div>
        <div className="relative h-[min(63dvh,560px)] bg-graphite"><Photo key={project} src={projects[project].image} alt={projects[project].name} /></div>
        <div className="mt-3 flex items-center justify-between gap-3">
          <button className="min-h-11 px-2 text-sm font-semibold hover:bg-stone" onClick={() => setProject((project + projects.length - 1) % projects.length)}>Ankstesnė</button>
          <span className="text-sm text-muted" aria-live="polite">{project + 1} / {projects.length}</span>
          <button className="min-h-11 px-2 text-sm font-semibold hover:bg-stone" onClick={() => setProject((project + 1) % projects.length)}>Kita</button>
        </div>
      </dialog>
    </>
  )
}
