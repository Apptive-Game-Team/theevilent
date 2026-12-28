import type { Language } from '../i18n/language';

export interface NewsCopy {
  title: string;
  items: string[];
}

/**
 * One entry per client release. `version` is the client version players
 * download; the server and database changes that shipped in the same window are
 * folded into the entry. Newest first.
 *
 * Only what a player notices is listed. Refactors, CI, tooling, infra and
 * account/admin work are left out on purpose. Magic names are the ones in the
 * client's Korean and English localization.
 */
export interface NewsImage {
  /** Path under `public/`, such as `/news/v1.4.0/river-map.webp`. */
  src: string;
  width: number;
  height: number;
  alt: { ko: string; en: string };
}

export interface NewsRelease {
  version: string;
  /** ISO date of the client release. */
  date: string;
  ko: NewsCopy;
  en: NewsCopy;
  /** Up to three pictures, one per main change. Optional. */
  images?: NewsImage[];
}

export const newsAnchorId = (version: string) => version.replace(/\./g, '-');

export const newsReleases: NewsRelease[] = [
  {
    version: 'v1.11.0',
    date: '2026-12-28',
    ko: {
      title: 'v1.11.0 업데이트',
      items: [
        '마법서에서 마법마다 다른 능력치와 발사체 수치를 단위와 함께 확인할 수 있어요.',
        '불 올챙이와 번개 올챙이의 피해량이 30에서 50으로, 체력이 30에서 150으로 늘었어요.',
        '불씨 정령 무리와 풀씨 둥지에 필요한 마나가 15에서 10으로 줄었어요.',
        '유닛이 이동하거나 공격할 때 해당 방향을 바라봐요.',
        '강한 공격이 적중하면 화면이 흔들리고, 운석이 떨어지면 충격파와 파편이 퍼져요.',
        '전투 중 게이지를 누르거나 끌어도 표시값이 바뀌지 않아요.',
        '이번 버전부터 Mac에서는 Apple Silicon을 탑재한 기기만 지원해요.',
      ],
    },
    en: {
      title: 'v1.11.0 Update',
      items: [
        'The spellbook now shows spell-specific stats and projectile values with units.',
        'Fire and lightning tadpoles now deal 50 damage instead of 30 and have 150 HP, up from 30.',
        'Ember Spirit Swarm and Seed Nest now cost 10 mana each, down from 15.',
        'Units now face the direction they move or attack.',
        'Heavy hits shake the camera. Meteor impacts send out a shockwave and debris.',
        'Clicking or dragging a battle gauge no longer changes its displayed value.',
        'Starting with this version, the Mac client requires Apple Silicon.',
      ],
    },
  },
  {
    version: 'v1.10.0',
    date: '2026-12-21',
    ko: {
      title: 'v1.10.0 업데이트',
      items: [
        '과생장을 쓰면 범위 안의 아군 씨앗 정령이 묘목 골렘으로 자라요. 묘목 골렘에게 한 번 더 쓰면 나무 골렘이 돼요.',
        '새로 등장한 묘목 골렘은 지상 적과 싸우며 스스로 체력을 회복해요.',
        '마나 샘의 소환 비용은 마나 55, 체력은 300, 지속 시간은 25초로 바뀌었어요.',
        '바다뱀이 공격하는 동안 물줄기가 끊겨 보이던 문제를 고쳤어요.',
      ],
    },
    en: {
      title: 'v1.10.0 Update',
      items: [
        'Overgrowth turns allied Seed Spirits in its area into Sapling Golems. Cast it again on a Sapling Golem to grow a Tree Golem.',
        'The new Sapling Golem fights ground enemies and heals itself.',
        'Mana Well now costs 55 mana, has 300 HP, and lasts 25 seconds.',
        'Fixed a visual break in the stream of water during Sea Serpent attacks.',
      ],
    },
    images: [
      {
        src: '/news/v1.10.0/sapling-golem.webp',
        width: 576,
        height: 576,
        alt: { ko: '묘목 골렘', en: 'Sapling Golem' },
      },
    ],
  },
  {
    version: 'v1.9.0',
    date: '2026-12-07',
    ko: {
      title: 'v1.9.0 업데이트',
      items: [
        '전투 전반의 애니메이션을 새로 다듬었어요. 마법사가 지팡이를 겨눴다가 거두고, 비전 보병은 두 발을 번갈아 디디며 칼날을 휘둘러요.',
        '주문마다 움직임도 달라요. 토네이도는 소용돌이치고, 물 폭발은 물기둥이 솟구치고, 돌 폭발은 크고 작은 파편을 흩뿌려요.',
        '불의 정령이 더 멀리 있는 지상 적에게 불을 뿜어요. 공격 사거리가 1.5에서 3.75로 늘었어요.',
        '보상 상자를 열 때 새 모션이 나오고, 개봉 연출을 건너뛰는 동작도 고쳤어요.',
      ],
    },
    en: {
      title: 'v1.9.0 Update',
      items: [
        'Battle animations have been reworked across the game. Casters aim and draw back their staves, and Arcane Infantry steps into battle and swings its blades.',
        'Spells move in distinct ways. Tornado spins, geysers surge upward, and stone blasts scatter fragments of different sizes.',
        'Fire Spirit can spray flames at ground enemies from farther away. Its attack range increased from 1.5 to 3.75.',
        'Reward chests have a new opening animation, and skipping it now works correctly.',
      ],
    },
    images: [{
      src: '/news/v1.9.0/battle-animations.webp',
      width: 960,
      height: 540,
      alt: { ko: '왼쪽부터 비전 보병의 보행, 불의 정령의 공격, 솟아오르는 물기둥', en: 'Arcane Infantry walking, Fire Spirit attacking, and a rising geyser' },
    }],
  },
  {
    version: 'v1.8.0',
    date: '2026-11-23',
    ko: {
      title: 'v1.8.0 업데이트',
      items: [
        '마그마 폭발을 쓰면 땅에 빛나는 균열이 생겨요. 3초 뒤 그 자리에서 마그마가 터져요.',
        '돌 폭발을 조준하면 돌무더기마다 피해 범위가 원으로 보여요. 큰 돌무더기일수록 더 넓은 범위에 피해를 줘요.',
        '대전에서는 두 플레이어가 모두 준비되면 카운트다운이 시작돼요.',
        '외형 선택 화면에서 보유한 스킨이 먼저 보여요.',
      ],
    },
    en: {
      title: 'v1.8.0 Update',
      items: [
        'Magma Explosion opens glowing cracks in the ground. Three seconds later, magma erupts from that spot.',
        'When you aim Rock Blast, a circle around each rock remnant shows how far its explosion will reach. Larger remnants have a wider blast radius.',
        'The match countdown starts once both players are ready.',
        'Skins you own appear first on the appearance selection screen.',
      ],
    },
    images: [{
      src: '/game-assets/magma-explosion-strike-2.webp',
      width: 217,
      height: 256,
      alt: { ko: '마그마 폭발로 불꽃과 바위가 솟는 모습', en: 'Flames and rocks bursting from the ground during Magma Explosion' },
    }],
  },
  {
    version: 'v1.7.1',
    date: '2026-11-09',
    ko: {
      title: 'v1.7.1 업데이트',
      items: [
        '새 플레이어는 인트로 만화 뒤에 불타는 군단과 세계수 정령 중 하나를 골라요. 세력마다 실습 전투와 시작 카드가 달라요.',
        '대전과 봇 연습으로 XP를 얻고, 레벨 보상은 보상 화면에서 직접 받을 수 있어요.',
        '하루 첫 랭크전 승리에 25 XP를 더 받아요. 경기 결과에서 기본 XP와 첫 승 보너스를 따로 볼 수 있어요.',
        '봇 대전에서 난이도 5개 중 하나를 고르고, 난이도별 최근 전적을 볼 수 있어요.',
        '새 마법 돌 가고일은 공중에서 지상 적에게 강하하고, 전기 창병은 가까운 지상 적을 공격해요. 비전 보병과 돌골렘의 마나 비용은 35로 조정됐어요.',
        '마법서의 제목, 탭, 마법 이름과 설명이 다시 보여요. 매칭을 취소한 뒤 대기 창이 닫히지 않던 문제도 고쳤어요.',
        '유닛이 첫 공격을 바로 해요. 다음 공격부터는 공격 간격을 기다려요.',
        '모험은 잠시 닫혀 있어요.',
      ],
    },
    en: {
      title: 'v1.7.1 Update',
      items: [
        'New players choose the Hellfire Legion or the World Tree Spirits after the intro comic. Each faction has its own tutorial battles and starting cards.',
        'Earn XP in matches and bot practice, then claim level rewards from the Rewards screen.',
        'Your first ranked win of the day earns 25 bonus XP. Match results show base XP and the first-win bonus separately.',
        'Choose from five Bot Battle difficulties and see your recent record at each one.',
        'Stone Gargoyle dives at ground enemies, and Electric Spearman attacks ground enemies at close range. Arcane Infantry and Rock Golem now cost 35 mana.',
        'Titles, tabs, magic names and descriptions show up again in the Magic Book. The waiting window also closes when you cancel matchmaking.',
        'Units make their first attack immediately, then wait for their attack cooldown between attacks.',
        'Adventures are temporarily unavailable.',
      ],
    },
    images: [
      {
        src: '/news/v1.7.1/faction-selection.webp',
        width: 1280,
        height: 720,
        alt: {
          ko: '불타는 군단과 세계수 정령을 고르는 세력 선택 화면',
          en: 'Faction selection screen showing the Hellfire Legion and World Tree Spirits',
        },
      },
      {
        src: '/news/v1.7.1/growth-reward.webp',
        width: 1280,
        height: 720,
        alt: {
          ko: '성장 보상에서 상자를 여는 장면',
          en: 'A growth reward chest opening',
        },
      },
    ],
  },
  {
    version: 'v1.6.0',
    date: '2026-10-26',
    ko: {
      title: 'v1.6.0 업데이트',
      items: [
        '친구의 접속 상태와 친선전 초대가 전달됐는지 확인할 수 있어요. 초대 응답이 늦거나 유실될 때의 상태 표시도 고쳤어요.',
        '카드에 마우스를 1초 올리면 마법의 간단한 설명이 나와요. 연습경기는 카드 설명을 읽는 동안 멈춰요.',
        '카드에 유닛, 건물, 투사체 등 마법 유형을 구분하는 문양이 생겼어요.',
        '비전 보병이 양손에 마력 칼날을 들고, 걸을 때 두 발을 번갈아 움직여요.',
        '대전 상대를 15초 넘게 찾지 못하면 MMR이 가까운 봇과 매칭돼요. 이 대전은 MMR에 반영되고, 활성 봇도 랭킹에 보여요.',
        '경기 중 설정을 열고, 확인을 거쳐 항복할 수 있어요.',
        '데스크톱에서 봇전과 모험을 로컬 서버로 실행할 수 있어요. 앱 업데이트를 내려받아 설치하는 기능도 추가됐어요.',
        '연습경기를 준비하는 동안 안내가 나와요. 매칭 취소와 친선전 초대자의 경기 입장도 고쳤어요.',
      ],
    },
    en: {
      title: 'v1.6.0 Update',
      items: [
        'You can see whether friends are online and whether a friendly match invite was delivered. Invite status also handles delayed or lost responses.',
        'Hover over a card for 1 second to see a short magic description. Practice matches pause while you read it.',
        'Cards now have symbols for magic types such as units, buildings and projectiles.',
        'Arcane Infantry now carries magic blades in both hands and alternates its feet as it walks.',
        'After more than 15 seconds without an opponent, matchmaking pairs you with a bot close to your MMR. These matches affect MMR, and active bots appear in the rankings.',
        'You can open settings during a match and surrender after confirming.',
        'Desktop players can run practice and adventure matches on a local server. The app can also download and install updates.',
        'A message now shows while a practice match is being prepared. Matchmaking cancellation and the inviter entering a friendly match are also fixed.',
      ],
    },
    images: [
      {
        src: '/news/v1.6.0/arcane-infantry.webp',
        width: 768,
        height: 486,
        alt: {
          ko: '양손에 마력 칼날을 든 비전 보병',
          en: 'Arcane Infantry holding magic blades in both hands',
        },
      },
    ],
  },
  {
    version: 'v1.5.0',
    date: '2026-10-19',
    ko: {
      title: 'v1.5.0 업데이트',
      items: [
        '새 마법 3개가 생겼어요. 비전 보병은 응축된 마법 곤봉으로 지상 적을 때려요. 분화구 운반수는 돌 박격포를 세우고 지상 적에게 폭발탄을 쏴요. 콩알 사수는 가장 가까운 지상 적에게 콩을 일직선으로 쏴요.',
        '요새 모험의 마지막 시나리오 보스가 벽돌 골렘으로 바뀌었어요. 움직이지 않고, 경고 표시가 뜨는 내려찍기와 휩쓸기로 공격해요.',
        '차원문 모험의 이야기와 경기 중 대사를 새로 썼어요.',
        '모험 전투에 배경음악이 나와요. 숲과 요새 테마마다 곡이 다르고, 보스가 나오면 보스 음악으로 바뀌어요.',
        '팀 색이 내 진영 기준으로 보여요. 유닛 sprite 에는 팀 색 윤곽선이 생겼어요.',
        '집결의 토템이 목표 지점에 떨어져요. 땅에 집결 범위 원이 보이고 남은 시간 게이지가 떠요. 모인 아군은 범위 안에서 공격해요.',
        '정령 폭탄이 누른 방향의 조준선을 따라 사거리 끝까지 직선 레이저를 쏴요. 맞은 날아다니는 유닛의 높이에 맞춰 조준해요.',
        '찌릿쥐의 겁쟁이 특성이 없어졌어요.',
      ],
    },
    en: {
      title: 'v1.5.0 Update',
      items: [
        'Three new magics are here. Arcane Infantry hits ground enemies with a club of condensed magic. Crater Carrier plants a stone mortar and fires explosive shells at ground enemies. Bean Shooter shoots beans in a straight line at the closest ground enemy.',
        'The boss of the last scenario in the Fortress adventure is now the Brick Golem. It does not move, and attacks with a slam that shows a warning marker and a sweep.',
        'The Gate adventure story and the in-match dialogue are rewritten.',
        'Adventure battles now have music. Each theme (forest and fortress) has its own battle track, and the music switches to the boss track when a boss appears.',
        'Team colors are now shown from your own side. Unit sprites get a team-color outline.',
        'Rallying Totem is now dropped onto the target point. It shows the rally zone ring on the ground and a remaining-time gauge, and gathered allies attack inside the zone.',
        'Spirit Bomb now fires a straight laser along the aim line to the end of its range in the direction you click. It aims at the height of flying units it hits.',
        'Zap mouse lost its coward trait.',
      ],
    },
    images: [
      {
        src: '/news/v1.5.0/new-units-and-brick-golem.webp',
        width: 1600,
        height: 900,
        alt: {
          ko: '왼쪽부터 비전 보병, 분화구 운반수, 콩알 사수, 벽돌 골렘',
          en: 'Arcane Infantry, Crater Carrier, Bean Shooter and Brick Golem, from left to right',
        },
      },
    ],
  },
  {
    version: 'v1.4.0',
    date: '2026-10-12',
    ko: {
      title: 'v1.4.0 업데이트',
      items: [
        '강이 흐르는 새 맵이 생겼어요. 경기마다 맵이 무작위로 정해지고, 강에는 다리가 놓여 있어요.',
        '친구 목록과 친구 관리, 친선전 초대가 추가됐어요. 로비 메뉴에서 친구를 열어요.',
        '튜토리얼이 손가락 그림으로 눌러야 할 버튼과 카드를 짚어줘요. 화면 위에는 한 줄 안내가 뜨고, 덱 화면 요소 6개도 설명해줘요.',
        '불, 물, 자연, 번개, 바위, 바람 원소 아이콘 6개가 새 그림체로 바뀌었어요.',
        '공격을 맞은 대상이 공격 반대 방향으로 밀렸다가 돌아와요.',
        '손패 바를 올려 두면 그대로 유지되고, 조준하는 동안에만 잠시 내려가요.',
        '서버의 tick rate 에 맞춰 위치를 보간해서 움직임이 더 부드러워졌어요.',
        '매칭할 때 게임 서버 핑을 재서, 핑이 낮은 서버를 골라요.',
      ],
    },
    en: {
      title: 'v1.4.0 Update',
      items: [
        'A new map with a river is here. The map is picked at random for each match, and bridges cross the river.',
        'Friends are added: a friend list, friend management, and invites to friendly matches. Open Friends from the lobby menu.',
        'The tutorial now points a finger at the button or card you need to tap. A one-line hint shows at the top, and the deck step explains 6 parts of the deck screen.',
        'The 6 element icons (fire, water, nature, lightning, rock, wind) are redrawn in a new style.',
        'A target that gets hit is pushed back away from the attack and then returns.',
        'A raised hand bar now stays up and only lowers briefly while you aim.',
        'Positions are interpolated at the server tick rate, so movement looks smoother.',
        'When matching, the game measures ping to each game server and picks the one with the lowest ping.',
      ],
    },
    images: [
      {
        src: '/news/v1.4.0/river-map.webp',
        width: 1152,
        height: 640,
        alt: {
          ko: '다리 두 개가 놓인 강 맵',
          en: 'The river map with two bridges',
        },
      },
      {
        src: '/news/v1.4.0/tutorial-fire-shot.webp',
        width: 1280,
        height: 720,
        alt: {
          ko: '튜토리얼에서 손가락이 화염탄 카드를 짚고, 위에 한 줄 안내가 뜬 화면',
          en: 'The tutorial finger tapping the Fire Shot card, with a one-line hint at the top',
        },
      },
      {
        src: '/news/v1.4.0/element-icons.webp',
        width: 1204,
        height: 200,
        alt: {
          ko: '새 그림체의 불, 물, 자연, 번개, 바위, 바람 원소 아이콘',
          en: 'The new fire, water, nature, lightning, rock and wind element icons',
        },
      },
    ],
  },
  {
    version: 'v1.3.0',
    date: '2026-10-05',
    ko: {
      title: 'v1.3.0 업데이트',
      items: [
        '새 모험 차원문이 열렸어요. 스테이지가 2개이고, 열리는 문을 막으며 타락한 정령에 맞서요.',
        '요새 모험이 추가됐어요. 숲 모험은 다시 만들어서 덩굴 마녀와의 싸움으로 끝나요.',
        '모험 지도 끝에 보물 상자가 생겼어요. 눌러서 보상을 받아요.',
        '프로필에 퀘스트 목록과 외형 선택 화면이 생겼어요. 로비에서 프로필을 누르면 바로 가요.',
        '로비에서 랜덤 덱으로 플레이할 수 있어요.',
        '도감과 덱 화면에서 카드를 종류와 마나 구간으로 나눠 볼 수 있고, 덱에 넣고 남은 장수가 보여요.',
        '유닛이나 건물을 소환할 자리가 막혀 있으면 가장 가까운 빈자리로 옮겨 소환해요.',
        '로그인할 때 인터넷이 끊긴 경우와 서버 문제를 나눠서 알려줘요.',
      ],
    },
    en: {
      title: 'v1.3.0 Update',
      items: [
        'A new adventure, the Gate, is open. It has 2 stages: shut the gates as they open and face the corrupted spirit.',
        'The Fortress adventure is added, and the Forest adventure is rebuilt and ends with the Vine Witch.',
        'A treasure chest now waits at the end of the adventure map. Click it to claim your reward.',
        'The profile has a quest list and an appearance screen. Click your profile in the lobby to open it.',
        'You can play with a random deck from the lobby.',
        'The magic book and deck screens filter cards by type and mana range, and the deck screen shows how many copies you have left.',
        'When the spot for a unit or building is taken, it is summoned at the nearest free spot.',
        'At login, a lost internet connection and a server problem now show different messages.',
      ],
    },
  },
  {
    version: 'v1.2.0',
    date: '2026-09-28',
    ko: {
      title: 'v1.2.0 업데이트',
      items: [
        '경기 중 이모티콘 5종을 보낼 수 있어요. 한 번 보내면 3초 뒤에 다시 보낼 수 있고, 봇도 성향에 따라 보내요.',
        '모든 화면이 외곽선이 있는 평면 디자인으로 바뀌었어요. 제목과 버튼에는 Lilita One 글꼴을 써요.',
        '앱 아이콘과 플레이어의 지팡이가 말린 지팡이로 바뀌었고, 앱 이름은 Arcane Casters예요.',
        '설정에 크레딧 화면이 생겼어요.',
        '도감에서 고른 마법이 왼쪽 페이지에 보이고, 원소가 여러 개인 마법은 원소를 전부 보여줘요.',
        '덱 편집에서 카드를 검색하고 필터로 걸러 볼 수 있어요. 덱 안의 마법에 마우스를 올리면 도감 설명이 떠요.',
        '마나 샘의 소수점 마나 보너스가 이제 쌓여요. 승패가 정해져도 1초 더 진행한 뒤 결과를 보여줘요.',
        '마나 슬라이더를 손으로 움직일 수 있던 문제와, 튜토리얼 안내가 짚는 칸이 가려지던 문제를 고쳤어요.',
      ],
    },
    en: {
      title: 'v1.2.0 Update',
      items: [
        'You can send 5 emotes during a match. After one, you wait 3 seconds before the next, and bots send them too, depending on their temperament.',
        'Every screen now uses a flat style with outlines. Titles and buttons are set in Lilita One.',
        'The app icon and the player staff now show a curled staff, and the app is named Arcane Casters.',
        'Settings has a credits screen.',
        'The magic you pick in the magic book shows on the left page, and a magic with several elements shows all of them.',
        'Deck editing has card search and filters. Hover a magic in your deck to see its magic book entry.',
        'The fractional mana bonus from Mana Well now adds up. After a win or loss is decided, the match runs 1 more second before the result shows.',
        'Fixed the mana slider that could be dragged by hand, and tutorial highlights that were hidden behind the mask.',
      ],
    },
  },
  {
    version: 'v1.1.0',
    date: '2026-09-21',
    ko: {
      title: 'v1.1.0 업데이트',
      items: [
        '로그인이 저장돼서 앱을 다시 켜도 이어져요. 로그아웃 버튼도 생겼어요.',
        'Linux 버전이 추가됐고, Windows · macOS · Linux 버전을 itch.io 에서도 받을 수 있어요. v1.1.1 에서 itch.io 의 데스크톱 배포를 다시 열었어요.',
        '필드 바닥과 나무가 low-poly 스타일로 바뀌었고, 남은 이펙트와 배경 그림 7장도 새 스타일로 바뀌었어요.',
        '마법 70개의 마나 비용을 다시 정했어요. 가장 가벼운 마법은 10, 가장 무거운 마법은 70~80이에요.',
        '마그마 폭발, 전격 과부하 등 폭발 마법 3개의 범위가 0.5에서 1.5로, 피해가 80에서 100으로 늘었어요.',
        '씨앗 정령 무리가 풀씨 둥지로 바뀌었어요. 갖고 있던 카드와 덱 안의 카드도 풀씨 둥지로 옮겨져요.',
        '정령 폭탄 빔의 양 끝 높이와 바람 토템이 미는 범위를 고쳤어요.',
        '넓은 화면에서 배경과 패널이 어긋나던 것을 고쳤어요.',
      ],
    },
    en: {
      title: 'v1.1.0 Update',
      items: [
        'Your login is now saved, so it carries over when you reopen the app. There is also a logout button.',
        'A Linux build is added, and the Windows, macOS and Linux builds are also on itch.io. v1.1.1 reopened the desktop downloads on itch.io.',
        'The field ground and trees are redone in a low-poly style, and the 7 remaining effect and background images got the new style too.',
        'The mana cost of 70 magics was set again. The lightest magic costs 10 and the heaviest costs 70 to 80.',
        'Radius of the 3 explosion magics, including Magma Explosion and Shock Overload, went from 0.5 to 1.5, and their damage from 80 to 100.',
        'Seed Spirit Swarm is replaced by Seed Nest. Copies you own and copies in your decks move to Seed Nest.',
        'Fixed the end heights of the Spirit Bomb beam and the area Wind Totem pushes.',
        'Fixed backgrounds and panels that were misaligned on wide screens.',
      ],
    },
  },
  {
    version: 'v1.0.0',
    date: '2026-09-17',
    ko: {
      title: 'v1.0.0 업데이트',
      items: [
        '마나 바를 누르면 고른 마법이 취소돼요.',
        '폰에서 화면이 세로로 돌아가지 않고, 가로 두 방향만 쓸 수 있어요.',
      ],
    },
    en: {
      title: 'v1.0.0 Update',
      items: [
        'Tap the mana bar to cancel the magic you picked.',
        'On phones the screen no longer turns upright; only the two landscape directions work.',
      ],
    },
  },
];

export const newsPageCopy: Record<Language, { title: string }> = {
  ko: {
    title: '소식',
  },
  en: {
    title: 'News',
  },
};
