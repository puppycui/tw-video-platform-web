<template>
  <div class="media-manager-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>图片管理</span>
          <el-button-group>
            <el-button type="primary" size="small" @click="handleCreateFolder">
              <el-icon><Folder /></el-icon>
              新建文件夹
            </el-button>
            <el-button type="success" size="small" @click="handleUpload">
              <el-icon><Upload /></el-icon>
              上传图片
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
          <div class="file-icon-wrapper image-wrapper">
            <div class="file-icon-bg image-bg"></div>
            <el-icon size="24" class="file-icon-inner image-icon"><Picture /></el-icon>
          </div>
          <div class="file-info">
            <span class="file-name">{{ file.name }}</span>
            <span class="file-meta">{{ formatSize(file.size) }} · {{ file.createdAt }}</span>
          </div>
          <div class="file-actions">
            <el-button size="small" @click="handlePreview(file)">预览</el-button>
            <el-button size="small" type="danger" @click="handleDeleteFile(file)">删除</el-button>
          </div>
        </div>

        <!-- 空状态 -->
        <div v-if="!currentFolders.length && !currentFiles.length && !currentFolderId" class="empty-state">
          <el-empty description="暂无图片文件" />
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
    <el-dialog v-model="uploadDialogVisible" title="上传图片" width="500px">
      <el-upload
        class="upload-demo"
        drag
        action=""
        :auto-upload="false"
        :file-list="uploadFileList"
        :before-upload="handleBeforeUpload"
        accept="image/*"
      >
        <el-icon class="el-icon--upload" size="48"><Upload /></el-icon>
        <div class="el-upload__text">点击或拖拽文件到此处上传</div>
        <div class="el-upload__tip">支持 JPG、PNG、GIF 等格式</div>
      </el-upload>
      <template #footer>
        <el-button @click="uploadDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleUploadConfirm">上传</el-button>
      </template>
    </el-dialog>

    <!-- 预览弹窗 -->
    <el-dialog v-model="previewDialogVisible" :title="previewFile?.name" width="600px">
      <div class="preview-content">
        <img v-if="previewFile" :src="previewFile.url || 'https://picsum.photos/600/400'" alt="预览图片" class="preview-image" />
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox, type UploadFile, type UploadRawFile } from 'element-plus'
import { Folder, FolderOpened, Upload, Picture } from '@element-plus/icons-vue'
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
  folders.value = await mockApi.getImageFolders()
  files.value = await mockApi.getImageFiles()
}

const formatSize = (size: number) => {
  if (size < 1024) return size + ' B'
  if (size < 1024 * 1024) return (size / 1024).toFixed(1) + ' KB'
  return (size / (1024 * 1024)).toFixed(1) + ' MB'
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
  await mockApi.addImageFolder(folderForm.name, currentFolderId.value)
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
    const success = await mockApi.deleteImageFolder(folder.id)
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
    await mockApi.addImageFile({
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
    const success = await mockApi.deleteImageFile(file.id)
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

/* 文件夹样式 */
.folder-wrapper {
  background: linear-gradient(145deg, #fff7ed, #ffedd5);
}

.folder-bg {
  background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
  box-shadow: 0 4px 12px rgba(249, 115, 22, 0.25);
}

.folder-icon {
  color: #ffffff;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
}

.file-item:hover .folder-bg {
  background: linear-gradient(135deg, #fb923c 0%, #f97316 100%);
  box-shadow: 0 6px 16px rgba(249, 115, 22, 0.35);
}

/* 图片文件样式 */
.image-wrapper {
  background: linear-gradient(145deg, #eff6ff, #dbeafe);
}

.image-bg {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.25);
}

.image-icon {
  color: #ffffff;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
}

.file-item:hover .image-bg {
  background: linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%);
  box-shadow: 0 6px 16px rgba(59, 130, 246, 0.35);
}

.file-info {
  text-align: center;
}

.file-name {
  display: block;
  font-size: 13px;
  font-weight: 500;
  margin-bottom: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: #333;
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
  transition: opacity 0.25s ease;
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
}

.preview-image {
  max-width: 100%;
  max-height: 500px;
  border-radius: 8px;
}
</style>
