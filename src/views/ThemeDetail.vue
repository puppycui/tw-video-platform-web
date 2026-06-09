<template>
  <div class="theme-detail-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <div class="header-left">
            <el-button type="text" @click="handleBack">
              <el-icon><ArrowLeft /></el-icon>
              返回
            </el-button>
            <span class="title">题材详情 - {{ category?.name }}</span>
          </div>
          <el-button type="primary" @click="handleAdd">
            <el-icon><Plus /></el-icon>
            新增系列
          </el-button>
        </div>
      </template>

      <el-table :data="seriesList" border stripe>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="seriesName" label="系列名称" width="260" />
        <el-table-column prop="theme" label="主题" min-width="200" show-overflow-tooltip />
        <el-table-column prop="videoStructure" label="视频结构" min-width="250" show-overflow-tooltip />
        <el-table-column prop="quantity" label="数量" width="100" />
        <el-table-column prop="duration" label="时长(秒)" width="100" />
        <el-table-column prop="estimatedNodes" label="预估节点" min-width="180" show-overflow-tooltip>
          <template #default="{ row }">
            <div class="estimated-nodes">
              {{ row.estimatedNodes || '-' }}
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="创建时间" width="180" />
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" @click="handleEdit(row)">
              编辑
            </el-button>
            <el-button type="danger" size="small" @click="handleDelete(row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <el-empty v-if="seriesList.length === 0" description="暂无系列数据" />
    </el-card>

    <!-- 新增/编辑系列对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑系列' : '新增系列'"
      width="700px"
      :close-on-click-modal="false"
    >
      <el-form label-width="100px">
        <el-form-item label="系列名称">
          <el-input v-model="form.seriesName" placeholder="如：A系列：多国语言祝福接力" />
        </el-form-item>
        <el-form-item label="主题">
          <el-input
            v-model="form.theme"
            type="textarea"
            :rows="2"
            placeholder="请输入主题"
          />
        </el-form-item>
        <el-form-item label="视频结构">
          <el-input
            v-model="form.videoStructure"
            type="textarea"
            :rows="3"
            placeholder="请输入视频结构描述"
          />
        </el-form-item>
        <el-form-item label="数量">
          <el-slider v-model="form.quantity" :min="1" :max="6000" :step="1" show-input />
        </el-form-item>
        <el-form-item label="时长(秒)">
          <el-slider v-model="form.duration" :min="3" :max="180" :step="1" show-input />
        </el-form-item>
        <el-form-item label="预估节点">
          <el-input
            v-model="form.estimatedNodes"
            type="textarea"
            :rows="3"
            placeholder="每行一个节点，如：6.5视频模板定稿对接配置"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="loading" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { ArrowLeft, Plus } from '@element-plus/icons-vue'
import type { ThemeCategory, ThemeSeries } from '@/types'
import { mockApi } from '@/mock'

const route = useRoute()
const router = useRouter()

const categoryId = Number(route.params.id)
const category = ref<ThemeCategory | null>(null)
const seriesList = ref<ThemeSeries[]>([])
const dialogVisible = ref(false)
const isEdit = ref(false)
const loading = ref(false)
const currentSeriesId = ref<number | null>(null)

const form = reactive({
  seriesName: '',
  theme: '',
  videoStructure: '',
  quantity: 1,
  duration: 10,
  estimatedNodes: ''
})

const loadData = async () => {
  const categories = await mockApi.getThemeCategories()
  const found = categories.find(c => c.id === categoryId)
  if (found) {
    category.value = found
    seriesList.value = found.series || []
  }
}

const handleBack = () => {
  router.push('/theme')
}

const handleAdd = () => {
  isEdit.value = false
  currentSeriesId.value = null
  form.seriesName = ''
  form.theme = ''
  form.videoStructure = ''
  form.quantity = 1
  form.duration = 10
  form.estimatedNodes = ''
  dialogVisible.value = true
}

const handleEdit = (row: ThemeSeries) => {
  isEdit.value = true
  currentSeriesId.value = row.id
  form.seriesName = row.seriesName
  form.theme = row.theme
  form.videoStructure = row.videoStructure
  form.quantity = 1
  form.duration = 10
  form.estimatedNodes = row.estimatedNodes
  dialogVisible.value = true
}

const handleDelete = (row: ThemeSeries) => {
  ElMessageBox.confirm(
    `确定要删除系列「${row.seriesName}」吗？`,
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(async () => {
    const success = await mockApi.deleteThemeSeries(categoryId, row.id)
    if (success) {
      ElMessage.success('删除成功')
      loadData()
    }
  }).catch(() => {})
}

const handleSubmit = async () => {
  if (!form.seriesName || !form.seriesName.trim()) {
    ElMessage.warning('请输入系列名称')
    return
  }

  loading.value = true
  try {
    if (isEdit.value && currentSeriesId.value) {
      await mockApi.updateThemeSeries(categoryId, currentSeriesId.value, form)
      ElMessage.success('编辑成功')
    } else {
      await mockApi.addThemeSeries(categoryId, form)
      ElMessage.success('新增成功')
    }
    dialogVisible.value = false
    loadData()
  } catch (error) {
    ElMessage.error('操作失败')
  } finally {
    loading.value = false
  }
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

.header-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.title {
  font-size: 16px;
  font-weight: 600;
}

.estimated-nodes {
  white-space: pre-wrap;
  line-height: 1.5;
}
</style>
