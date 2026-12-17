import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';
import { toggleMemo, useMemoSaved } from '../lib/memo';
import { useSession, type Turn } from '../lib/session';
import { useLang } from '../lib/i18n';
import { Avatar } from './Avatar';

// One turn, in any room. The generated half is marked as generated (section 6):
// the chip says 引申 and stays visible, never folded into a hover. Under it the
// basis can be opened — the passage window this reply was reading, with the
// paragraph numbers, or an honest line saying there was no text at all. The
// verdict of the separate check sits next to the chip: 已入档 or 未保留.
export function TurnView({
  turn, name, nameOf, showAvatar = false, avatarSize = 26, keepHref, passLine,
}: {
  turn: Turn;
  name?: string;
  nameOf?: (id: string) => string;
  showAvatar?: boolean;
  avatarSize?: number;
  // Where this line would live on its own page. Only replies carry one: the
  // question is not what gets shared, so the user half has no door out.
  keepHref?: string;
  passLine?: () => void;
}) {
  const { t, lang } = useLang();
  const { session } = useSession();
  const [evidence, setEvidence] = useState<string[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  // The notebook is keyed by the sentence, not by position: the same line
  // saved twice is one entry, and a reloaded thread still knows it is kept.
  const saved = useMemoSaved(turn.personId ?? '', turn.content);
  const room = turn.where?.startsWith('city') ? 'city' : turn.where === 'table' ? 'table' : 'one';

  async function copy() {
    try {
      await navigator.clipboard.writeText(turn.content);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch { setCopied(false); }
  }

  // "今天 00:56" while it is still today; the date once it is not. A line with
  // no time is older than this browser's memory and says nothing rather than
  // inventing one.
  const stamp = (() => {
    if (!turn.at) return '';
    const when = new Date(turn.at);
    const clock = new Intl.DateTimeFormat(lang === 'zh' ? 'zh-CN' : 'en-GB', { hour: '2-digit', minute: '2-digit' }).format(when);
    const sameDay = when.toDateString() === new Date().toDateString();
    return sameDay ? `${lang === 'zh' ? '今天' : 'today'} ${clock}`
      : new Intl.DateTimeFormat(lang === 'zh' ? 'zh-CN' : 'en-GB', { month: 'short', day: 'numeric' }).format(when);
  })();

  const you = turn.role === 'user';
  const basis = turn.basis ?? null;
  const readBySpeaker = basis ? basis.visibleFor.includes(turn.personId ?? '') : false;
  const anyoneRead = basis ? basis.visibleFor.length > 0 : false;
  const outOfEra = basis ? !readBySpeaker : false;
  const title = basis ? (lang === 'zh' ? basis.titleZh : basis.titleEn) : '';
  // A book the reader brought has no year and no author: the basis says that,
  // instead of printing a date the table never had.
  const undated = Boolean(basis && basis.year === null);
  // When the speaker never had the book, the basis is the title and its year,
  // not a paragraph range: there is no window to point at.
  const refs = basis?.refs;
  const label = refs?.length
    ? lang === 'zh' ? `《${title}》 · 本轮参考 ${refs.length} 段` : `“${title}” · ${refs.length} source passages`
    : basis
    ? (readBySpeaker && basis.total > 0
      ? t.basisTitle
        .replace('{work}', title)
        .replace('{from}', String(basis.from + 1))
        .replace('{to}', String(basis.from + Math.max(1, Math.min(6, basis.total - basis.from))))
      : (undated
        ? t.basisTitleUnsigned.replace('{work}', title)
        : t.basisTitleOnly.replace('{work}', title).replace('{year}', String(basis.year))))
    : '';

  async function reveal(node: HTMLDetailsElement) {
    if (!node.open || !basis || evidence || busy) return;
    setBusy(true);
    try {
      if (refs?.length) {
        const { passages } = await api.bookText(basis.workId);
        setEvidence(refs.map(i => passages[i]));
      } else setEvidence((await api.excerpts(basis.workId, basis.from)).passages);
    } catch {
      setEvidence([]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={`turn ${you ? 'you' : 'them'}`}>
      <div className="turn-who">
        {you ? <span>{t.you}{turn.where === 'table' && turn.addressedTo && nameOf && ' → ' + nameOf(turn.addressedTo)}</span> : (
          <>
            {showAvatar && turn.personId && <Avatar id={turn.personId} size={avatarSize} />}
            <strong>{name ?? ''}</strong>
            {turn.replyTo && nameOf && (
              <span className="turn-reply">{t.replyTo.replace('{name}', nameOf(turn.replyTo))}</span>
            )}
          </>
        )}
        {/* No chips on a line that went through cleanly: the room is not a
            ledger. Only a line that was refused says so, in words, where the
            reasons can be read; a line written while the model was unplugged
            says that instead, because otherwise it looks like an ordinary
            reply that happens to be short. */}
        {!you && turn.kind === 'placeholder' && (
          <span className="turn-tag off">{t.turnOffline}</span>
        )}
      </div>

      <div className="turn-text">{turn.content}</div>

      {/* The row under a line does the four things a reader wants to do with
          it: keep the words, pass the line on, file it in the notebook. The
          notebook takes the place of a like: this is a room, not a feed. */}
      {!you && (
        <div className="turn-act">
          {passLine && <button type="button" className="table-pass-line" onClick={passLine}>
            {lang === 'zh' ? '请别人接这句' : 'Pass this line to another guest'}
          </button>}
          <button type="button" onClick={copy} title={copied ? t.actCopied : t.actCopy} aria-label={copied ? t.actCopied : t.actCopy}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="5.2" y="5.2" width="8.2" height="8.2" rx="1.4" /><path d="M10.8 5.2V3.6a1.4 1.4 0 0 0-1.4-1.4H3.6A1.4 1.4 0 0 0 2.2 3.6v5.8a1.4 1.4 0 0 0 1.4 1.4h1.6" /></svg>
          </button>
          {keepHref && (
            <Link className="turn-act-link" to={keepHref} title={t.actShare} aria-label={t.actShare}>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.2v7.2" /><path d="M5.2 4.9 8 2.2l2.8 2.7" /><path d="M3.4 9.4v3a1.4 1.4 0 0 0 1.4 1.4h6.4a1.4 1.4 0 0 0 1.4-1.4v-3" /></svg>
            </Link>
          )}
          <button
            type="button"
            className={saved ? 'on' : ''}
            aria-pressed={saved}
            title={saved ? t.actMemoSaved : t.actMemo}
            aria-label={saved ? t.actMemoSaved : t.actMemo}
            onClick={() => toggleMemo({
              personId: turn.personId ?? '',
              text: turn.content,
              room,
              at: Date.now(),
              // Everyone who was in the room when it was said, the speaker
              // aside: that is what the margin of the note will remember.
              with: session.guestIds.filter(id => id !== turn.personId),
              cityId: session.cityId ?? undefined,
            })}
          >
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.4h8v11.2L8 10.6l-4 3z" /></svg>
          </button>
          {stamp && <time>{stamp}</time>}
        </div>
      )}

      {!you && basis && (
        <details className="turn-basis" onToggle={(e) => reveal(e.currentTarget)}>
          <summary>{label}</summary>
          <div className="basis-body">
            {outOfEra && refs?.length ? <p className="basis-note">{lang === 'zh' ? '他没读过这本书，这段原文是读者带进对话里的。' : 'He never read this book; the reader brought this passage into the conversation.'}</p> : outOfEra && (
              <p className="basis-note">
                {undated
                  ? t.bookNobodyRead
                  : (anyoneRead ? t.basisOutOfEra : t.basisNobodyRead).replace('{year}', String(basis.year))}
              </p>
            )}
            {busy && <p className="basis-note">{t.basisLoading}</p>}
            {outOfEra && !refs?.length && evidence && evidence.length > 0 && <p className="basis-note">{t.basisWithheld}</p>}
            {evidence?.map((line, i) => (
              <p className="basis-passage" key={i}>
                <span className="basis-num">{(refs?.[i] ?? basis.from + i) + 1}</span>
                {line}
              </p>
            ))}
            {evidence && evidence.length === 0 && <p className="basis-note">{t.basisNoText}</p>}
          </div>
        </details>
      )}

      {!you && turn.check === 'dropped' && turn.reason && (
        <p className="turn-reason">{t.checkReason.replace('{reason}', turn.reason)}</p>
      )}
    </div>
  );
}
