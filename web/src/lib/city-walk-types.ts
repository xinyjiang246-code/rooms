import type { Lens } from './paris-time-walk';

export type Copy = Readonly<{ zh: string; en: string }>;
export type WalkSource = Readonly<{ label: Copy; detail: Copy; href: string }>;
export type WalkReading = Readonly<{ note: Copy; question: Copy; look: Copy }>;
export type WalkFollowup = Readonly<{ id:string; prompt:Copy; reply:Copy }>;
export type WalkGuide = Readonly<{
  id:string; name:Copy; role:Copy; kind:'documented'|'guest'; boundary:Copy;
  source:WalkSource; introduction:Copy; followups:readonly [WalkFollowup, WalkFollowup];
  readings:Readonly<Record<Lens,WalkReading>>; stageContext:Copy;
}>;
export type WalkMotif = 'cafe'|'desk'|'dancing'|'window'|'library'|'steps'|'lamp';
export type WalkStop = Readonly<{
  id:string; name:Copy; title:Copy; place:Copy; address:string; addressLang?:string; addressEnglish?:string;
  now:Readonly<{ short:Copy; heading:Copy; detail:Copy }>;
  past:Readonly<{ era:Copy; short:Copy; heading:Copy; fact:Copy }>;
  example:Readonly<{ zh:Readonly<{observation:string;question:string}>; en:Readonly<{observation:string;question:string}> }>;
  archiveLabel:Copy; sources:readonly [WalkSource,...WalkSource[]]; guides:readonly [WalkGuide,...WalkGuide[]];
  motif:WalkMotif;
}>;
