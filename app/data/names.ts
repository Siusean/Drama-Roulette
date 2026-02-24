// 名字数据库 - 严格遵循起名规范

// 男生姓库（50个）
export const maleSurnames = [
  '谢', '楚', '周', '沈', '裴', '西门', '赵', '萧', '乔', '姚', 
  '柯', '刘', '陈', '王', '何', '申', '李', '吴', '陆', '程', 
  '傅', '顾', '韩', '秦', '蒋', '尹', '许', '邓', '丁', '卢', 
  '方', '石', '金', '郝', '孔', '白', '崔', '康', '毛', '宋', 
  '胡', '郑', '万', '于', '卫', '潘', '袁', '彭', '吕', '魏', '叶'
];

// 男生名库（80个）
export const maleNames = [
  '序', '翊', '烬', '川', '辰', '玄', '晏', '琛', '骁', '霆', 
  '衍', '湛', '瑾', '睿', '渊', '朗', '洲', '承', '泽', '封',
  '逍', '霁', '容', '珩', '沐', '辞', '屿', '浔', '澈', '砚', 
  '瑜', '霖', '朔', '安', '舒', '凛', '曜', '烈', '嚣', '飒',
  '野', '寻', '墨', '灼', '祁', '萧', '旭', '骜', '凯', '译',
  '添', '聪', '浩', '楠', '彬', '宇', '恒', '诺', '轩', '昕',
  '然', '哲'
];

// 女生姓库（50个）
export const femaleSurnames = [
  '吴', '慕', '温', '顾', '江', '沈', '凌', '鹿', '付', '徐', 
  '朱', '翟', '郭', '孟', '李', '蔡', '苏', '林', '唐', '宋', 
  '胡', '郑', '万', '于', '卫', '蒋', '潘', '袁', '彭', '卢', 
  '方', '石', '金', '郝', '孔', '白', '崔', '康', '吕', '魏', 
  '叶', '董', '田', '曹', '袁', '邓', '许', '韩', '冯'
];

// 女生名库（80个）
export const femaleNames = [
  '雨', '栀', '阮', '芊', '茉', '念', '瑶', '甜', '糯', '星', 
  '冉', '恬', '溪', '禾', '柠', '芮', '琳', '菲', '澜', '倾',
  '玥', '凌', '萧', '柯', '琬', '舒', '凝', '屿', '浔', '澈', 
  '砚', '瑜', '霏', '瑾', '飒', '野', '寻', '墨', '辞', '凛',
  '灼', '祁', '潇', '骜', '妍', '茵', '晓', '静', '曼', '娴',
  '若', '茹', '婷', '雅', '韵', '昕'
];

// 男生人设库（8类）
export const maleProfiles = [
  {
    id: 'm1',
    name: '霸总气场型',
    keywords: '高冷、多金、强势、护短、外冷内热',
    nameChars: ['序', '翊', '烬', '川', '辰', '玄', '晏', '琛', '骁', '霆', '衍', '湛', '瑾', '睿', '渊', '朗', '洲', '承', '泽', '封']
  },
  {
    id: 'm2',
    name: '清冷疏离型',
    keywords: '温润、疏离、寡言、深情、内敛',
    nameChars: ['逍', '霁', '容', '珩', '沐', '辞', '洲', '屿', '浔', '澈', '砚', '瑜', '霖', '朔', '安', '舒', '凛']
  },
  {
    id: 'm3',
    name: '疯批拽酷型',
    keywords: '桀骜、偏执、拽酷、疯批、重欲',
    nameChars: ['曜', '烈', '嚣', '飒', '野', '寻', '墨', '凛', '灼', '祁', '萧', '旭', '澈', '屿', '辞', '骜']
  },
  {
    id: 'm4',
    name: '温柔治愈型',
    keywords: '温柔、体贴、治愈、细心、专一',
    nameChars: ['凯', '译', '添', '聪', '浩', '楠', '彬', '泽', '宇', '恒', '诺', '安', '辰', '轩', '承', '沐', '霖', '昕', '然', '哲']
  },
  {
    id: 'm5',
    name: '腹黑隐忍型',
    keywords: '腹黑、隐忍、算计、深情、狠绝',
    nameChars: ['琛', '渊', '湛', '瑾', '墨', '辞', '凛', '灼', '祁', '衍', '玄', '晏', '屿', '浔']
  },
  {
    id: 'm6',
    name: '阳光开朗型',
    keywords: '阳光、开朗、活泼、热情、专一',
    nameChars: ['凯', '浩', '楠', '轩', '昕', '然', '哲', '朗', '洲', '承', '泽']
  },
  {
    id: 'm7',
    name: '隐忍深情型',
    keywords: '隐忍、深情、卑微、偏执、遗憾',
    nameChars: ['沐', '辞', '霖', '朔', '安', '舒', '珩', '容', '霁', '逍']
  },
  {
    id: 'm8',
    name: '桀骜军阀型',
    keywords: '霸气、桀骜、护短、军阀、强势',
    nameChars: ['霆', '骁', '烈', '曜', '封', '朗', '洲', '承', '玄', '晏']
  }
];

// 女生人设库（8类）
export const femaleProfiles = [
  {
    id: 'f1',
    name: '甜妹软萌型',
    keywords: '软萌、可爱、单纯、娇憨、粘人',
    nameChars: ['雨', '栀', '阮', '芊', '茉', '念', '瑶', '甜', '糯', '星', '冉', '恬', '溪', '禾', '柠', '芮', '琳', '菲']
  },
  {
    id: 'f2',
    name: '清冷御姐型',
    keywords: '清冷、霸气、独立、御姐、清醒',
    nameChars: ['澜', '倾', '玥', '凌', '萧', '柯', '琬', '舒', '凝', '屿', '浔', '澈', '砚', '瑜', '霏', '瑾']
  },
  {
    id: 'f3',
    name: '温婉知性型',
    keywords: '温婉、知性、优雅、温柔、清醒',
    nameChars: ['妍', '茵', '晓', '静', '舒', '曼', '娴', '若', '菲', '茹', '婷', '雅', '韵', '昕', '冉', '琳']
  },
  {
    id: 'f4',
    name: '飒爽拽姐型',
    keywords: '飒爽、拽酷、独立、清醒、狠绝',
    nameChars: ['飒', '野', '寻', '墨', '辞', '凛', '灼', '祁', '潇', '瑶', '玥', '凌', '萧', '柯', '琬', '骜']
  },
  {
    id: 'f5',
    name: '白切黑型',
    keywords: '单纯外表、腹黑内心、清醒、狠绝、算计',
    nameChars: ['阮', '念', '瑶', '溪', '禾', '墨', '辞', '凛', '灼', '祁', '潇', '琬']
  },
  {
    id: 'f6',
    name: '隐忍复仇型',
    keywords: '隐忍、坚韧、复仇、清醒、狠绝',
    nameChars: ['澜', '倾', '玥', '凌', '萧', '柯', '舒', '凝', '浔', '澈', '砚', '瑜']
  },
  {
    id: 'f7',
    name: '娇俏灵动型',
    keywords: '娇俏、灵动、活泼、可爱、调皮',
    nameChars: ['雨', '栀', '阮', '芊', '茉', '念', '瑶', '甜', '糯', '星', '冉', '恬', '溪', '柠', '芮']
  },
  {
    id: 'f8',
    name: '清醒独立型',
    keywords: '清醒、独立、理智、自律、不恋爱脑',
    nameChars: ['澜', '倾', '玥', '凌', '萧', '柯', '琬', '舒', '凝', '霏', '瑾', '雅', '韵']
  }
];

// 禁止组合（谐音不雅、拗口）
const forbiddenCombos = [
  // 姓氏 + 名字 禁忌
  { surname: '沈', name: '申', reason: '谐音' },
  { surname: '吴', name: '无', reason: '谐音' },
  { surname: '柯', name: '可', reason: '谐音' },
  { surname: '石', name: '时', reason: '谐音' },
  { surname: '宋', name: '送', reason: '谐音' },
  { surname: '胡', name: '湖', reason: '谐音' },
  { surname: '魏', name: '为', reason: '谐音' },
  { surname: '叶', name: '夜', reason: '谐音' },
  { surname: '潘', name: '攀', reason: '谐音' },
  { surname: '袁', name: '圆', reason: '谐音' },
];

// 随机获取数组元素
const getRandom = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

// 随机打乱数组
const shuffleArray = <T>(arr: T[]): T[] => {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// 检查是否禁忌组合
const isForbidden = (surname: string, nameChars: string[]): boolean => {
  const fullName = surname + nameChars.join('');
  return forbiddenCombos.some(combo => fullName.includes(combo.name));
};

// 生成男生名字
export const generateMaleName = (profileId?: string): { name: string; profile: typeof maleProfiles[0] } => {
  // 如果没有指定人设，随机选择
  const profile = profileId 
    ? maleProfiles.find(p => p.id === profileId) || getRandom(maleProfiles)
    : getRandom(maleProfiles);
  
  const nameChars = profile.nameChars;
  
  // 决定是二字名还是三字名 (50%概率)
  const isTwoChar = Math.random() > 0.5;
  
  // 随机选择姓氏
  const shuffledSurnames = shuffleArray(maleSurnames);
  let selectedSurname = '';
  
  for (const surname of shuffledSurnames) {
    // 复姓特殊处理：仅"西门"，只搭配一个单字
    if (surname === '西门') {
      if (!isTwoChar) {
        const char = getRandom(nameChars);
        if (!isForbidden('西门', [char])) {
          return { name: `西门${char}`, profile };
        }
      }
      continue;
    }
    
    // 单姓处理
    if (isTwoChar) {
      // 二字名：姓 + 一个单字
      const char = getRandom(nameChars);
      if (!isForbidden(surname, [char])) {
        return { name: `${surname}${char}`, profile };
      }
    } else {
      // 三字名：姓 + 两个不同单字
      const shuffledChars = shuffleArray(nameChars);
      for (const char1 of shuffledChars) {
        for (const char2 of shuffledChars) {
          if (char1 !== char2 && !isForbidden(surname, [char1, char2])) {
            return { name: `${surname}${char1}${char2}`, profile };
          }
        }
      }
    }
  }
  
  // 如果所有组合都失败，返回最简单的二字名
  return { name: `${getRandom(maleSurnames)}${getRandom(nameChars)}`, profile };
};

// 生成女生名字
export const generateFemaleName = (profileId?: string): { name: string; profile: typeof femaleProfiles[0] } => {
  // 如果没有指定人设，随机选择
  const profile = profileId 
    ? femaleProfiles.find(p => p.id === profileId) || getRandom(femaleProfiles)
    : getRandom(femaleProfiles);
  
  const nameChars = profile.nameChars;
  
  // 决定是二字名还是三字名 (50%概率)
  const isTwoChar = Math.random() > 0.5;
  
  // 随机选择姓氏
  const shuffledSurnames = shuffleArray(femaleSurnames);
  
  for (const surname of shuffledSurnames) {
    if (isTwoChar) {
      // 二字名：姓 + 一个单字
      const char = getRandom(nameChars);
      if (!isForbidden(surname, [char])) {
        return { name: `${surname}${char}`, profile };
      }
    } else {
      // 三字名：姓 + 两个不同单字
      const shuffledChars = shuffleArray(nameChars);
      for (const char1 of shuffledChars) {
        for (const char2 of shuffledChars) {
          if (char1 !== char2 && !isForbidden(surname, [char1, char2])) {
            return { name: `${surname}${char1}${char2}`, profile };
          }
        }
      }
    }
  }
  
  // 如果所有组合都失败，返回最简单的二字名
  return { name: `${getRandom(femaleSurnames)}${getRandom(nameChars)}`, profile };
};

// 生成一对CP名字
export const generateCPNames = (maleProfileId?: string, femaleProfileId?: string): {
  maleName: string;
  maleProfile: typeof maleProfiles[0];
  femaleName: string;
  femaleProfile: typeof femaleProfiles[0];
} => {
  const male = generateMaleName(maleProfileId);
  const female = generateFemaleName(femaleProfileId);
  
  return {
    maleName: male.name,
    maleProfile: male.profile,
    femaleName: female.name,
    femaleProfile: female.profile
  };
};
