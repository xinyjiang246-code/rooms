import { address, envelopeExample, guides, WALK_SOURCES, WALK_LENSES, guideReading, type Lens, type Guide } from './paris-time-walk.ts';
import { walkFollowups, walkIntroductions, walkStageContext } from './paris-walk-followups.ts';
import type { WalkGuide, WalkReading, WalkStop } from './city-walk-types';

function parisGuide(id:Guide):WalkGuide {
  const readings = Object.fromEntries(WALK_LENSES.map(lens=>{
    const {note:zhN,question:zhQ,look:zhL}=guideReading(id,lens,'zh');
    const {note:enN,question:enQ,look:enL}=guideReading(id,lens,'en');
    return [lens,{note:{zh:zhN,en:enN},question:{zh:zhQ,en:enQ},look:{zh:zhL,en:enL}}];
  })) as Record<Lens,WalkReading>;
  return {
    id,...guides[id],readings,introduction:walkIntroductions[id],followups:walkFollowups[id],
    kind:id==='sartre'?'documented':'guest',
    boundary:id==='sartre'
      ? {zh:'店史留有萨特作为常客的回忆；这里不重演他到店的某一天。',en:'The café preserves a regular’s recollection by Sartre, not a minute-by-minute record of a particular visit.'}
      : {zh:'卡夫卡于 1924 年去世。他借书里的门和凳子看这里，不在回忆这家店。',en:'Kafka died in 1924. He brings the gate and stool from his story, not a memory of the café.'},
    stageContext:{zh:walkStageContext(id,'zh'),en:walkStageContext(id,'en')},
  };
}

export const parisWalk: WalkStop = {
  id:'paris', name:{zh:'巴黎',en:'Paris'}, title:{zh:'巴黎，同一个门口',en:'Paris, at the same door'},
  place:{zh:'花神咖啡馆 · 圣日耳曼',en:'Café de Flore · Saint-Germain'},address,addressLang:'fr',
  now:{
    short:{zh:'门外',en:'Outside the door'},
    heading:{zh:'先在门外站一会儿',en:'Pause outside for a moment'},
    detail:{zh:'留意门、靠窗的椅子，或一个人经过时的动作。不在巴黎也可以，用你手边的场景记下一个细节。',en:'Notice a doorway, a chair by the window, or what a passer-by does. If you’re not in Paris, use a detail from wherever you are.'},
  },
  past:{
    era:{zh:'1940 年代 · 占领时期',en:'1940s · Paris under Occupation'},short:{zh:'炉边',en:'Beside the stove'},
    heading:{zh:'火炉旁的桌子',en:'The table by the stove'},
    fact:{zh:'巴黎市说，这家店在战时仍供暖。店史里，炉子在室内；萨特回忆上午在这里工作，下午再回来见人。',en:'The city of Paris says the café stayed heated during the war. The café’s account describes a stove inside; Sartre recalls working here in the morning and coming back to see people later.'},
  },
  example:envelopeExample,
  archiveLabel:{zh:'打开档案：纸上的门面、记录里的炉子',en:'Open the archive: the frontage and the stove'},
  sources:[WALK_SOURCES.postcard,WALK_SOURCES.heat,WALK_SOURCES.sartrerecall],
  guides:[parisGuide('sartre'),parisGuide('kafka')],
  motif:'cafe',
};
