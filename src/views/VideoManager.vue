<template>
  <div class="media-manager-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>视频管理</span>
          <el-button-group>
            <el-button type="primary" size="small" @click="handleCreateFolder">
              <el-icon><Folder /></el-icon>
              新建文件夹
            </el-button>
            <el-button type="success" size="small" @click="handleUpload">
              <el-icon><Upload /></el-icon>
              上传视频
            </el-button>
          </el-button-group>
        </div>
      </template>

      <!-- 当前路径 -->
      <div class="path-bar">
        <el-breadcrumb separator="/">
          <el-breadcrumb-item @click="currentFolderId = null">根目录</el-breadcrumb-item>
          <el-breadcrumb-item v-for="folder in pathFolders" :key="folder.id" @click="currentFolderId = folder.id">
            {{ folder.name }}
          </el-breadcrumb-item>
        </el-breadcrumb>
      </div>

      <!-- 文件列表 -->
      <div class="file-list">
        <!-- 返回上级 -->
        <div v-if="currentFolderId" class="file-item folder-item" @click="goParent">
          <div class="file-icon-wrapper folder-wrapper">
            <div class="file-icon-bg folder-bg"></div>
            <el-icon size="28" class="file-icon-inner folder-icon"><FolderOpened /></el-icon>
          </div>
          <div class="file-info">
            <span class="file-name">..</span>
            <span class="file-meta">返回上级</span>
          </div>
        </div>

        <!-- 文件夹列表 -->
        <div
          v-for="folder in currentFolders"
          :key="folder.id"
          class="file-item folder-item"
          @click="openFolder(folder)"
        >
          <div class="file-icon-wrapper folder-wrapper">
            <div class="file-icon-bg folder-bg"></div>
            <el-icon size="28" class="file-icon-inner folder-icon"><Folder /></el-icon>
          </div>
          <div class="file-info">
            <span class="file-name">{{ folder.name }}</span>
            <span class="file-meta">{{ folder.createdAt }}</span>
          </div>
          <div class="file-actions">
            <el-button size="small" @click.stop="handleDeleteFolder(folder)">删除</el-button>
          </div>
        </div>

        <!-- 文件列表 -->
        <div
          v-for="file in currentFiles"
          :key="file.id"
          class="file-item file-item-type"
        >
          <div class="file-icon-wrapper video-wrapper">
            <div class="file-icon-bg video-bg"></div>
            <el-icon size="24" class="file-icon-inner video-icon"><VideoPlay /></el-icon>
          </div>
          <div class="file-info">
            <span class="file-name">{{ file.name }}</span>
            <span class="file-meta">{{ formatSize(file.size) }} · {{ file.createdAt }}</span>
          </div>
          <div class="file-actions">
            <el-button size="small" @click="handlePreview(file)">播放</el-button>
            <el-button size="small" type="danger" @click="handleDeleteFile(file)">删除</el-button>
          </div>
        </div>

        <!-- 空状态 -->
        <div v-if="!currentFolders.length && !currentFiles.length && !currentFolderId" class="empty-state">
          <el-empty description="暂无视频文件" />
        </div>
        <div v-if="!currentFolders.length && !currentFiles.length && currentFolderId" class="empty-state">
          <el-empty description="该文件夹为空" />
        </div>
      </div>
    </el-card>

    <!-- 新建文件夹弹窗 -->
    <el-dialog v-model="folderDialogVisible" title="新建文件夹" width="400px">
      <el-form :model="folderForm">
        <el-form-item label="文件夹名称" prop="name">
          <el-input v-model="folderForm.name" placeholder="请输入文件夹名称" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="folderDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleCreateFolderConfirm">确定</el-button>
      </template>
    </el-dialog>

    <!-- 上传弹窗 -->
    <el-dialog v-model="uploadDialogVisible" title="上传视频" width="500px">
      <el-upload
        class="upload-demo"
        drag
        action=""
        :auto-upload="false"
        :file-list="uploadFileList"
        :before-upload="handleBeforeUpload"
        accept="video/*"
      >
        <el-icon class="el-icon--upload" size="48"><Upload /></el-icon>
        <div class="el-upload__text">点击或拖拽文件到此处上传</div>
        <div class="el-upload__tip">支持 MP4、AVI、MOV 等格式</div>
      </el-upload>
      <template #footer>
        <el-button @click="uploadDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleUploadConfirm">上传</el-button>
      </template>
    </el-dialog>

    <!-- 播放弹窗 -->
    <el-dialog v-model="previewDialogVisible" :title="previewFile?.name" width="600px">
      <div class="preview-content">
        <el-video v-if="previewFile" :src="previewFile.url" controls class="preview-video" />
        <div v-if="!previewFile?.url" class="no-video">
          <el-icon size="64" color="#999"><VideoPlay /></el-icon>
          <p style="color: #999; margin-top: 10px;">暂无视频预览</p>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox, type UploadFile, type UploadRawFile } from 'element-plus'
import { Folder, FolderOpened, Upload, VideoPlay } from '@element-plus/icons-vue'
import { mockApi } from '@/mock'

const folders = ref<any[]>([])
const files = ref<any[]>([])
const currentFolderId = ref<number | null>(null)
const folderDialogVisible = ref(false)
const uploadDialogVisible = ref(false)
const previewDialogVisible = ref(false)
const previewFile = ref<any>(null)
const uploadFileList = ref<UploadFile[]>([])

const folderForm = reactive({
  name: ''
})

const currentFolders = computed(() => {
  return folders.value.filter(f => f.parentId === currentFolderId.value)
})

const currentFiles = computed(() => {
  return files.value.filter(f => f.folderId === currentFolderId.value)
})

const pathFolders = computed(() => {
  const path: any[] = []
  let currentId = currentFolderId.value
  while (currentId) {
    const folder = folders.value.find(f => f.id === currentId)
    if (folder) {
      path.unshift(folder)
      currentId = folder.parentId
    } else {
      break
    }
  }
  return path
})

const loadData = async () => {
  folders.value = await mockApi.getVideoFolders()
  files.value = await mockApi.getVideoFiles()
}

const formatSize = (size: number) => {
  if (size < 1024) return size + ' B'
  if (size < 1024 * 1024) return (size / 1024).toFixed(1) + ' KB'
  if (size < 1024 * 1024 * 1024) return (size / (1024 * 1024)).toFixed(1) + ' MB'
  return (size / (1024 * 1024 * 1024)).toFixed(1) + ' GB'
}

const openFolder = (folder: any) => {
  currentFolderId.value = folder.id
}

const goParent = () => {
  const parent = pathFolders.value[pathFolders.value.length - 2]
  currentFolderId.value = parent?.id || null
}

const handleCreateFolder = () => {
  folderForm.name = ''
  folderDialogVisible.value = true
}

const handleCreateFolderConfirm = async () => {
  if (!folderForm.name.trim()) {
    ElMessage.warning('请输入文件夹名称')
    return
  }
  await mockApi.addVideoFolder(folderForm.name, currentFolderId.value)
  ElMessage.success('创建成功')
  folderDialogVisible.value = false
  loadData()
}

const handleDeleteFolder = async (folder: any) => {
  ElMessageBox.confirm(
    `确定删除文件夹「${folder.name}」吗？`,
    '提示',
    { type: 'warning' }
  ).then(async () => {
    const success = await mockApi.deleteVideoFolder(folder.id)
    if (success) {
      ElMessage.success('删除成功')
      loadData()
    }
  }).catch(() => {})
}

const handleUpload = () => {
  uploadFileList.value = []
  uploadDialogVisible.value = true
}

const handleBeforeUpload = (file: UploadRawFile) => {
  uploadFileList.value.push({
    name: file.name,
    size: file.size,
    raw: file,
    status: 'ready'
  } as UploadFile)
  return false
}

const handleUploadConfirm = async () => {
  for (const uploadFile of uploadFileList.value) {
    await mockApi.addVideoFile({
      name: uploadFile.name,
      size: uploadFile.size,
      folderId: currentFolderId.value
    })
  }
  ElMessage.success('上传成功')
  uploadDialogVisible.value = false
  uploadFileList.value = []
  loadData()
}

const handlePreview = (file: any) => {
  previewFile.value = file
  previewDialogVisible.value = true
}

const handleDeleteFile = async (file: any) => {
  ElMessageBox.confirm(
    `确定删除文件「${file.name}」吗？`,
    '提示',
    { type: 'warning' }
  ).then(async () => {
    const success = await mockApi.deleteVideoFile(file.id)
    if (success) {
      ElMessage.success('删除成功')
      loadData()
    }
  }).catch(() => {})
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.path-bar {
  margin-bottom: 20px;
  padding: 10px 15px;
  background: #f5f5f5;
  border-radius: 4px;
}

.file-list {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.file-item {
  width: 180px;
  padding: 16px;
  background: #ffffff;
  border: 1px solid #f0f0f0;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.25s ease;
  position: relative;
}

.file-item:hover {
  border-color: #e8e8e8;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
  transform: translateY(-2px);
}

.file-icon-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  margin: 0 auto 12px;
  border-radius: 12px;
  position: relative;
}

.file-icon-bg {
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 12px;
  transition: all 0.25s ease;
}

.file-icon-inner {
  position: relative;
  z-index: 1;
  transition: all 0.25s ease;
}

/* 文件夹样式 - 淡粉色 */
.folder-wrapper {
  background: linear-gradient(145deg, #fdf2f8, #fce7f3);
}

.folder-bg {
  background: linear-gradient(135deg, #f472b6 0%, #ec4899 100%);
  box-shadow: 0 4px 12px rgba(244, 114, 182, 0.25);
}

.folder-icon {
  color: #ffffff;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
}

.file-item:hover .folder-bg {
  background: linear-gradient(135deg, #f9a8d4 0%, #f472b6 100%);
  box-shadow: 0 6px 16px rgba(244, 114, 182, 0.35);
}

/* 视频文件样式 - 淡粉色系 */
.video-wrapper {
  background: linear-gradient(145deg, #fdf2f8, #fce7f3);
}

.video-bg {
  background: linear-gradient(135deg, #c084fc 0%, #a855f7 100%);
  box-shadow: 0 4px 12px rgba(168, 85, 247, 0.25);
}

.video-icon {
  color: #ffffff;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
}

.file-item:hover .video-bg {
  background: linear-gradient(135deg, #d8b4fe 0%, #c084fc 100%);
  box-shadow: 0 6px 16px rgba(168, 85, 247, 0.35);
}

.file-info {
  text-align: center;
}

.file-name {
  display: block;
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.file-meta {
  display: block;
  font-size: 12px;
  color: #999;
}

.file-actions {
  position: absolute;
  top: 8px;
  right: 8px;
  opacity: 0;
  transition: opacity 0.2s;
}

.file-item:hover .file-actions {
  opacity: 1;
}

.empty-state {
  width: 100%;
  padding: 40px;
}

.preview-content {
  text-align: center;
  padding: 20px;
}

.preview-video {
  width: 100%;
  max-height: 400px;
}

.no-video {
  padding: 40px;
}
</style>
