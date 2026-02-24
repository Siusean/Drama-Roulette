import { SelectedTags, GeneratedPlot } from '../types';

// 钩子模板库
const hooks = [
  "当{identity}的{name}发现自己被最信任的人欺骗时，整件事开始变得失控...",
  "一场意外让{name}不得不面对{conflict}的真相，而这一切背后藏着不可告人的秘密...",
  "{name}原本平静的生活被{plot}打破，一切都朝着不可预料的方向发展...",
  "在{identity}的身份下，{name}意外卷入了{conflict}的漩涡中心...",
  "当{name}终于揭穿{thrill}的真相时，等待她的却是更残酷的现实...",
  "{plot}成为了{name}命运的转折点，而她必须在{conflict}中做出抉择...",
  "一场关于{identity}的阴谋悄然展开，{name}发现自己只是棋子之一...",
  "当{name}以为终于可以{ending}时，却收到了意想不到的消息...",
];

// 人物关系模板
const characterIntros = [
  "{identity1}的{name1}与{identity2}的{name2}是{relationship}，但没人知道他们真实的过去...",
  "{name1}一直以为{name2}是{plot}的对象，却不知自己才是这场阴谋的核心...",
  "{name1}和{name2}的{relationship}背后，隐藏着{conflict}的惊人真相...",
  "一个是{identity1}的{name1}，一个是{identity2}的{name2}，本不该有交集的两人...",
];

// 冲突1模板
const conflict1s = [
  "首先，{name1}意外发现了{name2}隐藏多年的{plot}秘密，整个家族陷入震荡...",
  "紧接着，{name1}被卷入{conflict}的漩涡，必须在{name2}和真相之间做出选择...",
  "随后，{thrill}的消息传来，{name1}与{name2}的关系瞬间降至冰点...",
  "很快，{identity}的真实身份被揭开，{name1}发现自己被骗了{plot}...",
];

// 冲突2模板
const conflict2s = [
  "随后，{name2}设计了一场{plot}的陷阱，让{name1}身败名裂...",
  "升级版：{name1}得知{name2}一直在利用自己进行{conflict}，心碎欲绝...",
  "转折点：{thrill}的证据突然出现，证明了{name1}的清白...",
  "高潮前：{name1}发现自己的{identity}身份竟是{name2}一手策划的...",
];

// 冲突3模板
const conflict3s = [
  "关键反转：{name1}终于收集到{plot}的完整证据，当众揭穿了{name2}的阴谋...",
  "真相大白：{thrill}的隐藏身份曝光，一切谜团终于解开...",
  "巅峰对决：{name1}在{conflict}中反杀成功，让所有人见证了{identity}的真正实力...",
  "绝地反击：面对{name2}的终极陷阱，{name1}用{plot}完成了完美逆转...",
];

// 结局模板
const endings = [
  "最终，{name1}成功{ending}，而{name2}也为自己的行为付出了代价...",
  "而{name1}在{plot}之后，终于明白了{conflict}的真正意义...",
  "这个故事以{name1}的{ending}作为终点，但{plot}的余波仍在继续...",
  "最后，{name1}和{name2}在{thrill}后选择了{ending}，开启了新的人生...",
  "开放式结局：{name1}的{identity}身份虽然确认，但{plot}的真相仍然成谜...",
];

// 获取随机数组元素
const getRandom = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

// 生成唯一ID
const generateId = (): string => {
  return `plot_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

// 主生成函数
export const generatePlot = (selectedTags: SelectedTags): GeneratedPlot => {
  const genre = selectedTags[1]?.name || '都市情感';
  const plot = selectedTags[2]?.name || '误会丛生';
  const character = selectedTags[3]?.name || '霸总';
  const conflict = selectedTags[4]?.name || '情感纠葛';
  const thrill = selectedTags[5]?.name || '打脸反转';
  const dialogue = selectedTags[6]?.name || '霸总金句';
  const ending = selectedTags[7]?.name || '大爽HE';

  // 根据题材选择合适的名字
  const isAncient = genre.includes('古装') || genre.includes('仙侠');
  const isModern = genre.includes('都市') || genre.includes('职场');
  
  const maleNames = isAncient 
    ? ['萧逸', '墨衍', '夜冥', '寒渊', '璟宸', '慕白', '玄澈', '云初']
    : ['顾北', '傅司寒', '霍庭', '薄夜', '厉爵', '陆沉', '傅夜', '司瑾'];
  
  const femaleNames = isAncient
    ? ['苏浅', '沈暮', '顾清欢', '叶晚', '姜黎', '洛璃', '凤卿', '云歌']
    : ['苏晚', '顾念', '姜糖', '林染', '沈星', '温酒', '阮阮', '桑桑'];

  const name1 = getRandom(maleNames);
  const name2 = getRandom(femaleNames);

  // 根据身份设定选择
  const identity1 = character;
  const identity2 = character === '霸总' ? '千金' : 
                    character === '千金' ? '霸总' : 
                    character === '医生' ? '护士' : 
                    character === '律师' ? '原告' : '对方';

  const relationship = plot.includes('前夫') || plot.includes('前妻') ? '前夫妻' :
                       plot.includes('青梅') ? '青梅竹马' :
                       plot.includes('死对头') ? '死对头' :
                       plot.includes('契约') ? '契约关系' : '陌生人';

  // 填充模板
  let hook = getRandom(hooks)
    .replace(/{name}/g, name1)
    .replace(/{identity}/g, identity1)
    .replace(/{plot}/g, plot)
    .replace(/{conflict}/g, conflict)
    .replace(/{thrill}/g, thrill)
    .replace(/{ending}/g, ending);

  let charIntro = getRandom(characterIntros)
    .replace(/{name1}/g, name1)
    .replace(/{name2}/g, name2)
    .replace(/{identity1}/g, identity1)
    .replace(/{identity2}/g, identity2)
    .replace(/{relationship}/g, relationship)
    .replace(/{plot}/g, plot)
    .replace(/{conflict}/g, conflict);

  let conf1 = getRandom(conflict1s)
    .replace(/{name1}/g, name1)
    .replace(/{name2}/g, name2)
    .replace(/{plot}/g, plot)
    .replace(/{conflict}/g, conflict)
    .replace(/{thrill}/g, thrill)
    .replace(/{identity}/g, identity1);

  let conf2 = getRandom(conflict2s)
    .replace(/{name1}/g, name1)
    .replace(/{name2}/g, name2)
    .replace(/{plot}/g, plot)
    .replace(/{conflict}/g, conflict)
    .replace(/{thrill}/g, thrill)
    .replace(/{identity}/g, identity1);

  let conf3 = getRandom(conflict3s)
    .replace(/{name1}/g, name1)
    .replace(/{name2}/g, name2)
    .replace(/{plot}/g, plot)
    .replace(/{conflict}/g, conflict)
    .replace(/{thrill}/g, thrill)
    .replace(/{identity}/g, identity1);

  let endText = getRandom(endings)
    .replace(/{name1}/g, name1)
    .replace(/{name2}/g, name2)
    .replace(/{plot}/g, plot)
    .replace(/{conflict}/g, conflict)
    .replace(/{thrill}/g, thrill)
    .replace(/{ending}/g, ending);

  // 组合完整剧情
  const fullText = `【${genre} · ${plot}】

${hook}

${charIntro}

【第一幕】${conf1}

【第二幕】${conf2}

【第三幕】${conf3}

${endText}

---
📌 标签组合：${genre} | ${plot} | ${character} | ${conflict} | ${thrill} | ${dialogue} | ${ending}
💬 台词风格：${dialogue}`;

  return {
    id: generateId(),
    hook,
    characters: charIntro,
    conflict1: conf1,
    conflict2: conf2,
    conflict3: conf3,
    ending: endText,
    fullText,
    selectedTags,
    createdAt: new Date(),
  };
};

// 检查是否所有维度都已选择
export const isAllSelected = (selectedTags: SelectedTags, totalDimensions: number): boolean => {
  for (let i = 1; i <= totalDimensions; i++) {
    if (!selectedTags[i]) return false;
  }
  return true;
};

// 获取未选择的维度
export const getUnselectedDimensions = (selectedTags: SelectedTags, dimensions: { id: number }[]): number[] => {
  return dimensions
    .filter(d => !selectedTags[d.id])
    .map(d => d.id);
};
