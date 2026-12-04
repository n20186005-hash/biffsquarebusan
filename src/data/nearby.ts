import rawAddresses from './place-addresses.txt?raw';
import rawFaq from './place-faq.txt?raw';
import rawManagement from './place-management.txt?raw';
import rawStories from './place-stories.txt?raw';
import rawWalks from './place-walks.txt?raw';
import rawPhotoPoints from './photo-points.txt?raw';
import rawPlaces from './places.txt?raw';
import assets from './place-assets.json';
import details from './visit-details.json';

export const copy = {
  en: {
    directory: 'Nearby attractions', intro: 'Explore the markets, hills and waterfront around BIFF Square, then follow the harbor to Yeongdo and the western coast.',
    address: 'Address or entrance', district: 'District', hours: 'Opening hours', fees: 'Admission', transport: 'Getting there', about: 'About this stop',
    facts: 'Visitor information', route: 'Suggested visit', photo: 'Photo and viewpoint', lodging: 'Where to stay', reviews: 'Visitor reviews', map: 'Open map and reviews',
    official: 'Visitor information and current notices', photoSource: 'Photo source', faq: 'Frequently asked questions', other: 'Continue exploring', home: 'BIFF Square',
    area: 'For a base near BIFF Square, stay around Nampo or Jagalchi. Choose Busan Station if you are connecting to an intercity train.',
    questions: ['Where should I set my map pin?', 'How do I get there from BIFF Square?', 'When can I visit?', 'Is there an entrance fee?', 'Where can I take a photo?'],
    first: 'Save the entrance in your map before leaving BIFF Square.', last: 'Check the return route before heading back or continuing to the next stop.',
    districts: {jung:'Jung-gu',yeongdo:'Yeongdo-gu',seo:'Seo-gu',dong:'Dong-gu',saha:'Saha-gu',nam:'Nam-gu'},
    access: ['Individual shops set their hours.', 'No ticket for the public street. Shops set their own hours.', 'Check local notices for gates, trail access and weather closures.', 'Check the attraction’s opening and last entry before departure.', 'Check the venue’s opening days and last entry before departure.', 'Check site notices for access and operating hours.'],
    costs: ['Free to browse. Pay separately for food or goods.', 'Free to walk the public street.', 'Public outdoor access. Check separate facilities for charges.', 'A separate ticket is required. See visitor information for current prices.', 'Check visitor information for admission and special exhibition charges.', 'Check visitor information for admission and access rules.'],
    transit: ['Start at BIFF Square and walk through the lanes north of Jagalchi Station.', 'Walk east through Nampo-dong toward Nampo Station.', 'Take Metro Line 1 to Jungang Station, then continue on foot.', 'Cross to the Yeongdo side from Nampo or take a bus toward the destination on Yeongdo.', 'From Jagalchi, take a bus toward Songdo and check the stop nearest the entrance.', 'Use Metro Line 1 to Toseong and check the uphill walking or local bus connection.', 'Use a local bus or taxi to reach the hillside entrance from Nampo.', 'Take Metro Line 1 to Busan Station and continue on foot.', 'Head toward Nam-gu and use a local bus or taxi for the last leg.', 'Take Metro Line 1 to Dadaepo Beach Station.'],
  },
  zh: {
    directory:'周边游览', intro:'从 BIFF 广场走进老城市场、山丘与水岸，再沿港湾去影岛和西侧海岸。',
    address:'地址或入口',district:'所在区',hours:'开放时间',fees:'门票及费用',transport:'交通方式',about:'关于景点',facts:'基础信息',route:'游览路线',photo:'实景与拍摄位置',lodging:'住宿建议',reviews:'游客评价',map:'打开地图与评价',official:'参观信息与最新公告',photoSource:'照片来源',faq:'常见问题',other:'继续游览',home:'BIFF 广场',
    area:'想把 BIFF 广场作为游览起点，可住南浦或札嘎其附近。要搭乘城际列车，住釜山站一带更方便。',
    questions:['地图应定位到哪里？','从 BIFF 广场怎么去？','什么时候可以游览？','要买门票吗？','在哪里拍照？'],
    first:'离开 BIFF 广场前，先把入口存进地图。',last:'返回或前往下一站前，先看好接下来的路线。',
    districts:{jung:'中区',yeongdo:'影岛区',seo:'西区',dong:'东区',saha:'沙下区',nam:'南区'},
    access:['各商户按自己的时间营业。','公共街道无需门票。沿街商店各有营业时间。','出发前查看入口、步道及天气相关公告。','出发前查看开放和最后入场时间。','出发前查看场馆开放日和最后入场时间。','查看景点公告了解开放和入场时间。'],
    costs:['逛市场免费，餐饮和商品另付费。','公共街道免费步行。','户外公共区域开放，独立设施费用另查。','须单独购票，票价见参观信息。','入场与特展费用见参观信息。','入场安排及费用见参观信息。'],
    transit:['从 BIFF 广场穿过札嘎其站北侧街巷步行前往。','沿南浦洞向东步行，往南浦站方向走。','搭地铁 1 号线到中央站后步行。','从南浦过桥到影岛一侧，或搭乘前往该景点的影岛公交。','从札嘎其搭往松岛的公交，查看离入口最近的一站。','搭地铁 1 号线到土城站，再看上坡步行或社区公交路线。','从南浦搭公交或出租车到山坡入口。','搭地铁 1 号线到釜山站后步行。','前往南区，末段搭当地公交或出租车。','搭地铁 1 号线到多大浦海水浴场站。'],
  },
  ja: {
    directory:'周辺観光',intro:'BIFF広場から市場や丘、水辺を巡り、港に沿って影島と西側の海岸へ。',
    address:'住所・入口',district:'地区',hours:'営業時間',fees:'入場料',transport:'アクセス',about:'スポットについて',facts:'基本情報',route:'散策ルート',photo:'現地写真と撮影場所',lodging:'宿泊エリア',reviews:'口コミ',map:'地図と口コミを見る',official:'利用案内とお知らせ',photoSource:'写真の出典',faq:'よくある質問',other:'周辺をさらに巡る',home:'BIFF広場',
    area:'BIFF広場を拠点にするなら南浦やチャガルチ周辺へ。長距離列車に乗り継ぐなら釜山駅周辺が便利です。',
    questions:['地図ではどこを目的地にしますか？','BIFF広場からの行き方は？','いつ見学できますか？','入場料はかかりますか？','どこで写真を撮れますか？'],
    first:'BIFF広場を出る前に、地図に入口を保存しておきましょう。',last:'帰路や次の目的地までの道順を確認しましょう。',
    districts:{jung:'中区',yeongdo:'影島区',seo:'西区',dong:'東区',saha:'沙下区',nam:'南区'},
    access:['営業時間は店舗ごとに異なります。','通りは自由に歩けます。店舗の営業時間はそれぞれ異なります。','入口や遊歩道の開放状況と天候による規制を確認しましょう。','出発前に営業時間と最終入場時刻を確認しましょう。','開館日と最終入場時刻を確認しましょう。','利用案内で開放時間と入場について確認しましょう。'],
    costs:['市場の散策は無料です。飲食や買い物は別料金です。','公道の散策は無料です。','屋外の公共エリアは利用できます。個別施設の料金は別途確認してください。','入場券が必要です。料金は利用案内を参照してください。','入場料や特別展の料金は利用案内を参照してください。','料金や入場については利用案内を参照してください。'],
    transit:['BIFF広場からチャガルチ駅北側の路地を歩きます。','南浦洞を東へ、南浦駅方面に歩きます。','地下鉄1号線の中央駅から徒歩で向かいます。','南浦から橋を渡るか、目的地方面の影島行きバスに乗ります。','チャガルチから松島方面のバスに乗り、入口に近い停留所を確認します。','地下鉄1号線の土城駅から坂道を歩くか、マウルバスを利用します。','南浦からバスかタクシーで丘の入口へ向かいます。','地下鉄1号線の釜山駅から徒歩で向かいます。','南区方面に向かい、最後はバスやタクシーを利用します。','地下鉄1号線の多大浦海水浴場駅で降ります。'],
  },
  ko: {
    directory:'주변 명소',intro:'비프광장에서 시장과 언덕, 물가를 둘러보고 항구를 따라 영도와 서쪽 해안까지 이어 가세요.',
    address:'주소 또는 입구',district:'지역',hours:'개방 시간',fees:'입장료',transport:'가는 길',about:'명소 소개',facts:'기본 정보',route:'추천 동선',photo:'현장 사진과 촬영 위치',lodging:'숙소 위치',reviews:'방문자 후기',map:'지도와 후기 보기',official:'관람 안내 및 공지',photoSource:'사진 출처',faq:'자주 묻는 질문',other:'이어서 둘러보기',home:'비프광장',
    area:'비프광장 주변을 둘러보려면 남포나 자갈치 근처에 머무르세요. 장거리 열차를 이용한다면 부산역 주변이 편리합니다.',
    questions:['지도에서 어디를 목적지로 설정하나요?','비프광장에서 어떻게 가나요?','언제 방문할 수 있나요?','입장료가 있나요?','어디에서 사진을 찍으면 좋나요?'],
    first:'비프광장을 떠나기 전에 지도에 입구를 저장하세요.',last:'돌아가거나 다음 명소로 이동하기 전에 길을 확인하세요.',
    districts:{jung:'중구',yeongdo:'영도구',seo:'서구',dong:'동구',saha:'사하구',nam:'남구'},
    access:['점포마다 영업시간이 다릅니다.','공공 거리는 자유롭게 걸을 수 있습니다. 상점마다 영업시간이 다릅니다.','입구와 산책로 개방 여부 및 기상 통제 공지를 확인하세요.','출발 전에 운영 시간과 입장 마감 시간을 확인하세요.','출발 전에 개관일과 입장 마감 시간을 확인하세요.','이용 안내에서 개방과 입장 시간을 확인하세요.'],
    costs:['시장 구경은 무료이며 음식과 물건은 따로 결제합니다.','공공 거리는 무료로 걸을 수 있습니다.','공공 야외 공간을 이용할 수 있습니다. 개별 시설 이용료는 따로 확인하세요.','별도 입장권이 필요합니다. 요금은 이용 안내를 참고하세요.','입장료와 특별전 요금은 관람 안내를 참고하세요.','요금과 입장 절차는 이용 안내를 참고하세요.'],
    transit:['비프광장에서 자갈치역 북쪽 골목을 지나 걸어가세요.','남포동에서 남포역 방향으로 동쪽으로 걸으세요.','도시철도 1호선 중앙역에서 내려 걸어가세요.','남포에서 다리를 건너거나 목적지 방면 영도 버스를 이용하세요.','자갈치에서 송도 방면 버스를 타고 입구와 가까운 정류장을 확인하세요.','도시철도 1호선 토성역에서 내려 오르막길을 걷거나 마을버스를 타세요.','남포에서 버스나 택시를 타고 언덕 입구로 가세요.','도시철도 1호선 부산역에서 내려 걸어가세요.','남구로 이동한 뒤 시내버스나 택시를 이용하세요.','도시철도 1호선 다대포해수욕장역에서 내리세요.'],
  },
};

export type Language = keyof typeof copy;
type District = keyof typeof copy.en.districts;
const types = ['market', 'street', 'park', 'paid', 'museum', 'venue'];
const routes = ['jagalchi', 'nampo', 'jungang', 'yeongdo', 'songdo', 'saha', 'hills', 'busan', 'nam', 'dadaepo'];
const media: Record<string, { photo?: string; credit?: string; source?: string; manager?: Partial<Record<Language, string>> }> = assets;

const visitDetails: Record<string, { hours?: string[]; fees?: string[]; manager?: string[]; source?: string }> = details;
const detailLanguages = ['en', 'zh', 'ja', 'ko'] as const;
const localize = (values: string[] = []) =>
  Object.fromEntries(detailLanguages.map((lang, index) => [lang, values[index]]));

function localizedByPlace(raw: string) {
  return new Map(raw.trim().split('\n').map((line) => {
    const [slug, ...localized] = line.split('|');
    return [slug, localize(localized)] as const;
  }));
}

const photoPoints = localizedByPlace(rawPhotoPoints);
const additionalFaq = localizedByPlace(rawFaq);
const localizedAddresses = new Map(rawAddresses.trim().split('\n').map((line) => {
  const [slug, zh, ja, ko] = line.split('|');
  return [slug, {zh, ja, ko}] as const;
}));
const stories = localizedByPlace(rawStories);
const walks = localizedByPlace(rawWalks);
const management = new Map(rawManagement.trim().split('\n').flatMap((line) => {
  const [slugs, source, ...localized] = line.split('|');
  return slugs.split(',').map((slug) => [slug, { source, text: localize(localized) }] as const);
}));

export const places = rawPlaces.trim().split('\n').map((line) => {
  const [slug, local, en, zh, ja, district, type, address, route, aboutEn, aboutZh, aboutJa, aboutKo] = line.split('|');
  const details = visitDetails[slug];
  return {
    slug,
    name: {en, zh, ja, ko:local},
    district: district as District,
    category: types.indexOf(type),
    transit: routes.indexOf(route),
    address,
    photoPoint: photoPoints.get(slug),
    additionalFaq: additionalFaq.get(slug),
    displayAddress: {en: address, ...localizedAddresses.get(slug)},
    story: stories.get(slug),
    walk: walks.get(slug),
    management: management.get(slug),
    about: {en:aboutEn, zh:aboutZh, ja:aboutJa, ko:aboutKo},
    map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([local, '부산', copy.ko.districts[district as District], /^\d/.test(address) && address].filter(Boolean).join(' ')),
    ...media[slug],
    source: details?.source ?? media[slug]?.source,
    hours: localize(details?.hours),
    fees: localize(details?.fees),
    manager: localize(details?.manager),
  };
});
