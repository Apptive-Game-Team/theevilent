import { magicConcepts } from './content/magicConcepts';
import { getTabPath } from './routing';

export const origin = 'https://theevilent.com';
export const pages = [
  { path: getTabPath('home'), title: 'Arcane Casters', description: '마법 카드를 골라 덱을 짜고 실시간 1대1로 겨루는 Arcane Casters. The Evil Ent가 만듭니다.' },
  { path: getTabPath('team'), title: '팀 소개', description: 'Arcane Casters를 만드는 The Evil Ent 팀을 소개해요.' },
  { path: getTabPath('news'), title: 'Arcane Casters 소식', description: 'Arcane Casters의 버전별 업데이트와 새로운 소식을 확인해 보세요.' },
  { path: getTabPath('terms'), title: '서비스 이용약관', description: 'Arcane Casters 서비스 이용약관입니다.' },
  { path: getTabPath('privacy'), title: '개인정보처리방침', description: 'Arcane Casters 개인정보처리방침입니다.' },
  { path: getTabPath('magic'), title: 'Arcane Casters 마법 도감', description: 'Arcane Casters에서 사용할 수 있는 마법의 속성과 효과를 살펴보세요.' },
  ...magicConcepts.map(magic => ({
    path: getTabPath('magic', magic.bean),
    title: `${magic.name} | Arcane Casters 마법 도감`,
    description: magic.description || `Arcane Casters 마법 도감에서 ${magic.name} 정보를 확인해 보세요.`,
  })),
];

export function syncPageHead() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const page = pages.find(item => item.path === path);
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (description) description.content = (page ?? pages[0]).description;
  document.title = page ? `${page.title} — The Evil Ent` : 'Arcane Casters — The Evil Ent';
  if (!page) {
    canonical?.remove();
    return;
  }
  const link = canonical ?? document.createElement('link');
  link.rel = 'canonical';
  link.href = origin + page.path;
  if (!canonical) document.head.append(link);
}
