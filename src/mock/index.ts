import type { ThemeCategory, ThemeSeries, Template, ScriptSet, Script } from '@/types'

// Mock数据存储 - 题材分类及系列
let themeCategories: ThemeCategory[] = [
  {
    id: 1,
    name: '父亲节',
    createdAt: '2024-01-01',
    series: [
      {
        id: 101,
        categoryId: 1,
        seriesName: 'A系列：多国语言祝福接力',
        theme: '全世界200个国家都在说父亲节快乐',
        videoStructure: '素材采买/纯ai生成 3个外国人+1中国人',
        quantity: 1500,
        duration: 10,
        estimatedNodes: '',
        createdAt: '2024-01-01'
      },
      {
        id: 102,
        categoryId: 1,
        seriesName: 'B系列：年代笑脸混剪',
        theme: '无论几岁，都是父亲的孩子',
        videoStructure: 'AI生成的小孩、青年、中年、老人依次说"爸爸我爱你" 空镜+暖心文字结尾',
        quantity: 1000,
        duration: 10,
        estimatedNodes: '',
        createdAt: '2024-01-01'
      },
      {
        id: 103,
        categoryId: 1,
        seriesName: 'C系列：方言亲情版',
        theme: '乡音不改，父爱如山',
        videoStructure: '采集50个经纪人，每人用不同语音：普通话、方言，含爸爸、向爸爸表白，不同表情不同语气每人采集5条素材',
        quantity: 1000,
        duration: 10,
        estimatedNodes: '6.5视频模板定稿对接配置\n6.12完成超量发版\n6.15完成素材采集、清洗上传\n6.20完成生产分发',
        createdAt: '2024-01-01'
      },
      {
        id: 104,
        categoryId: 1,
        seriesName: 'D系列：和父亲的真实故事',
        theme: '我和父亲的故事',
        videoStructure: '采集50个经纪人，讲述和父亲的一件难忘的事情；根据故事大纲批量复制',
        quantity: 500,
        duration: 10,
        estimatedNodes: '',
        createdAt: '2024-01-01'
      },
      {
        id: 105,
        categoryId: 1,
        seriesName: 'E系列：父亲的关键词',
        theme: '这个父亲节和他聊聊天',
        videoStructure: 'ai生图+关键词随机定格3个+一句暖心的话（沉默、肩膀、白发、背影、烟味、老爸、老豆、唠叨、等你回家、不舍得花钱、偷偷塞钱、我的超人、他的生日没人记得、我的生日他从不忘记……）',
        quantity: 500,
        duration: 10,
        estimatedNodes: '',
        createdAt: '2024-01-01'
      }
    ]
  },
  {
    id: 2,
    name: '儿童节',
    createdAt: '2024-01-02',
    series: [
      {
        id: 201,
        categoryId: 2,
        seriesName: 'A系列：门店气球分发',
        theme: '10万气球街头送欢乐',
        videoStructure: '纯气球分发（拍摄不少于8条组，有效素材量500+）',
        quantity: 1500,
        duration: 10,
        estimatedNodes: '5.28完成素材拍摄\n5.29完成生产分发',
        createdAt: '2024-01-02'
      },
      {
        id: 202,
        categoryId: 2,
        seriesName: 'B系列：活动现场',
        theme: '小太的奇幻漂流（小太亮相上海）',
        videoStructure: '纯活动现场（有效素材量500+）',
        quantity: 1500,
        duration: 10,
        estimatedNodes: '5.30完成拍摄+素材清洗上传\n6.1完成视频制作分发',
        createdAt: '2024-01-02'
      },
      {
        id: 203,
        categoryId: 2,
        seriesName: 'C系列：气球分发+活动混剪',
        theme: '小太和你欢度六一',
        videoStructure: '全素材混剪',
        quantity: 2000,
        duration: 10,
        estimatedNodes: '',
        createdAt: '2024-01-02'
      }
    ]
  },
  {
    id: 3,
    name: '好人好事',
    createdAt: '2024-01-03',
    series: [
      {
        id: 301,
        categoryId: 3,
        seriesName: 'A系列：单故事阐述',
        theme: '好人好事感人讲述',
        videoStructure: '真实照片+过程回顾（ai场景生成+配音）',
        quantity: 800,
        duration: 10,
        estimatedNodes: '有素材即执行',
        createdAt: '2024-01-03'
      },
      {
        id: 302,
        categoryId: 3,
        seriesName: 'B系列：多故事混剪',
        theme: '好人好事合集',
        videoStructure: '3个故事真实照片/视频，场景定额ai场景生成',
        quantity: 800,
        duration: 10,
        estimatedNodes: '每月生产2次',
        createdAt: '2024-01-03'
      }
    ]
  },
  {
    id: 4,
    name: '季会',
    createdAt: '2024-01-04',
    series: [
      {
        id: 401,
        categoryId: 4,
        seriesName: 'A系列：经纪人分享金句',
        theme: '榜样的力量',
        videoStructure: '分享金句（个人分享单句素材量50-80句）+现场氛围（观众席、鼓掌、大全景素材量50个）',
        quantity: 1000,
        duration: 10,
        estimatedNodes: '6.25完成模板定稿\n6.30配置发版',
        createdAt: '2024-01-04'
      },
      {
        id: 402,
        categoryId: 4,
        seriesName: 'B系列：季会荣誉瞬间',
        theme: '努力终会有回报',
        videoStructure: '观众席、鼓掌，素材量50个+颁奖花絮素材量80个',
        quantity: 1000,
        duration: 10,
        estimatedNodes: '7.6完成素材拍摄\n7.9生产下发',
        createdAt: '2024-01-04'
      },
      {
        id: 403,
        categoryId: 4,
        seriesName: 'C系列：创始人分享',
        theme: '灯塔指引',
        videoStructure: '创私人分享（张董总素材量50个）+现场氛围+颁奖花絮',
        quantity: 1000,
        duration: 10,
        estimatedNodes: '',
        createdAt: '2024-01-04'
      }
    ]
  }
]

let templates: Template[] = [
  {
    id: 1,
    name: '通用模板',
    content: `视频主题：{主题文案}
开篇：{开场画面/镜头逻辑}
主体：{核心镜头+画面/人物动作/台词/关键意象}
转场/节奏：{镜头切换逻辑/情绪递进}
结尾：{收尾画面/暖心文案/定格镜头}`,
    createdAt: '2026-06-08'
  }
]

// 我的模板数据
let myTemplates: any[] = [
  {
    id: 1,
    systemTemplateName: '通用模板',
    name: 'A 系列：多国语言祝福接力',
    content: `视频主题：全世界200个国家都在说父亲节快乐
开篇：快速切入不同国家的普通人镜头
主体：不同肤色、背景的人物依次出现，用母语真诚说出“父亲节快乐”，背景融入各国标志性元素
转场/节奏：画面快速接力切换，无缝衔接
结尾：画面汇聚，打出“父亲节快乐”大字。`,
    createdAt: '2026-06-08'
  },
  {
    id: 2,
    systemTemplateName: '通用模板',
    name: 'B 系列：年代笑脸混剪',
    content: `视频主题：无论几岁，都是父亲的孩子
开篇：从小孩的笑脸开始
主体：小孩、青年、中年、老人依次出镜，对着镜头说“爸爸我爱你”，穿插牵手、拥抱、背影等温馨空镜
转场/节奏：按年龄顺序递进，情绪层层升温
结尾：画面渐暗，出现暖心文字“无论几岁，都是父亲的孩子”。`,
    createdAt: '2026-06-08'
  },
  {
    id: 3,
    systemTemplateName: '通用模板',
    name: 'C 系列：方言亲情版',
    content: `视频主题：乡音不改，父爱如山
开篇：生活化场景的人物近景切入
主体：普通人对着镜头，用不同方言/普通话说出对爸爸的表白，表情真诚自然
转场/节奏：不同人物镜头快速切换，节奏跟口语同步
结尾：定格在一句最戳心的表白画面上。`,
    createdAt: '2026-06-08'
  },
  {
    id: 4,
    systemTemplateName: '通用模板',
    name: 'D 系列：和父亲的真实故事',
    content: `视频主题：我和父亲的故事
开篇：以一张老照片/旧物件切入
主体：配合讲述，用空镜还原故事场景（童年、背影、旧时光），画面温暖怀旧
转场/节奏：随讲述节奏缓慢推进，场景镜头淡入淡出
结尾：定格在故事的感人瞬间，出现“我和父亲的故事”字样。`,
    createdAt: '2026-06-08'
  },
  {
    id: 5,
    systemTemplateName: '通用模板',
    name: 'E 系列：父亲的关键词',
    content: `视频主题：这个父亲节和他聊聊天
开篇：关键词“沉默/肩膀/白发”画面切入
主体：3个关键词的意象镜头依次出现，每个镜头搭配一句暖心的话
转场/节奏：关键词画面定格切换，情绪递进
结尾：打出一句暖心总结文案。`,
    createdAt: '2026-06-08'
  }
]
let nextMyTemplateId = 6

// 生成剧本内容
const generateScriptContent = (theme: string, index: number): string => {
  const scripts = [
    `在${theme}的主题下，我们为您呈现一场精彩的视觉盛宴。通过精心剪辑的画面与动人的背景音乐完美融合，传递最真挚的情感表达。`,
    `镜头缓缓拉开，展现${theme}的独特魅力。画面切换自然流畅，每一个细节都经过精心打磨，让观众沉浸其中。`,
    `本片以${theme}为核心，通过多维度视角展现故事的深层内涵。配乐与画面相得益彰，打造令人难忘的观影体验。`,
    `在${theme}的氛围中，我们看到了温暖与感动。每一个镜头都承载着创作者的心意，传递给每一位观众。`,
    `${theme}主题贯穿始终，通过精心设计的转场和恰到好处的节奏把控，呈现出一部完美的短片作品。`,
    `本片围绕${theme}展开，用镜头语言讲述一个关于爱与成长的故事。画面精致，情感真挚，令人动容。`,
    `通过${theme}这一主题，我们旨在展现生活中的美好瞬间。每一个画面都经过精心挑选，每一段配乐都恰到好处。`,
    `在${theme}的映衬下，故事缓缓展开。从开场到结尾，每一个环节都经过精心设计，带给观众沉浸式的视听享受。`,
    `${theme}，这不仅仅是一个主题，更是一种情感的传递。通过镜头的语言，让我们共同感受这份独特的魅力。`,
    `本片以${theme}为主线，通过丰富的视觉元素和优美的音乐，打造出一部兼具艺术性与观赏性的短片。`,
    `在${theme}的故事里，我们看到了人性的光辉。画面构图精美，色彩搭配和谐，整体呈现出专业的制作水准。`,
    `通过对${theme}的深入诠释，本片展现了创作者独特的视角与匠心。每一个细节都值得细细品味。`,
    `${theme}主题与现代视听语言完美结合，打造出一部既有深度又有观赏性的短片作品。节奏把控精准到位。`,
    `在${theme}的氛围中，每一个镜头都充满了生命力。从选景到后期，都体现了专业团队的用心与付出。`,
    `本片围绕${theme}，用最真诚的镜头语言讲述最动人的故事。音乐与画面交相辉映，触动人心。`,
    `通过${theme}这一载体，我们希望传递温暖与希望。画面清新自然，配乐悠扬动听，整体效果令人印象深刻。`,
    `在${theme}的主题下，每一个场景都被赋予了特殊的意义。从开场到结尾，一气呵成，流畅自然。`,
    `${theme}，一个简单却深刻的主题。通过精心的剪辑与配乐，本片呈现出一种独特而迷人的艺术风格。`,
    `本片以${theme}为灵感，用镜头捕捉生活中的美好瞬间。光影交错，音乐流淌，构成一幅美丽的画卷。`,
    `在${theme}的故事里，我们感受到了力量与希望。画面质感出色，音效搭配精准，整体制作水准精良。`,
  ]
  return scripts[index % scripts.length]
}

// 生成剧本集
const createScriptSet = (id: number, name: string, themeName: string, scriptCount: number): ScriptSet => {
  const scripts: Script[] = []
  for (let i = 1; i <= scriptCount; i++) {
    scripts.push({
      id: (id - 1) * scriptCount + i,
      scriptSetId: id,
      content: generateScriptContent(themeName, i - 1),
      voiceContent: i % 3 === 0 ? '' : generateScriptContent(themeName, i - 1),
      duration: 10,
      createdAt: '2024-01-10'
    })
  }
  return {
    id,
    name,
    themeId: 1,
    themeName,
    model: 'Doubao-Seed-2.0-lite',
    templateId: 1,
    templateName: '通用模板',
    duration: 10,
    scripts,
    createdAt: '2024-01-10'
  }
}

let scriptSets: ScriptSet[] = [
  createScriptSet(1, '父亲节-A系列：多国语言祝福接力-1', '父亲节 - A系列', 20),
  createScriptSet(2, '父亲节-B系列：年代笑脸混剪-1', '父亲节 - B系列', 20),
]

let nextCategoryId = 5
let nextSeriesId = 500
let nextTemplateId = 4
let nextScriptSetId = 3
let nextScriptId = 41

// 图片文件夹
let imageFolders: any[] = [
  { id: 1, name: '父亲节素材', type: 'image', parentId: null, createdAt: '2026-06-01' },
  { id: 2, name: '儿童节素材', type: 'image', parentId: null, createdAt: '2026-06-02' },
  { id: 3, name: '表情图片', type: 'image', parentId: null, createdAt: '2026-06-03' },
]
let nextImageFolderId = 4

// 图片文件
let imageFiles: any[] = [
  { id: 1, name: 'father_day_001.jpg', type: 'image', size: 1024000, url: '', folderId: 1, createdAt: '2026-06-01' },
  { id: 2, name: 'father_day_002.jpg', type: 'image', size: 896000, url: '', folderId: 1, createdAt: '2026-06-01' },
  { id: 3, name: 'child_day_001.jpg', type: 'image', size: 1234000, url: '', folderId: 2, createdAt: '2026-06-02' },
  { id: 4, name: 'emoji_happy.png', type: 'image', size: 256000, url: '', folderId: 3, createdAt: '2026-06-03' },
]
let nextImageFileId = 5

// 音频文件夹
let audioFolders: any[] = [
  { id: 1, name: '背景音乐', type: 'audio', parentId: null, createdAt: '2026-06-01' },
  { id: 2, name: '音效素材', type: 'audio', parentId: null, createdAt: '2026-06-02' },
]
let nextAudioFolderId = 3

// 音频文件
let audioFiles: any[] = [
  { id: 1, name: 'bgm_happy.mp3', type: 'audio', size: 5242880, url: '', folderId: 1, createdAt: '2026-06-01' },
  { id: 2, name: 'bgm_emotional.mp3', type: 'audio', size: 6291456, url: '', folderId: 1, createdAt: '2026-06-01' },
  { id: 3, name: 'sound_clap.wav', type: 'audio', size: 1048576, url: '', folderId: 2, createdAt: '2026-06-02' },
]
let nextAudioFileId = 4

// 视频文件夹
let videoFolders: any[] = [
  { id: 1, name: '模板视频', type: 'video', parentId: null, createdAt: '2026-06-01' },
  { id: 2, name: '素材片段', type: 'video', parentId: null, createdAt: '2026-06-02' },
  { id: 3, name: '成品视频', type: 'video', parentId: null, createdAt: '2026-06-03' },
]
let nextVideoFolderId = 4

// 视频文件
let videoFiles: any[] = [
  { id: 1, name: 'template_001.mp4', type: 'video', size: 104857600, url: '', folderId: 1, createdAt: '2026-06-01' },
  { id: 2, name: 'clip_father.mp4', type: 'video', size: 52428800, url: '', folderId: 2, createdAt: '2026-06-02' },
  { id: 3, name: 'output_final.mp4', type: 'video', size: 157286400, url: '', folderId: 3, createdAt: '2026-06-03' },
]
let nextVideoFileId = 4

// 模型列表
export const models = ['DeepSeek-V3.2', 'Doubao-Seed-2.0-lite']

// 画面比例
export const aspectRatios = [
  { value: '16:9', label: '16:9 (横屏)' },
  { value: '9:16', label: '9:16 (竖屏)' },
  { value: '1:1', label: '1:1 (方形)' },
  { value: '3:4', label: '3:4' },
  { value: '4:3', label: '4:3' },
]

// 分辨率
export const resolutions = ['480p', '720p', '1080p']

// API模拟
export const mockApi = {
  // 登录
  login: (username: string, password: string): Promise<{ success: boolean; data?: { id: number; username: string; token: string }; message?: string }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (username === 'taiwu' && password === 'taiwu123') {
          resolve({ success: true, data: { id: 1, username: 'taiwu', token: 'mock-token-' + Date.now() } })
        } else {
          resolve({ success: false, message: '用户名或密码错误' })
        }
      }, 500)
    })
  },

  // 题材分类管理
  getThemeCategories: (): Promise<ThemeCategory[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(JSON.parse(JSON.stringify(themeCategories))), 300)
    })
  },

  addThemeCategory: (category: Omit<ThemeCategory, 'id' | 'series' | 'createdAt'>): Promise<ThemeCategory> => {
    return new Promise((resolve) => {
      const newCategory: ThemeCategory = {
        ...category,
        id: nextCategoryId++,
        series: [],
        createdAt: new Date().toISOString().split('T')[0]
      }
      themeCategories.push(newCategory)
      setTimeout(() => resolve(JSON.parse(JSON.stringify(newCategory))), 300)
    })
  },

  updateThemeCategory: (id: number, category: Partial<ThemeCategory>): Promise<ThemeCategory | null> => {
    return new Promise((resolve) => {
      const index = themeCategories.findIndex(c => c.id === id)
      if (index !== -1) {
        themeCategories[index] = { ...themeCategories[index], ...category }
        setTimeout(() => resolve(JSON.parse(JSON.stringify(themeCategories[index]))), 300)
      } else {
        setTimeout(() => resolve(null), 300)
      }
    })
  },

  deleteThemeCategory: (id: number): Promise<boolean> => {
    return new Promise((resolve) => {
      const index = themeCategories.findIndex(c => c.id === id)
      if (index !== -1) {
        themeCategories.splice(index, 1)
        setTimeout(() => resolve(true), 300)
      } else {
        setTimeout(() => resolve(false), 300)
      }
    })
  },

  // 题材系列管理
  addThemeSeries: (categoryId: number, series: Omit<ThemeSeries, 'id' | 'categoryId' | 'createdAt'>): Promise<ThemeSeries> => {
    return new Promise((resolve) => {
      const category = themeCategories.find(c => c.id === categoryId)
      if (category) {
        const newSeries: ThemeSeries = {
          ...series,
          id: nextSeriesId++,
          categoryId,
          createdAt: new Date().toISOString().split('T')[0]
        }
        category.series.push(newSeries)
        setTimeout(() => resolve(JSON.parse(JSON.stringify(newSeries))), 300)
      }
    }) as Promise<ThemeSeries>
  },

  updateThemeSeries: (categoryId: number, seriesId: number, series: Partial<ThemeSeries>): Promise<ThemeSeries | null> => {
    return new Promise((resolve) => {
      const category = themeCategories.find(c => c.id === categoryId)
      if (category) {
        const seriesItem = category.series.find(s => s.id === seriesId)
        if (seriesItem) {
          Object.assign(seriesItem, series)
          setTimeout(() => resolve(JSON.parse(JSON.stringify(seriesItem))), 300)
        } else {
          setTimeout(() => resolve(null), 300)
        }
      } else {
        setTimeout(() => resolve(null), 300)
      }
    })
  },

  deleteThemeSeries: (categoryId: number, seriesId: number): Promise<boolean> => {
    return new Promise((resolve) => {
      const category = themeCategories.find(c => c.id === categoryId)
      if (category) {
        const index = category.series.findIndex(s => s.id === seriesId)
        if (index !== -1) {
          category.series.splice(index, 1)
          setTimeout(() => resolve(true), 300)
        } else {
          setTimeout(() => resolve(false), 300)
        }
      } else {
        setTimeout(() => resolve(false), 300)
      }
    })
  },

  // 模板管理
  getTemplates: (): Promise<Template[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve([...templates]), 300)
    })
  },

  addTemplate: (template: Omit<Template, 'id' | 'createdAt'>): Promise<Template> => {
    return new Promise((resolve) => {
      const newTemplate: Template = {
        ...template,
        id: nextTemplateId++,
        createdAt: new Date().toISOString().split('T')[0]
      }
      templates.push(newTemplate)
      setTimeout(() => resolve(newTemplate), 300)
    })
  },

  updateTemplate: (id: number, template: Partial<Template>): Promise<Template | null> => {
    return new Promise((resolve) => {
      const index = templates.findIndex(t => t.id === id)
      if (index !== -1) {
        templates[index] = { ...templates[index], ...template }
        setTimeout(() => resolve(templates[index]), 300)
      } else {
        setTimeout(() => resolve(null), 300)
      }
    })
  },

  deleteTemplate: (id: number): Promise<boolean> => {
    return new Promise((resolve) => {
      const index = templates.findIndex(t => t.id === id)
      if (index !== -1) {
        templates.splice(index, 1)
        setTimeout(() => resolve(true), 300)
      } else {
        setTimeout(() => resolve(false), 300)
      }
    })
  },

  // 我的模板管理
  getMyTemplates: (): Promise<any[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(JSON.parse(JSON.stringify(myTemplates))), 300)
    })
  },

  addMyTemplate: (template: Omit<any, 'id' | 'createdAt'>): Promise<any> => {
    return new Promise((resolve) => {
      const newTemplate = {
        ...template,
        id: nextMyTemplateId++,
        createdAt: new Date().toISOString().split('T')[0]
      }
      myTemplates.push(newTemplate)
      setTimeout(() => resolve(JSON.parse(JSON.stringify(newTemplate))), 300)
    })
  },

  updateMyTemplate: (id: number, template: Partial<any>): Promise<any | null> => {
    return new Promise((resolve) => {
      const index = myTemplates.findIndex(t => t.id === id)
      if (index !== -1) {
        myTemplates[index] = { ...myTemplates[index], ...template }
        setTimeout(() => resolve(JSON.parse(JSON.stringify(myTemplates[index]))), 300)
      } else {
        setTimeout(() => resolve(null), 300)
      }
    })
  },

  deleteMyTemplate: (id: number): Promise<boolean> => {
    return new Promise((resolve) => {
      const index = myTemplates.findIndex(t => t.id === id)
      if (index !== -1) {
        myTemplates.splice(index, 1)
        setTimeout(() => resolve(true), 300)
      } else {
        setTimeout(() => resolve(false), 300)
      }
    })
  },

  // 剧本集管理
  getScriptSets: (): Promise<ScriptSet[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(JSON.parse(JSON.stringify(scriptSets))), 300)
    })
  },

  addScriptSet: (scriptSet: Omit<ScriptSet, 'id' | 'scripts' | 'createdAt'>, count: number): Promise<ScriptSet> => {
    return new Promise((resolve) => {
      const newScripts: Script[] = []
      for (let i = 0; i < count; i++) {
        newScripts.push({
          id: nextScriptId++,
          scriptSetId: nextScriptSetId,
          content: `${scriptSet.themeName}主题剧本${i + 1}：这是一个${scriptSet.duration}秒的剧本内容，使用${scriptSet.model}模型和${scriptSet.templateName}生成...`,
          voiceContent: i % 3 === 0 ? '' : `${scriptSet.themeName}主题口播${i + 1}：这是对应剧本的口播内容...`,
          duration: scriptSet.duration,
          createdAt: new Date().toISOString().split('T')[0]
        })
      }
      const newScriptSet: ScriptSet = {
        ...scriptSet,
        id: nextScriptSetId++,
        scripts: newScripts,
        createdAt: new Date().toISOString().split('T')[0]
      }
      scriptSets.push(newScriptSet)
      setTimeout(() => resolve(JSON.parse(JSON.stringify(newScriptSet))), 500)
    })
  },

  updateScriptSet: (id: number, scriptSet: Partial<ScriptSet>): Promise<ScriptSet | null> => {
    return new Promise((resolve) => {
      const index = scriptSets.findIndex(s => s.id === id)
      if (index !== -1) {
        scriptSets[index] = { ...scriptSets[index], ...scriptSet }
        setTimeout(() => resolve(JSON.parse(JSON.stringify(scriptSets[index]))), 300)
      } else {
        setTimeout(() => resolve(null), 300)
      }
    })
  },

  deleteScriptSet: (id: number): Promise<boolean> => {
    return new Promise((resolve) => {
      const index = scriptSets.findIndex(s => s.id === id)
      if (index !== -1) {
        scriptSets.splice(index, 1)
        setTimeout(() => resolve(true), 300)
      } else {
        setTimeout(() => resolve(false), 300)
      }
    })
  },

  // 剧本管理
  addScript: (scriptSetId: number, content: string, duration: number): Promise<Script> => {
    return new Promise((resolve) => {
      const scriptSet = scriptSets.find(s => s.id === scriptSetId)
      if (scriptSet) {
        const newScript: Script = {
          id: nextScriptId++,
          scriptSetId,
          content,
          duration,
          createdAt: new Date().toISOString().split('T')[0]
        }
        scriptSet.scripts.push(newScript)
        setTimeout(() => resolve(newScript), 300)
      }
    }) as Promise<Script>
  },

  updateScript: (scriptSetId: number, scriptId: number, content: string, duration: number): Promise<Script | null> => {
    return new Promise((resolve) => {
      const scriptSet = scriptSets.find(s => s.id === scriptSetId)
      if (scriptSet) {
        const script = scriptSet.scripts.find(s => s.id === scriptId)
        if (script) {
          script.content = content
          script.duration = duration
          setTimeout(() => resolve({ ...script }), 300)
        } else {
          setTimeout(() => resolve(null), 300)
        }
      } else {
        setTimeout(() => resolve(null), 300)
      }
    })
  },

  deleteScript: (scriptSetId: number, scriptId: number): Promise<boolean> => {
    return new Promise((resolve) => {
      const scriptSet = scriptSets.find(s => s.id === scriptSetId)
      if (scriptSet) {
        const index = scriptSet.scripts.findIndex(s => s.id === scriptId)
        if (index !== -1) {
          scriptSet.scripts.splice(index, 1)
          setTimeout(() => resolve(true), 300)
        } else {
          setTimeout(() => resolve(false), 300)
        }
      } else {
        setTimeout(() => resolve(false), 300)
      }
    })
  },

  // 生成视频
  generateVideo: (params: any): Promise<{ success: boolean; message: string }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          message: `已成功生成${params.scriptIds.length}个视频，分辨率：${params.resolution}，画面比例：${params.aspectRatio}`
        })
      }, 1000)
    })
  },

  // 图片管理
  getImageFolders: (): Promise<any[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(JSON.parse(JSON.stringify(imageFolders))), 300)
    })
  },

  addImageFolder: (name: string, parentId: number | null): Promise<any> => {
    return new Promise((resolve) => {
      const newFolder = {
        id: nextImageFolderId++,
        name,
        type: 'image',
        parentId,
        createdAt: new Date().toISOString().split('T')[0]
      }
      imageFolders.push(newFolder)
      setTimeout(() => resolve(JSON.parse(JSON.stringify(newFolder))), 300)
    })
  },

  deleteImageFolder: (id: number): Promise<boolean> => {
    return new Promise((resolve) => {
      const index = imageFolders.findIndex(f => f.id === id)
      if (index !== -1) {
        imageFolders.splice(index, 1)
        imageFiles = imageFiles.filter(f => f.folderId !== id)
        setTimeout(() => resolve(true), 300)
      } else {
        setTimeout(() => resolve(false), 300)
      }
    })
  },

  getImageFiles: (folderId?: number | null): Promise<any[]> => {
    return new Promise((resolve) => {
      let files = imageFiles
      if (folderId !== undefined) {
        files = imageFiles.filter(f => f.folderId === folderId)
      }
      setTimeout(() => resolve(JSON.parse(JSON.stringify(files))), 300)
    })
  },

  addImageFile: (file: Omit<any, 'id' | 'createdAt'>): Promise<any> => {
    return new Promise((resolve) => {
      const newFile = {
        ...file,
        id: nextImageFileId++,
        type: 'image',
        createdAt: new Date().toISOString().split('T')[0]
      }
      imageFiles.push(newFile)
      setTimeout(() => resolve(JSON.parse(JSON.stringify(newFile))), 300)
    })
  },

  deleteImageFile: (id: number): Promise<boolean> => {
    return new Promise((resolve) => {
      const index = imageFiles.findIndex(f => f.id === id)
      if (index !== -1) {
        imageFiles.splice(index, 1)
        setTimeout(() => resolve(true), 300)
      } else {
        setTimeout(() => resolve(false), 300)
      }
    })
  },

  // 音频管理
  getAudioFolders: (): Promise<any[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(JSON.parse(JSON.stringify(audioFolders))), 300)
    })
  },

  addAudioFolder: (name: string, parentId: number | null): Promise<any> => {
    return new Promise((resolve) => {
      const newFolder = {
        id: nextAudioFolderId++,
        name,
        type: 'audio',
        parentId,
        createdAt: new Date().toISOString().split('T')[0]
      }
      audioFolders.push(newFolder)
      setTimeout(() => resolve(JSON.parse(JSON.stringify(newFolder))), 300)
    })
  },

  deleteAudioFolder: (id: number): Promise<boolean> => {
    return new Promise((resolve) => {
      const index = audioFolders.findIndex(f => f.id === id)
      if (index !== -1) {
        audioFolders.splice(index, 1)
        audioFiles = audioFiles.filter(f => f.folderId !== id)
        setTimeout(() => resolve(true), 300)
      } else {
        setTimeout(() => resolve(false), 300)
      }
    })
  },

  getAudioFiles: (folderId?: number | null): Promise<any[]> => {
    return new Promise((resolve) => {
      let files = audioFiles
      if (folderId !== undefined) {
        files = audioFiles.filter(f => f.folderId === folderId)
      }
      setTimeout(() => resolve(JSON.parse(JSON.stringify(files))), 300)
    })
  },

  addAudioFile: (file: Omit<any, 'id' | 'createdAt'>): Promise<any> => {
    return new Promise((resolve) => {
      const newFile = {
        ...file,
        id: nextAudioFileId++,
        type: 'audio',
        createdAt: new Date().toISOString().split('T')[0]
      }
      audioFiles.push(newFile)
      setTimeout(() => resolve(JSON.parse(JSON.stringify(newFile))), 300)
    })
  },

  deleteAudioFile: (id: number): Promise<boolean> => {
    return new Promise((resolve) => {
      const index = audioFiles.findIndex(f => f.id === id)
      if (index !== -1) {
        audioFiles.splice(index, 1)
        setTimeout(() => resolve(true), 300)
      } else {
        setTimeout(() => resolve(false), 300)
      }
    })
  },

  // 视频管理
  getVideoFolders: (): Promise<any[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(JSON.parse(JSON.stringify(videoFolders))), 300)
    })
  },

  addVideoFolder: (name: string, parentId: number | null): Promise<any> => {
    return new Promise((resolve) => {
      const newFolder = {
        id: nextVideoFolderId++,
        name,
        type: 'video',
        parentId,
        createdAt: new Date().toISOString().split('T')[0]
      }
      videoFolders.push(newFolder)
      setTimeout(() => resolve(JSON.parse(JSON.stringify(newFolder))), 300)
    })
  },

  deleteVideoFolder: (id: number): Promise<boolean> => {
    return new Promise((resolve) => {
      const index = videoFolders.findIndex(f => f.id === id)
      if (index !== -1) {
        videoFolders.splice(index, 1)
        videoFiles = videoFiles.filter(f => f.folderId !== id)
        setTimeout(() => resolve(true), 300)
      } else {
        setTimeout(() => resolve(false), 300)
      }
    })
  },

  getVideoFiles: (folderId?: number | null): Promise<any[]> => {
    return new Promise((resolve) => {
      let files = videoFiles
      if (folderId !== undefined) {
        files = videoFiles.filter(f => f.folderId === folderId)
      }
      setTimeout(() => resolve(JSON.parse(JSON.stringify(files))), 300)
    })
  },

  addVideoFile: (file: Omit<any, 'id' | 'createdAt'>): Promise<any> => {
    return new Promise((resolve) => {
      const newFile = {
        ...file,
        id: nextVideoFileId++,
        type: 'video',
        createdAt: new Date().toISOString().split('T')[0]
      }
      videoFiles.push(newFile)
      setTimeout(() => resolve(JSON.parse(JSON.stringify(newFile))), 300)
    })
  },

  deleteVideoFile: (id: number): Promise<boolean> => {
    return new Promise((resolve) => {
      const index = videoFiles.findIndex(f => f.id === id)
      if (index !== -1) {
        videoFiles.splice(index, 1)
        setTimeout(() => resolve(true), 300)
      } else {
        setTimeout(() => resolve(false), 300)
      }
    })
  }
}
