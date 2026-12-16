import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { useSession } from '../lib/session';
import { bindingFor } from '../lib/bookLook';
import type { Work } from '../lib/api';
import { Reading } from './Reading';

type Props = {
  work: Pick<Work, 'id' | 'titleZh' | 'titleEn' | 'hasText' | 'isExcerpt'>;
  person: { id: string; nameZh: string; nameEn: string };
};

export function WorkTitle({ work, person }: Props) {
  const [reading, setReading] = useState(false);
  const zh = useLang().lang === 'zh';
  const navigate = useNavigate();
  const { patch } = useSession();
  const title = zh ? work.titleZh : work.titleEn;
  if (!work.hasText) return <span>{zh ? '《' + title + '》' : title}</span>;
  return <>
    <button className="read-work" onClick={() => setReading(true)}>
      <span style={{ backgroundColor: bindingFor(work.id)[0] }} />
      {zh ? '《' + title + '》' : title}
    </button>
    {reading && <Reading id={work.id} title={title} author={zh ? person.nameZh : person.nameEn}
      onClose={() => setReading(false)} onDiscuss={bookAt => {
        patch({ guestIds: [person.id], workId: work.id, bookAt, bookTotal: 0, turns: [],
          cityId: null, hotspotId: null, openingId: null });
        navigate('/one/' + person.id);
      }} />}
  </>;
}
