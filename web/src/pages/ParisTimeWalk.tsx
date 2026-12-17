import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { TimeWalkScene } from '../components/TimeWalkScene';
import {
  address, envelopeExample, guideReading, guides, lensLabels, makeCarry,
  WALK_LENSES, WALK_SOURCES, type Carry, type Era, type Guide, type Lens,
} from '../lib/paris-time-walk';
import { walkFollowups, walkIntroductions } from '../lib/paris-walk-followups';
import { offerWalkStageDraft } from '../lib/walk-stage-draft';
import './paris-time-walk.css';

export function ParisTimeWalk({ live, chatConfigured }: { live: boolean; chatConfigured: boolean }) {
  const { lang } = useLang();
  const zh = lang === 'zh';
  const navigate = useNavigate();
  const [selectedFollowup, setSelectedFollowup] = useState<string | null>(null);
  const [era, setEra] = useState<Era>('now');
  const [guide, setGuide] = useState<Guide>('sartre');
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
  const reading = carry ? guideReading(guide, lens ?? carry.lens, lang) : null;
  const chosenFollowup = walkFollowups[guide].find(item => item.id === selectedFollowup);
  function toStage(){
    if (!live) return;
    const question = chosenFollowup?.prompt[lang] ?? carry?.question ?? walkFollowups[guide][0].prompt[lang];
    const ticket=offerWalkStageDraft(guide,question);
    if (ticket) navigate('/cities/paris/stage', {state:{walkTicket:ticket}});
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
    const entry = envelopeExample[lang];
    setObservation(entry.observation);
    setQuestion(entry.question);
    setSample(true);
  }

  function reset() {
    setCarry(null); setObservation(''); setQuestion(''); setSample(false); setLens(null);
    setGuide('sartre'); setSelectedFollowup(null); setReturned(false); setSeenAgain(''); setMarkedAgain(false);
    focus.current = true;
    setEra('now');
  }

  return (
    <main className="page time-walk">
      <nav className="time-walk-nav" aria-label={zh ? '巴黎的去处' : 'More in Paris'}>
        <Link to="/cities/paris/demo">{zh ? '回到巴黎示例' : 'Back to the Paris sample'}</Link>
        {live && <Link to="/cities/paris/stage">{zh ? '去巴黎舞台' : 'Go to the Paris stage'}</Link>}
      </nav>

      <header className="time-walk-header">
        <p className="tw-kicker">{zh ? '城市散步 · 巴黎第一站' : 'City walks · Paris, first stop'}</p>
        <h1>{zh ? '巴黎，同一个门口' : 'Paris, at the same door'}</h1>
        <p>{zh
          ? '把你今天看见的一小处带到过去。回来的时候，看它还会不会让你问同一个问题。'
          : 'Take one thing you notice today into the past. On your way back, see if it still makes you ask the same question.'}</p>
      </header>

      <div className="tw-timeline" role="group" aria-label={zh ? '选择时间' : 'Choose a moment'}>
        <button type="button" aria-pressed={era === 'now'} onClick={() => cross('now')}>
          <b>{zh ? '今天' : 'Today'}</b><span>{zh ? '门外' : 'Outside the door'}</span>
        </button>
        <button type="button" aria-pressed={era === 'past'} onClick={() => cross('past')}>
          <b>{zh ? '1940 年代 · 占领时期' : '1940s · Paris under Occupation'}</b><span>{zh ? '炉边' : 'Beside the stove'}</span>
        </button>
      </div>

      <section className="tw-stop" aria-labelledby="tw-stop-title">
        <div className="tw-plate">
          <figure>
            <TimeWalkScene era={era} lang={lang} />
            <figcaption>{zh ? '散步插画，不是现场或历史照片' : 'Illustration for the walk, not a live view or an archive photograph'}</figcaption>
          </figure>
          <div className="tw-place-note">
            <p className="tw-kicker">{zh ? '花神咖啡馆 · 圣日耳曼' : 'Café de Flore · Saint-Germain'}</p>
            <h2 id="tw-stop-title" ref={title} tabIndex={-1}>{era === 'past'
              ? (zh ? '火炉旁的桌子' : 'The table by the stove')
              : returned ? (zh ? '回到门外，再看一眼' : 'Back outside, look again') : (zh ? '先在门外站一会儿' : 'Pause outside for a moment')}</h2>
            <p className="tw-address" lang="fr">{address}</p>
            <p>{era === 'past'
              ? (zh ? '巴黎市说，这家店在战时仍供暖。店史里，炉子在室内；萨特回忆上午在这里工作，下午再回来见人。' : 'The city of Paris says the café stayed heated during the war. The café’s account describes a stove inside; Sartre recalls working here in the morning and coming back to see people later.')
              : (zh ? '留意门、靠窗的椅子，或一个人经过时的动作。不在巴黎也可以，用你手边的场景记下一个细节。' : 'Notice a doorway, a chair by the window, or what a passer-by does. If you’re not in Paris, use a detail from wherever you are.')}</p>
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
              placeholder={zh ? '门开着。我看见一张没坐人的椅子。' : 'The door is open. There’s an empty chair inside.'}
              onChange={e => { setObservation(e.target.value); setSample(false); }} />
            <label htmlFor="tw-question">{zh ? '想把哪个问题带过去？' : 'What question will you take with you?'}</label>
            <textarea id="tw-question" required rows={2} maxLength={180} value={question}
              placeholder={zh ? '我为什么没有进去？' : 'Why haven’t I stepped inside?'}
              onChange={e => { setQuestion(e.target.value); setSample(false); }} />
            <div className="tw-actions">
              <button className="tw-primary" type="submit" disabled={!observation.trim() || !question.trim()}>
                {zh ? '带着问题走到过去' : 'Take this question into the past'}
              </button>
              <button className="tw-text-button" type="button" onClick={useExample}>{zh ? '借一张示例纸条' : 'Use a sample note'}</button>
            </div>
            <p className="tw-quiet">{zh ? '不读取位置。纸条只在本页暂留；只有你主动选择去舞台，才会把选中的问题带成一份未发送草稿。' : 'No location access. The note stays on this page. Only if you choose to continue on the stage does the selected question travel there as an unsent draft.'}</p>
          </form>
        )}

        {era === 'past' && (
          <>
            <section className="tw-guide" aria-label={zh ? '两位同行者' : 'Two people to walk with'}>
              <p className="tw-kicker">{zh ? '选一位同行者，听他介绍这里' : 'Choose someone to show you around'}</p>
              <div className="tw-guide-choices" role="group" aria-label={zh ? '选择同行者' : 'Choose a companion'}>
                {(['sartre','kafka'] as const).map(id => (
                  <button key={id} type="button" aria-pressed={id === guide} onClick={() => {setGuide(id);setSelectedFollowup(null);}}>
                    <strong>{guides[id].name[lang]}</strong><small>{guides[id].role[lang]}</small>
                  </button>
                ))}
              </div>
              <article className="tw-reply" aria-live="polite">
                <p className="tw-kicker">{zh ? '预写引路 · 不是人物原话' : 'Scripted introduction · not a historical quotation'}</p>
                <p className="tw-introduction">{walkIntroductions[guide][lang]}</p>
                <a href={guides[guide].source.href} rel="noreferrer" target="_blank">{guides[guide].source.label[lang]} <span aria-hidden="true">↗</span></a>
                {guide === 'kafka' && <p className="tw-quiet">{zh
                  ? '卡夫卡于 1924 年去世。他借书里的门和凳子看这里，不在回忆这家店。'
                  : 'Kafka died in 1924. He brings the gate and stool from his story, not a memory of the café.'}</p>}
              </article>
              <div className="tw-followups">
                <p className="tw-kicker">{zh ? '还可以问他' : 'Ask about the scene'}</p>
                <div role="group" aria-label={zh ? '追问这个场景' : 'Ask a follow-up about the scene'}>
                  {walkFollowups[guide].map(item => (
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
                      <p className="tw-kicker">{zh ? '回到你的纸条' : 'Back to the note you brought'}</p>
                      <p>{reading.note}</p>
                      <p className="tw-reframe"><span>{zh ? '问题变成了' : 'The question becomes'}</span>{reading.question}</p>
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
                  ? '把问题带到舞台，和' + guides[guide].name.zh + '接着聊'
                  : 'Take this question to the stage with ' + guides[guide].name.en}</button>}
              </div>
              {live && <p className="tw-quiet">{chatConfigured
                ? (zh ? '只带上当前问题作草稿，舞台不会自动发送，也不带走那句观察。' : 'Only the current question travels as a draft. Nothing is sent automatically, and your observation stays behind.')
                : (zh ? '本机尚未配置对话模型。你仍可把问题带到舞台改成草稿，不会自动发送。' : 'This local build has no chat model configured. You can still take the question to the stage to edit; nothing is sent.')}</p>}
            </section>
            <details className="tw-evidence">
              <summary>{zh ? '打开档案：纸上的门面、记录里的炉子' : 'Open the archive: the frontage and the stove'}</summary>
              <ul>{[WALK_SOURCES.postcard, WALK_SOURCES.heat, WALK_SOURCES.sartrerecall].map(source => (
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
            <p className="tw-reframe"><span>{zh ? '你带回来的问法' : 'The question you brought back'}</span>{reading.question}</p>
            <p>{reading.look}</p>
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
            <button type="button" className="tw-text-button" onClick={() => cross('past')}>{zh ? '回去听另一位同行者' : 'Go back and hear the other companion'}</button>
          </section>
        )}
      </section>
    </main>
  );
}
