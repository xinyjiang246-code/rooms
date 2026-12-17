import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { WalkPlate } from '../components/WalkPlate';
import { CityArt } from '../components/CityArt';
import {
  lensLabels, makeCarry, WALK_LENSES, type Carry, type Era, type Lens,
} from '../lib/paris-time-walk';
import { CITY_WALKS, WALKS_HREF, findWalk, walkHref } from '../lib/city-walks';
import type { WalkStop } from '../lib/city-walk-types';
import { offerWalkStageDraft } from '../lib/walk-stage-draft';
import './paris-time-walk.css';

type Mode = { live: boolean; chatConfigured: boolean };
export function CityTimeWalk(mode:Mode) {
  const { cityId = '' }=useParams();
  const {lang}=useLang();
  const stop=findWalk(cityId);
  return stop ? <Walk key={stop.id} stop={stop} {...mode} />
    : <main className="page time-walk">
      <h1>{lang==='zh' ? '这座城还没有散步路线' : 'There’s no walk in this city'}</h1>
      <Link to={WALKS_HREF}>{lang==='zh' ? '去城市散步目录' : 'Browse the city walks'}</Link>
    </main>;
}

export function CityWalkIndex({ live }: {live:boolean}) {
  const {lang,t}=useLang();
  const zh=lang==='zh';
  return <main className="page time-walk walk-index">
    <nav className="time-walk-nav" aria-label={zh?'回去':'Back'}>
      <Link to="/?skip=1">{t.backHall}</Link>
      {live && <Link to="/cities">{zh?'回到城市房间':'Back to city rooms'}</Link>}
    </nav>
    <header className="time-walk-header">
      <p className="tw-kicker">{zh?'七座城 · 每城一站':'Seven cities · One stop in each'}</p>
      <h1>{zh?'城市时空散步':'City time walks'}</h1>
      <p>{zh?'不必身在那座城。带一个眼前的细节去旧时的街上，听一位同行者说说那里，再把问题带回来。':'You don’t have to be there. Take a detail from where you are to an earlier street, hear what a companion notices, and bring your question back.'}</p>
    </header>
    <ul className="tw-index-grid">
      {CITY_WALKS.map(stop=><li key={stop.id}><Link to={walkHref(stop.id)} className="tw-index-stop">
        <span className="tw-index-art"><CityArt id={stop.id} /></span>
        <span className="tw-index-copy"><strong>{stop.name[lang]} <span aria-hidden="true">↗</span></strong>
          <span>{stop.place[lang]}</span><small>{stop.past.era[lang]}</small></span>
      </Link></li>)}
    </ul>
    <p className="tw-quiet">{zh?'此处可核对的是地址、年代与出处。同行者的对白是预写演绎。':'Addresses, dates and sources can be checked. The companions’ dialogue is scripted.'}</p>
  </main>;
}

function Walk({ stop, live, chatConfigured }: Mode & {stop:WalkStop}) {
  const { lang } = useLang();
  const zh = lang === 'zh';
  const navigate = useNavigate();
  const [selectedFollowup, setSelectedFollowup] = useState<string | null>(null);
  const [era, setEra] = useState<Era>('now');
  const [guide, setGuide] = useState(stop.guides[0]);
  const [observation, setObservation] = useState('');
  const [question, setQuestion] = useState('');
  const [sample, setSample] = useState(false);
  const [carry, setCarry] = useState<Carry | null>(null);
  const [lens, setLens] = useState<Lens | null>(null);
  const [returned, setReturned] = useState(false);
  const [seenAgain, setSeenAgain] = useState('');
  const [markedAgain, setMarkedAgain] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const focus = useRef(false);
  const reading = carry ? guide.readings[lens ?? carry.lens] : null;
  const chosenFollowup = guide.followups.find(item => item.id === selectedFollowup);
  function toStage(){
    if (!live) return;
    const question = chosenFollowup?.prompt[lang] ?? carry?.question ?? guide.followups[0].prompt[lang];
    const ticket=offerWalkStageDraft(stop.id,guide.id,question);
    if (ticket) navigate('/cities/' + stop.id + '/stage', {state:{walkTicket:ticket}});
  }

  useEffect(() => {
    if (focus.current) {
      focus.current = false;
      title.current?.focus();
    }
  }, [era, carry, returned]);

  function cross(next: Era) {
    if (next === era) return;
    focus.current = true;
    setEra(next);
    if (next === 'now' && carry) setReturned(true);
  }

  function begin(event: FormEvent) {
    event.preventDefault();
    const slip = makeCarry(observation, question, sample);
    if (!slip) return;
    setCarry(slip);
    setLens(null);
    setReturned(false);
    focus.current = true;
    setEra('past');
  }

  function useExample() {
    const entry = stop.example[lang];
    setObservation(entry.observation);
    setQuestion(entry.question);
    setSample(true);
  }

  function reset() {
    setCarry(null); setObservation(''); setQuestion(''); setSample(false); setLens(null);
    setGuide(stop.guides[0]); setSelectedFollowup(null); setReturned(false); setSeenAgain(''); setMarkedAgain(false);
    focus.current = true;
    setEra('now');
  }

  return (
    <main className="page time-walk">
      <nav className="time-walk-nav" aria-label={zh ? '散步导航' : 'Walk navigation'}>
        <Link to={WALKS_HREF}>{zh ? '回到所有城市' : 'Browse all walks'}</Link>
        {stop.id==='paris' && <Link to="/cities/paris/demo">{zh ? '回到巴黎示例' : 'Back to the Paris sample'}</Link>}
        {live && <Link to={'/cities/' + stop.id + '/stage'}>{zh ? '去这座城的舞台' : 'Go to this city’s stage'}</Link>}
      </nav>

      <header className="time-walk-header">
        <p className="tw-kicker">{(zh ? '城市散步 · ' : 'City walk · ') + stop.name[lang]}</p>
        <h1>{stop.title[lang]}</h1>
        <p>{zh
          ? '把你今天看见的一小处带到过去。回来的时候，看它还会不会让你问同一个问题。'
          : 'Take one thing you notice today into the past. On your way back, see if it still makes you ask the same question.'}</p>
      </header>

      <div className="tw-timeline" role="group" aria-label={zh ? '选择时间' : 'Choose a moment'}>
        <button type="button" aria-pressed={era === 'now'} onClick={() => cross('now')}>
          <b>{zh ? '今天' : 'Today'}</b><span>{stop.now.short[lang]}</span>
        </button>
        <button type="button" aria-pressed={era === 'past'} onClick={() => cross('past')}>
          <b>{stop.past.era[lang]}</b><span>{stop.past.short[lang]}</span>
        </button>
      </div>

      <section className="tw-stop" aria-labelledby="tw-stop-title">
        <div className="tw-plate">
          <figure>
            <WalkPlate stop={stop} era={era} lang={lang} />
            <figcaption>{zh ? '散步插画 · 不是现场或历史照片' : 'Walk illustration · not a live view or an archive photograph'}</figcaption>
          </figure>
          <div className="tw-place-note">
            <p className="tw-kicker">{stop.place[lang]}</p>
            <h2 id="tw-stop-title" ref={title} tabIndex={-1}>{era === 'past'
              ? stop.past.heading[lang]
              : returned ? (zh ? '回到门外，再看一眼' : 'Back outside, look again') : stop.now.heading[lang]}</h2>
            <p className="tw-address" lang={lang==='en' && stop.addressEnglish ? undefined : stop.addressLang}>{lang==='en' ? stop.addressEnglish ?? stop.address : stop.address}</p>
            <p>{era === 'past'
              ? stop.past.fact[lang]
              : stop.now.detail[lang]}</p>
          </div>
        </div>

        {carry && (
          <aside className="tw-slip" aria-label={zh ? '从今天带来的纸条' : 'Your note carried from today'}>
            <p className="tw-kicker">{carry.sample ? (zh ? '示例纸条' : 'Sample note') : (zh ? '你从今天带来的纸条' : 'Your note from today')}</p>
            <p>{carry.observation}</p>
            <blockquote>{carry.question}</blockquote>
            <button type="button" className="tw-text-button" onClick={reset}>{zh ? '清掉纸条，重新走' : 'Clear the note and start again'}</button>
          </aside>
        )}

        {era === 'now' && !carry && (
          <form className="tw-composer" onSubmit={begin}>
            <p className="tw-kicker">{zh ? '一张带得走的纸条' : 'A note to take with you'}</p>
            <label htmlFor="tw-observation">{zh ? '你现在看见了什么？' : 'What do you see right now?'}</label>
            <textarea id="tw-observation" required rows={2} maxLength={220} value={observation}
              placeholder={stop.example[lang].observation}
              onChange={e => { setObservation(e.target.value); setSample(false); }} />
            <label htmlFor="tw-question">{zh ? '想把哪个问题带过去？' : 'What question will you take with you?'}</label>
            <textarea id="tw-question" required rows={2} maxLength={180} value={question}
              placeholder={stop.example[lang].question}
              onChange={e => { setQuestion(e.target.value); setSample(false); }} />
            <div className="tw-actions">
              <button className="tw-primary" type="submit" disabled={!observation.trim() || !question.trim()}>
                {zh ? '带着问题走到过去' : 'Take this question into the past'}
              </button>
              <button className="tw-text-button" type="button" onClick={useExample}>{zh ? '借一张示例纸条' : 'Use a sample note'}</button>
            </div>
            <p className="tw-quiet">{zh ? '不读取位置。纸条只在本页暂留。' : 'No location access. Your note stays on this page.'}</p>
          </form>
        )}

        {era === 'past' && (
          <>
            <section className="tw-guide" aria-label={zh ? '同行者' : 'Your companion'}>
              <p className="tw-kicker">{stop.guides.length > 1
                ? (zh ? '选一位同行者，听他介绍这里' : 'Choose someone to show you around')
                : (zh ? '听同行者介绍这里' : 'Let your companion show you around')}</p>
              {stop.guides.length > 1
                ? <div className="tw-guide-choices" role="group" aria-label={zh ? '选择同行者' : 'Choose a companion'}>
                  {stop.guides.map(option => (
                    <button key={option.id} type="button" aria-pressed={option.id === guide.id} onClick={() => {setGuide(option);setSelectedFollowup(null);}}>
                      <strong>{option.name[lang]}</strong><small>{option.role[lang]}</small>
                    </button>
                  ))}
                </div>
                : <p className="tw-single-guide"><strong>{guide.name[lang]}</strong><span>{guide.role[lang]}</span></p>}
              <p className="tw-provenance">{guide.kind === 'documented'
                ? (zh ? '有地点档案' : 'Documented connection')
                : (zh ? '跨时代访客 · 不是亲历者' : 'Guest across time · not a witness')}</p>
              <article className="tw-reply" aria-live="polite">
                <p className="tw-kicker">{zh ? '预写引路 · 不是人物原话' : 'Scripted introduction · not a historical quotation'}</p>
                <p className="tw-introduction">{guide.introduction[lang]}</p>
                <a href={guide.source.href} rel="noreferrer" target="_blank">{guide.source.label[lang]} <span aria-hidden="true">↗</span></a>
                <p className="tw-quiet">{guide.boundary[lang]}</p>
              </article>
              <div className="tw-followups">
                <p className="tw-kicker">{zh ? '还可以问他' : 'Ask about the scene'}</p>
                <div role="group" aria-label={zh ? '追问这个场景' : 'Ask a follow-up about the scene'}>
                  {guide.followups.map(item => (
                    <button type="button" key={item.id} aria-pressed={item.id===selectedFollowup}
                      onClick={() => setSelectedFollowup(item.id)}>{item.prompt[lang]}</button>
                  ))}
                </div>
                {chosenFollowup && <div className="tw-followup-reply" aria-live="polite">
                  <p className="tw-kicker">{zh ? '预写回应' : 'Scripted reply'}</p><p>{chosenFollowup.reply[lang]}</p>
                </div>}
              </div>
              {carry && reading
                ? <>
                    <div className="tw-turn" aria-live="polite">
                      <p className="tw-kicker">{zh ? '预写读法 · 回到你的纸条' : 'Scripted reading · Back to your note'}</p>
                      <p>{reading.note[lang]}</p>
                      <p className="tw-reframe"><span>{zh ? '问题变成了' : 'The question becomes'}</span>{reading.question[lang]}</p>
                    </div>
                    <details className="tw-direction">
                      <summary>{zh ? '示例没接到你的意思？换个读法' : 'Not what you meant? Choose another reading'}</summary>
                      <p className="tw-quiet">{zh
                        ? '这是预写散步，只按纸条里的词选择一个方向，不是实时理解。你也可以自己选。'
                        : 'This is a scripted walk. It picks a direction from words in the note, not from live interpretation. You can choose for yourself.'}</p>
                      <div role="group" aria-label={zh ? '换一个读法' : 'Choose a reading'}>
                        {WALK_LENSES.map(id => <button key={id} type="button" aria-pressed={id === (lens ?? carry.lens)} onClick={() => setLens(id)}>{lensLabels[id][lang]}</button>)}
                      </div>
                    </details>
                  </>
                : <p className="tw-quiet">{zh ? '要问自己的问题，先回今天写一张纸条也可以。' : 'You can also go back to today and bring a question of your own.'}</p>}
              <div className="tw-actions">
                <button type="button" className="tw-primary" onClick={() => cross('now')}>{carry
                  ? (zh ? '带着新问法回到今天' : 'Bring the new question back to today')
                  : (zh ? '回到今天写纸条' : 'Go back to today to write a note')}</button>
                {live && <button type="button" className="tw-text-button" onClick={toStage}>{zh
                  ? '把问题带到舞台，和' + guide.name.zh + '接着聊'
                  : 'Take this question to the stage with ' + guide.name.en}</button>}
              </div>
              {live && <p className="tw-quiet">{chatConfigured
                ? (zh ? '只带上当前问题作草稿，舞台不会自动发送，也不带走那句观察。' : 'Only the current question travels as a draft. Nothing is sent automatically, and your observation stays behind.')
                : (zh ? '本机尚未配置对话模型。你仍可把问题带到舞台改成草稿，不会自动发送。' : 'This local build has no chat model configured. You can still take the question to the stage to edit; nothing is sent.')}</p>}
            </section>
            <details className="tw-evidence">
              <summary>{stop.archiveLabel[lang]}</summary>
              <ul>{stop.sources.map(source => (
                <li key={source.href}>
                  <a href={source.href} rel="noreferrer" target="_blank">{source.label[lang]} <span aria-hidden="true">↗</span></a>
                  <p>{source.detail[lang]}</p>
                </li>
              ))}</ul>
            </details>
          </>
        )}

        {era === 'now' && carry && reading && (
          <section className="tw-return" aria-label={zh ? '回来之后' : 'On your return'}>
            <p className="tw-kicker">{zh ? '现在，你可以先不回答' : 'You don’t have to answer it yet'}</p>
            <p className="tw-reframe"><span>{zh ? '你带回来的问法' : 'The question you brought back'}</span>{reading.question[lang]}</p>
            <p>{reading.look[lang]}</p>
            <details>
              <summary>{zh ? '再记下一个细节' : 'Notice and add one more detail'}</summary>
              <label htmlFor="tw-again">{zh ? '这次你看到了什么？' : 'What do you see this time?'}</label>
              <textarea id="tw-again" maxLength={220} rows={2} value={seenAgain}
                onChange={e => { setSeenAgain(e.target.value); setMarkedAgain(false); }} />
              <button type="button" className="tw-text-button" disabled={!seenAgain.trim()} onClick={() => setMarkedAgain(true)}>
                {zh ? '留在这次散步里' : 'Keep it in this walk'}
              </button>
              {markedAgain && <p className="tw-quiet" role="status">{zh ? '这一眼留在本页了，离开后不保留。' : 'This detail is here for now. It won’t stay after you leave.'}</p>}
            </details>
            <button type="button" className="tw-text-button" onClick={() => cross('past')}>{stop.guides.length > 1 ? (zh ? '回去听另一位同行者' : 'Go back and hear the other companion') : (zh ? '再听一次这里的故事' : 'Revisit the earlier scene')}</button>
          </section>
        )}
      </section>
    </main>
  );
}
