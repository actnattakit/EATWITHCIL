import { useEffect, useMemo, useRef, useState } from 'react'
import { CATS, GROUPS, SEED } from './data.js'
import { T } from './i18n.js'
import { buildDeck, catById, load, mapsUrl, rank, save, searchPlaces } from './lib.js'

export default function App() {
  const [lang, setLang] = useState(() => load('lang', 'th'))
  const t = T[lang]
  const [screen, setScreen] = useState('home') // home | cats | pass | swipe | result | manage
  const [who, setWho] = useState(0)
  const [names, setNames] = useState(() => load('names', ['', '']))
  const [opts, setOpts] = useState(() => load('opts', { includeOutside: false, hideVisited: true }))
  const [custom, setCustom] = useState(() => load('custom', []))
  const [history, setHistory] = useState(() => load('history', { visited: {}, favs: {} }))
  const [picks, setPicks] = useState([{}, {}])
  const [swipes, setSwipes] = useState([{}, {}])
  const [deck, setDeck] = useState([])
  const [next, setNext] = useState(null)

  useEffect(() => save('lang', lang), [lang])
  useEffect(() => save('names', names), [names])
  useEffect(() => save('opts', opts), [opts])
  useEffect(() => save('custom', custom), [custom])
  useEffect(() => save('history', history), [history])

  const all = useMemo(() => [...SEED, ...custom], [custom])
  const nm = (i) => names[i].trim() || t[`p${i + 1}`]

  const go = (to, person) => { // hand-off screen between players
    setNext({ to, person })
    setScreen('pass')
  }
  const start = () => { setPicks([{}, {}]); setSwipes([{}, {}]); setWho(0); setScreen('cats') }

  const finishCats = () => {
    if (who === 0) { setWho(1); go('cats', 1) } else {
      const d = buildDeck(all, picks, opts, history)
      setDeck(d); setWho(0); go('swipe', 0)
    }
  }
  const finishSwipe = () => {
    if (who === 0) { setWho(1); go('swipe', 1) } else setScreen('result')
  }

  return (
    <div className="app">
      <header>
        <button className="lang" onClick={() => setLang(lang === 'th' ? 'en' : 'th')}>{lang === 'th' ? 'EN' : 'TH'}</button>
      </header>
      <main>
        {screen === 'home' && (
          <section className="card center">
            <div className="tiles" aria-hidden />
            <h1>{t.title}</h1>
            <p className="sub">{t.sub}</p>
            <label className="field">{t.names}
              <div className="row">
                <input value={names[0]} placeholder={t.p1} onChange={(e) => setNames([e.target.value, names[1]])} />
                <input value={names[1]} placeholder={t.p2} onChange={(e) => setNames([names[0], e.target.value])} />
              </div>
            </label>
            <label className="check"><input type="checkbox" checked={opts.includeOutside} onChange={(e) => setOpts({ ...opts, includeOutside: e.target.checked })} />{t.outside}</label>
            <label className="check"><input type="checkbox" checked={opts.hideVisited} onChange={(e) => setOpts({ ...opts, hideVisited: e.target.checked })} />{t.hideVisited}</label>
            <button className="primary" onClick={start}>{t.start}</button>
            <button className="ghost" onClick={() => setScreen('manage')}>{t.manage} ({all.length})</button>
          </section>
        )}

        {screen === 'cats' && (
          <Cats t={t} lang={lang} name={nm(who)} pick={picks[who]}
            setPick={(p) => setPicks(picks.map((x, i) => (i === who ? p : x)))} onDone={finishCats} />
        )}

        {screen === 'pass' && (
          <section className="card center pass">
            <div className="big">🙈</div>
            <h2>{t.pass(nm(next.person))}</h2>
            <p className="sub">{t.passHint}</p>
            <button className="primary" onClick={() => setScreen(next.to)}>{t.ready}</button>
          </section>
        )}

        {screen === 'swipe' && (
          <Swipe t={t} lang={lang} name={nm(who)} deck={deck} onSwipe={(id, v) => setSwipes(swipes.map((s, i) => (i === who ? { ...s, [id]: v } : s)))} onDone={finishSwipe} />
        )}

        {screen === 'result' && (
          <Result t={t} lang={lang} deck={deck} picks={picks} swipes={swipes} history={history} setHistory={setHistory} onAgain={() => setScreen('home')} />
        )}

        {screen === 'manage' && (
          <Manage t={t} lang={lang} all={all} custom={custom} setCustom={setCustom} history={history} setHistory={setHistory} onBack={() => setScreen('home')} />
        )}
      </main>
    </div>
  )
}

function CatChip({ c, state, lang, onClick }) {
  return (
    <button className={'chip ' + (state || '')} onClick={onClick}>
      <span>{c.e}</span> {lang === 'th' ? c.th : c.en}
      {state === 'like' && ' 💚'}{state === 'veto' && ' 🚫'}
    </button>
  )
}

function Cats({ t, lang, name, pick, setPick, onDone }) {
  const cycle = (id) => {
    const cur = pick[id]
    const p = { ...pick }
    if (!cur) p[id] = 'like'; else if (cur === 'like') p[id] = 'veto'; else delete p[id]
    setPick(p)
  }
  return (
    <section className="card">
      <h2>{t.catsTitle(name)}</h2>
      <p className="sub">{t.catsHint}</p>
      {GROUPS.map((g) => (
        <div key={g.id} className="group">
          <h3>{lang === 'th' ? g.th : g.en}</h3>
          <div className="chips">
            {CATS.filter((c) => c.g === g.id).map((c) => <CatChip key={c.id} c={c} lang={lang} state={pick[c.id]} onClick={() => cycle(c.id)} />)}
          </div>
        </div>
      ))}
      <button className="primary sticky" onClick={onDone}>{t.next}</button>
    </section>
  )
}

function Tags({ r, lang }) {
  return <div className="chips small">{r.tags.map((id) => catById[id] && <span key={id} className="tag">{catById[id].e} {lang === 'th' ? catById[id].th : catById[id].en}</span>)}</div>
}

function Swipe({ t, lang, name, deck, onSwipe, onDone }) {
  const [i, setI] = useState(0)
  const [dx, setDx] = useState(0)
  const startX = useRef(null)
  const r = deck[i]
  if (!deck.length) return <section className="card center"><p>{t.empty}</p><button className="primary" onClick={onDone}>{t.next}</button></section>
  if (!r) return <section className="card center"><div className="big">✅</div><button className="primary" onClick={onDone}>{t.next}</button></section>
  const decide = (v) => { onSwipe(r.id, v); setDx(0); setI(i + 1) }
  const down = (e) => { startX.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId) }
  const move = (e) => { if (startX.current != null) setDx(e.clientX - startX.current) }
  const up = () => { if (dx > 90) decide('like'); else if (dx < -90) decide('nope'); else setDx(0); startX.current = null }
  return (
    <section className="swipe">
      <h2>{t.swipeTitle(name)} <small>{i + 1}/{deck.length}</small></h2>
      <p className="sub">{t.swipeHint}</p>
      <div className="stack">
        <article className="place" style={{ transform: `translateX(${dx}px) rotate(${dx / 20}deg)` }} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          {dx > 40 && <span className="stamp yes">{t.like}</span>}
          {dx < -40 && <span className="stamp no">{t.nope}</span>}
          <h3>{r.name}</h3>
          {r.mine && <span className="badge">⭐ {t.mine}</span>}
          {r.verified === false && <p className="muted">⚠️ {t.unverified}</p>}
          {r.dish && <p>🍽️ {r.dish}</p>}
          {r.note && <p className="muted">{r.note}</p>}
          {r.rating && <p>⭐ {r.rating} ({r.ratings})</p>}
          {r.hours && <p className="muted">🕒 {r.hours}</p>}
          <p className="muted">{r.area === 'in' ? '📍 ' + t.inTown : '🚗 ' + t.outTown}</p>
          <Tags r={r} lang={lang} />
        </article>
      </div>
      <div className="actions">
        <button className="round no" onClick={() => decide('nope')}>✕<small>{t.nope}</small></button>
        <button className="round ok" onClick={() => decide('ok')}>〰<small>{t.skip}</small></button>
        <button className="round yes" onClick={() => decide('like')}>♥<small>{t.like}</small></button>
      </div>
    </section>
  )
}

function Result({ t, lang, deck, picks, swipes, history, setHistory, onAgain }) {
  const ranked = useMemo(() => rank(deck, picks, swipes, history.favs), [])
  const anyBoth = ranked.some((x) => x.both)
  const [spinIdx, setSpinIdx] = useState(null)
  const [done, setDone] = useState(null)
  const top = ranked.slice(0, 5)
  const spin = () => {
    setDone(null)
    let n = 0
    const total = 18 + Math.floor(Math.random() * 8)
    const tick = () => {
      setSpinIdx(n % top.length); n++
      if (n < total) setTimeout(tick, 60 + n * 8)
      else {
        const weights = top.map((x) => x.score); const sum = weights.reduce((a, b) => a + b, 0)
        let roll = Math.random() * sum, k = 0
        while (k < top.length - 1 && roll > weights[k]) { roll -= weights[k]; k++ }
        setSpinIdx(k); setDone(top[k])
      }
    }
    tick()
  }
  const mark = (kind, id) => setHistory((h) => {
    const next = { ...h, [kind]: { ...h[kind] } }
    if (kind === 'visited') next.visited[id] = Date.now()
    else if (next.favs[id]) delete next.favs[id]; else next.favs[id] = true
    return next
  })
  return (
    <section className="card">
      <h2>{t.resultTitle}</h2>
      {!ranked.length && <p>{t.empty}</p>}
      {ranked.length > 0 && !anyBoth && <p className="notice">{t.noMatch}</p>}
      {ranked.length > 1 && <button className="primary" onClick={spin}>{t.spin}</button>}
      {done && <div className="winner"><small>{t.chosen}</small><h3>{done.r.name}</h3><a href={mapsUrl(done.r)} target="_blank" rel="noreferrer">📍 {t.map}</a></div>}
      <ol className="results">
        {ranked.map((x, i) => (
          <li key={x.r.id} className={top[spinIdx]?.r.id === x.r.id && i < 5 ? 'hl' : ''}>
            <div className="rowtop">
              <strong>{x.r.name}</strong>
              <span className="pct">{x.score}% {t.match}</span>
            </div>
            <div className="bar"><i style={{ width: x.score + '%' }} /></div>
            {x.both && <span className="badge">{t.both}</span>}
            {x.r.dish && <p className="muted">🍽️ {x.r.dish}</p>}
            <div className="links">
              <a href={mapsUrl(x.r)} target="_blank" rel="noreferrer">📍 {t.map}</a>
              {x.r.tiktok && <a href={x.r.tiktok} target="_blank" rel="noreferrer">🎵 {t.tiktok}</a>}
              <button onClick={() => mark('favs', x.r.id)}>{history.favs[x.r.id] ? '★' : '☆'} {t.fav}</button>
              <button onClick={() => mark('visited', x.r.id)}>✔ {t.visited}</button>
            </div>
          </li>
        ))}
      </ol>
      <button className="ghost" onClick={onAgain}>{t.again}</button>
    </section>
  )
}

function Manage({ t, lang, all, custom, setCustom, history, setHistory, onBack }) {
  const blank = { name: '', dish: '', note: '', tiktok: '', mapsUrl: '', area: 'in', tags: [] }
  const [f, setF] = useState(blank)
  const [key, setKey] = useState(() => load('gkey', ''))
  const [q, setQ] = useState('')
  const [found, setFound] = useState([])
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const toggle = (id) => setF({ ...f, tags: f.tags.includes(id) ? f.tags.filter((x) => x !== id) : [...f.tags, id] })
  const add = () => { if (!f.name.trim()) return; setCustom([...custom, { ...f, id: 'c' + Date.now(), source: 'custom' }]); setF(blank) }
  const doSearch = async () => {
    setErr(''); setBusy(true); save('gkey', key)
    try { setFound(await searchPlaces(q || 'ร้านอาหาร ภูเก็ต', key)) } catch (e) { setErr(String(e.message || e)) }
    setBusy(false)
  }
  return (
    <section className="card">
      <button className="ghost" onClick={onBack}>← {t.back}</button>
      <h2>{t.add}</h2>
      <input placeholder={t.name} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
      <input placeholder={t.dish} value={f.dish} onChange={(e) => setF({ ...f, dish: e.target.value })} />
      <input placeholder={t.note} value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} />
      <input placeholder={t.tiktokUrl} value={f.tiktok} onChange={(e) => setF({ ...f, tiktok: e.target.value })} />
      <input placeholder={t.mapsLink} value={f.mapsUrl} onChange={(e) => setF({ ...f, mapsUrl: e.target.value })} />
      <div className="row">
        <button className={'chip ' + (f.area === 'in' ? 'like' : '')} onClick={() => setF({ ...f, area: 'in' })}>📍 {t.inTown}</button>
        <button className={'chip ' + (f.area === 'out' ? 'like' : '')} onClick={() => setF({ ...f, area: 'out' })}>🚗 {t.outTown}</button>
      </div>
      <h3>{t.tagsLabel}</h3>
      <div className="chips">{CATS.map((c) => <CatChip key={c.id} c={c} lang={lang} state={f.tags.includes(c.id) ? 'like' : ''} onClick={() => toggle(c.id)} />)}</div>
      <button className="primary" onClick={add}>{t.save}</button>

      <h2>{t.places}</h2>
      <input type="password" placeholder={t.apiKey} value={key} onChange={(e) => setKey(e.target.value)} />
      <div className="row"><input placeholder="เช่น ก๋วยเตี๋ยว เมืองภูเก็ต" value={q} onChange={(e) => setQ(e.target.value)} /><button className="primary" disabled={!key || busy} onClick={doSearch}>{t.search}</button></div>
      {err && <p className="notice">{err}</p>}
      {found.map((p) => (
        <div key={p.id} className="found">
          <div><strong>{p.name}</strong><p className="muted">⭐ {p.rating ?? '-'} · {p.note}</p></div>
          <button className="chip like" onClick={() => { setCustom([...custom.filter((c) => c.id !== p.id), p]); setFound(found.filter((x) => x.id !== p.id)) }}>{t.addIt}</button>
        </div>
      ))}

      <h2>{t.myList} ({all.length})</h2>
      <p className="muted">{t.seedNote}</p>
      {all.map((r) => (
        <div key={r.id} className="found">
          <div><strong>{history.favs[r.id] ? '★ ' : ''}{r.name}</strong><p className="muted">{r.area === 'in' ? t.inTown : t.outTown}</p></div>
          {custom.some((c) => c.id === r.id) && <button className="chip veto" onClick={() => setCustom(custom.filter((c) => c.id !== r.id))}>{t.del}</button>}
        </div>
      ))}
    </section>
  )
}
