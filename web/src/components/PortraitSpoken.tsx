import type { Localized } from '../../../shared/portrait-reading';
import type { SpokenMedium, SpokenSource } from '../../../shared/portrait-spoken';

const names: Record<SpokenMedium, Localized> = {
  video: { zh: '存世录像', en: 'Surviving video' },
  'video-catalogue': { zh: '录像馆藏 · 未确认在线播放', en: 'Video holding · online playback not verified' },
  audio: { zh: '存世录音', en: 'Surviving audio' },
  'audio-catalogue': { zh: '录音馆藏 · 未确认在线播放', en: 'Audio holding · online playback not verified' },
  'interview-text': { zh: '刊行访谈文字', en: 'Published interview transcript' },
  'edited-transcript': { zh: '录音的编辑稿 · 不是原声', en: 'Edited from tape · not the original audio' },
  'talk-text': { zh: '演讲或致辞文本', en: 'Lecture or address text' },
  recollection: { zh: '经人记述的谈话', en: 'Conversation recorded in writing' },
  'broadcast-script': { zh: '广播脚本 · 不等于录音', en: 'Broadcast script · not audio' },
  'telephone-notes': { zh: '通话笔记条目 · 无核实原声', en: 'Telephone notes listing · audio not verified' },
  'telephone-recording': { zh: '经核实的电话录音', en: 'Verified telephone recording' },
};

const groups: readonly { title: Localized; media: readonly SpokenMedium[] }[] = [
  { title: { zh: '录音和录像', en: 'Sound and film' }, media: ['video','audio','video-catalogue','audio-catalogue','telephone-recording'] },
  { title: { zh: '问答整理稿和转述', en: 'Transcripts and written accounts' }, media: ['interview-text','edited-transcript','recollection','telephone-notes'] },
  { title: { zh: '演讲稿和广播脚本', en: 'Lectures and broadcasts in text' }, media: ['talk-text','broadcast-script'] },
];

export function PortraitSpoken({ sources, lang }: { sources: readonly SpokenSource[]; lang: keyof Localized }) {
  const zh = lang === 'zh';
  return (
    <section className="portrait-reading-section portrait-spoken" aria-labelledby="portrait-spoken">
      <h2 id="portrait-spoken">{zh ? '访谈与口述' : 'Interviews and spoken material'}</h2>
      <p className="portrait-reading-context">{zh
        ? '当面答问、准备过的演讲、后来整理的出版稿，不能互相替代。馆藏不一定可以在线播放，转述一通电话也不是电话原声。'
        : 'A live answer, a prepared talk and an edited transcript are different evidence. A catalogue may not offer playback, and a reported call is not a recording of the call.'}</p>
      {!sources.length && <p>{zh ? '这本人物册还没有收录核实过的口述材料。不用书信或小说补成他们说过的话。'
        : 'This dossier has no verified spoken sources yet. Letters and fiction do not stand in for anyone’s speech.'}</p>}
      {groups.map(group => {
        const rows = sources.filter(s => group.media.includes(s.medium));
        return rows.length > 0 && <div className="portrait-view-period" key={group.title.en}>
          <h3>{group.title[lang]}</h3>
          {rows.map(s => (
            <article className="portrait-reading-note" key={s.id} data-medium={s.medium}>
              <p className="portrait-reading-label">{s.date} · {names[s.medium][lang]}</p>
              <h4>{s.title[lang]}</h4>
              <p className="portrait-reading-context">{s.context[lang]}</p>
              <p>{s.observation[lang]}</p>
              <p className="portrait-reading-context">{zh ? '怎么找：' : 'Where to look: '}{s.locator[lang]}</p>
              <a className="portrait-source-link" href={s.source} aria-label={(zh ? '查看出处 · ' : 'Source · ') + s.title[lang]}>
                {zh ? '查看出处' : 'Source'} <span aria-hidden="true">↗</span>
              </a>
              {s.companion && <a className="portrait-source-link portrait-source-companion" href={s.companion}
                aria-label={(zh ? '对照出处 · ' : 'Companion source · ') + s.title[lang]}>
                {zh ? '对照出处' : 'Companion source'} <span aria-hidden="true">↗</span>
              </a>}
            </article>
          ))}
        </div>;
      })}
    </section>
  );
}
