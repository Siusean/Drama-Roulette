import { Dimension } from '../types';

export const dimensions: Dimension[] = [
  {
    id: 1,
    name: '题材类型',
    nameEn: 'Genre',
    icon: '🎭',
    tags: [
      { id: 'g1', name: '都市情感', dimensionId: 1, heatScore: 9.5 },
      { id: 'g2', name: '豪门总裁', dimensionId: 1, heatScore: 9.2 },
      { id: 'g3', name: '古装甜宠', dimensionId: 1, heatScore: 8.8 },
      { id: 'g4', name: '悬疑推理', dimensionId: 1, heatScore: 8.5 },
      { id: 'g5', name: '重生逆袭', dimensionId: 1, heatScore: 9.0 },
      { id: 'g6', name: '职场商战', dimensionId: 1, heatScore: 7.8 },
      { id: 'g7', name: '乡村神医', dimensionId: 1, heatScore: 7.5 },
      { id: 'g8', name: '玄幻仙侠', dimensionId: 1, heatScore: 7.2 },
    ],
  },
  {
    id: 2,
    name: '核心桥段',
    nameEn: 'Plot Device',
    icon: '💫',
    tags: [
      { id: 'p1', name: '相认/掉马', dimensionId: 2, heatScore: 9.0 },
      { id: 'p2', name: '替身文学', dimensionId: 2, heatScore: 8.8 },
      { id: 'p3', name: '误会丛生', dimensionId: 2, heatScore: 8.5 },
      { id: 'p4', name: '反杀复仇', dimensionId: 2, heatScore: 9.2 },
      { id: 'p5', name: '身份翻转', dimensionId: 2, heatScore: 8.9 },
      { id: 'p6', name: '打脸逆袭', dimensionId: 2, heatScore: 9.5 },
      { id: 'p7', name: '追妻火葬场', dimensionId: 2, heatScore: 9.3 },
      { id: 'p8', name: '真假千金', dimensionId: 2, heatScore: 8.7 },
      { id: 'p9', name: '协议婚姻', dimensionId: 2, heatScore: 8.4 },
      { id: 'p10', name: '契约恋爱', dimensionId: 2, heatScore: 8.2 },
      { id: 'p11', name: '先婚后爱', dimensionId: 2, heatScore: 8.6 },
      { id: 'p12', name: '重生改变命运', dimensionId: 2, heatScore: 9.1 },
      { id: 'p13', name: '绿茶拆穿', dimensionId: 2, heatScore: 8.3 },
      { id: 'p14', name: '马甲掉落', dimensionId: 2, heatScore: 8.8 },
      { id: 'p15', name: '复仇虐渣', dimensionId: 2, heatScore: 9.0 },
      { id: 'p16', name: '甜宠日常', dimensionId: 2, heatScore: 8.0 },
      { id: 'p17', name: '强制爱', dimensionId: 2, heatScore: 7.8 },
      { id: 'p18', name: '破镜重圆', dimensionId: 2, heatScore: 8.4 },
      { id: 'p19', name: '养成系', dimensionId: 2, heatScore: 7.6 },
      { id: 'p20', name: '暗恋成真', dimensionId: 2, heatScore: 8.1 },
    ],
  },
  {
    id: 3,
    name: '人物设定',
    nameEn: 'Character',
    icon: '👤',
    tags: [
      { id: 'c1', name: '霸总', dimensionId: 3, heatScore: 9.5 },
      { id: 'c2', name: '千金', dimensionId: 3, heatScore: 9.0 },
      { id: 'c3', name: '医生', dimensionId: 3, heatScore: 8.2 },
      { id: 'c4', name: '律师', dimensionId: 3, heatScore: 7.8 },
      { id: 'c5', name: '黑客', dimensionId: 3, heatScore: 7.5 },
      { id: 'c6', name: '厨神', dimensionId: 3, heatScore: 7.2 },
      { id: 'c7', name: '首富', dimensionId: 3, heatScore: 8.8 },
      { id: 'c8', name: '明星', dimensionId: 3, heatScore: 8.5 },
      { id: 'c9', name: '腹黑', dimensionId: 3, heatScore: 8.9 },
      { id: 'c10', name: '奶狗', dimensionId: 3, heatScore: 8.6 },
      { id: 'c11', name: '狼狗', dimensionId: 3, heatScore: 8.4 },
      { id: 'c12', name: '清冷', dimensionId: 3, heatScore: 8.2 },
      { id: 'c13', name: '傲娇', dimensionId: 3, heatScore: 8.7 },
      { id: 'c14', name: '病娇', dimensionId: 3, heatScore: 7.9 },
      { id: 'c15', name: '温柔', dimensionId: 3, heatScore: 8.5 },
      { id: 'c16', name: '沙雕', dimensionId: 3, heatScore: 7.8 },
      { id: 'c17', name: '前夫/前妻', dimensionId: 3, heatScore: 8.3 },
      { id: 'c18', name: '死对头', dimensionId: 3, heatScore: 8.1 },
      { id: 'c19', name: '青梅竹马', dimensionId: 3, heatScore: 8.6 },
      { id: 'c20', name: '契约情人', dimensionId: 3, heatScore: 7.9 },
    ],
  },
  {
    id: 4,
    name: '冲突类型',
    nameEn: 'Conflict',
    icon: '⚔️',
    tags: [
      { id: 'cn1', name: '利益争夺', dimensionId: 4, heatScore: 8.8 },
      { id: 'cn2', name: '情感纠葛', dimensionId: 4, heatScore: 9.2 },
      { id: 'cn3', name: '身份悬殊', dimensionId: 4, heatScore: 8.5 },
      { id: 'cn4', name: '家族仇恨', dimensionId: 4, heatScore: 8.3 },
      { id: 'cn5', name: '职场竞争', dimensionId: 4, heatScore: 7.9 },
      { id: 'cn6', name: '继承之争', dimensionId: 4, heatScore: 8.1 },
      { id: 'cn7', name: '阴谋陷害', dimensionId: 4, heatScore: 9.0 },
      { id: 'cn8', name: '复仇计划', dimensionId: 4, heatScore: 9.1 },
      { id: 'cn9', name: '生死赌约', dimensionId: 4, heatScore: 8.4 },
      { id: 'cn10', name: '真相隐瞒', dimensionId: 4, heatScore: 8.7 },
      { id: 'cn11', name: '伦理困境', dimensionId: 4, heatScore: 7.8 },
      { id: 'cn12', name: '生存危机', dimensionId: 4, heatScore: 8.2 },
    ],
  },
  {
    id: 5,
    name: '爽点设计',
    nameEn: 'Thrill Point',
    icon: '⚡',
    tags: [
      { id: 't1', name: '打脸反转', dimensionId: 5, heatScore: 9.5 },
      { id: 't2', name: '身份揭露', dimensionId: 5, heatScore: 9.2 },
      { id: 't3', name: '证据翻转', dimensionId: 5, heatScore: 8.9 },
      { id: 't4', name: '实力碾压', dimensionId: 5, heatScore: 9.0 },
      { id: 't5', name: '追夫/追妻成功', dimensionId: 5, heatScore: 9.3 },
      { id: 't6', name: '复仇完成', dimensionId: 5, heatScore: 9.4 },
      { id: 't7', name: '逆袭翻盘', dimensionId: 5, heatScore: 9.5 },
      { id: 't8', name: '团宠认证', dimensionId: 5, heatScore: 8.6 },
      { id: 't9', name: '马甲掉落', dimensionId: 5, heatScore: 8.8 },
      { id: 't10', name: '真假揭露', dimensionId: 5, heatScore: 9.0 },
      { id: 't11', name: '绝地反击', dimensionId: 5, heatScore: 9.1 },
      { id: 't12', name: '真相大白', dimensionId: 5, heatScore: 8.7 },
      { id: 't13', name: '双向奔赴', dimensionId: 5, heatScore: 8.8 },
      { id: 't14', name: '救赎拥抱', dimensionId: 5, heatScore: 8.5 },
      { id: 't15', name: '雨中表白', dimensionId: 5, heatScore: 8.3 },
      { id: 't16', name: '离婚清醒', dimensionId: 5, heatScore: 8.6 },
    ],
  },
  {
    id: 6,
    name: '台词风格',
    nameEn: 'Dialogue',
    icon: '💬',
    tags: [
      { id: 'd1', name: '霸总金句', dimensionId: 6, heatScore: 9.2 },
      { id: 'd2', name: '古风狠话', dimensionId: 6, heatScore: 8.5 },
      { id: 'd3', name: '轻喜吐槽', dimensionId: 6, heatScore: 8.3 },
      { id: 'd4', name: '悬疑审讯', dimensionId: 6, heatScore: 8.0 },
      { id: 'd5', name: '深情告白', dimensionId: 6, heatScore: 9.0 },
      { id: 'd6', name: '毒舌互怼', dimensionId: 6, heatScore: 8.7 },
      { id: 'd7', name: '高能宣言', dimensionId: 6, heatScore: 8.9 },
      { id: 'd8', name: '虐心独白', dimensionId: 6, heatScore: 8.4 },
    ],
  },
  {
    id: 7,
    name: '结局类型',
    nameEn: 'Ending',
    icon: '🎬',
    tags: [
      { id: 'e1', name: '大爽HE', dimensionId: 7, heatScore: 9.5 },
      { id: 'e2', name: '反转BE', dimensionId: 7, heatScore: 8.5 },
      { id: 'e3', name: '开放伏笔', dimensionId: 7, heatScore: 8.2 },
      { id: 'e4', name: '甜宠完结', dimensionId: 7, heatScore: 9.3 },
      { id: 'e5', name: '虐心留悬念', dimensionId: 7, heatScore: 8.7 },
      { id: 'e6', name: '事业爱情双丰收', dimensionId: 7, heatScore: 9.0 },
      { id: 'e7', name: '复仇达成', dimensionId: 7, heatScore: 9.1 },
      { id: 'e8', name: '重归于好', dimensionId: 7, heatScore: 8.8 },
    ],
  },
];

// 获取所有维度
export const getDimensions = (): Dimension[] => dimensions;

// 根据ID获取维度
export const getDimensionById = (id: number): Dimension | undefined => 
  dimensions.find(d => d.id === id);

// 根据维度ID获取标签
export const getTagsByDimensionId = (dimensionId: number): import('../types').Tag[] => {
  const dim = dimensions.find(d => d.id === dimensionId);
  return dim?.tags || [];
};

// 随机获取一个标签
export const getRandomTag = (dimensionId: number): import('../types').Tag | null => {
  const tags = getTagsByDimensionId(dimensionId);
  if (tags.length === 0) return null;
  const randomIndex = Math.floor(Math.random() * tags.length);
  return tags[randomIndex];
};
