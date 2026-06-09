// 素材文件类型
export interface MediaFile {
  id: number
  name: string
  type: 'image' | 'audio' | 'video'
  size: number
  url: string
  folderId: number | null
  createdAt: string
}

// 素材文件夹类型
export interface MediaFolder {
  id: number
  name: string
  type: 'image' | 'audio' | 'video'
  parentId: number | null
  createdAt: string
}

// 题材系列类型
export interface ThemeSeries {
  id: number
  categoryId: number
  seriesName: string      // 系列名称
  theme: string           // 主题
  videoStructure: string  // 视频结构
  quantity: number        // 数量
  duration: number        // 时长（秒）
  estimatedNodes: string  // 预估节点
  createdAt: string
}

// 题材分类类型（父级）
export interface ThemeCategory {
  id: number
  name: string            // 题材名称（父亲节、儿童节、好人好事、季会等）
  series: ThemeSeries[]   // 系列列表
  createdAt: string
}

// 模板类型
export interface Template {
  id: number
  name: string
  content: string
  createdAt: string
}

// 我的模板类型
export interface MyTemplate {
  id: number
  systemTemplateName: string
  name: string
  content: string
  createdAt: string
}

// 剧本类型
export interface Script {
  id: number
  scriptSetId: number
  content: string
  voiceContent: string
  duration: number
  createdAt: string
}

// 剧本集类型
export interface ScriptSet {
  id: number
  name: string
  themeId: number
  themeName: string
  model: string
  templateId: number
  templateName: string
  duration: number
  scripts: Script[]
  createdAt: string
}

// 视频生成参数
export interface VideoGenerateParams {
  scriptSetId: number
  scriptIds: number[]
  duration: number
  aspectRatio: string
  resolution: string
  model: string
}

// 用户类型
export interface User {
  username: string
  token: string
}
