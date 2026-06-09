<template>
  <div class="script-generate-page">
    <el-card>
      <template #header>
        <span>剧本集生成</span>
      </template>

      <el-form
        ref="formRef"
        :model="form"
        label-width="120px"
        class="generate-form"
      >
        <el-form-item label="选择题材" required>
          <el-space>
            <el-select
              v-model="form.categoryId"
              placeholder="请选择题材分类"
              style="width: 250px"
              @change="handleCategoryChange"
            >
              <el-option
                v-for="category in categories"
                :key="category.id"
                :label="category.name"
                :value="category.id"
              />
            </el-select>
            <el-select
              v-model="form.seriesId"
              placeholder="请选择系列"
              style="width: 400px"
              @change="handleSeriesChange"
            >
              <el-option
                v-for="series in currentSeriesList"
                :key="series.id"
                :label="series.seriesName"
                :value="series.id"
              />
            </el-select>
          </el-space>
        </el-form-item>

        <!-- 系列详情表格 -->
        <el-form-item v-if="selectedSeries" label="">
          <el-table :data="[selectedSeries]" border size="small" style="width: 100%">
            <el-table-column prop="seriesName" label="系列名称" width="260" />
            <el-table-column prop="theme" label="主题" min-width="250" show-overflow-tooltip />
            <el-table-column prop="videoStructure" label="视频结构" min-width="350" show-overflow-tooltip />
            <el-table-column prop="quantity" label="数量" width="120" />
            <el-table-column prop="estimatedNodes" label="预估节点" min-width="220" show-overflow-tooltip>
              <template #default="{ row }">
                <div class="estimated-nodes">{{ row.estimatedNodes || '-' }}</div>
              </template>
            </el-table-column>
          </el-table>
        </el-form-item>

        <el-form-item label="模板与模型" required>
          <el-space>
            <el-select
              v-model="form.templateId"
              placeholder="请选择我的剧本模板"
              style="width: 350px"
              @change="handleTemplateChange"
            >
              <el-option
                v-for="template in myTemplates"
                :key="template.id"
                :label="template.name"
                :value="template.id"
              />
            </el-select>
            <el-select
              v-model="form.model"
              placeholder="请选择模型"
              style="width: 250px"
            >
              <el-option
                v-for="model in models"
                :key="model"
                :label="model"
                :value="model"
              />
            </el-select>
          </el-space>
        </el-form-item>

        <!-- 模板详情表格 -->
        <el-form-item v-if="selectedTemplate" label="">
          <el-table :data="[selectedTemplate]" border size="small" style="width: 100%">
            <el-table-column prop="systemTemplateName" label="系统模板名称" width="200" />
            <el-table-column prop="name" label="我的模板名称" width="260" />
            <el-table-column prop="content" label="模板内容" min-width="600" show-overflow-tooltip />
          </el-table>
        </el-form-item>

        <el-form-item label="生成数量" required>
          <div>
            <el-slider v-model="form.count" :min="1" :max="5000" :step="1" show-input style="width: 400px" />
            <el-text v-if="selectedSeries" type="info" style="margin-left: 10px;">
              (系列预设：{{ selectedSeries.quantity }})
            </el-text>
          </div>
        </el-form-item>
        
        <el-form-item label="时长(秒)" required>
          <div>
            <el-slider v-model="form.duration" :min="3" :max="180" :step="1" show-input style="width: 400px" />
            <el-text v-if="selectedSeries" type="info" style="margin-left: 10px;">
              (系列预设：{{ selectedSeries.duration }})
            </el-text>
          </div>
        </el-form-item>

        <el-form-item>
          <el-button
            type="primary"
            size="large"
            :loading="loading"
            :disabled="!canGenerate"
            @click="showGenerateConfirmDialog"
          >
            <el-icon><MagicStick /></el-icon>
            生成剧本
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 生成确认弹窗 -->
    <el-dialog
      v-model="generateDialogVisible"
      title="生成确认"
      width="400px"
      :close-on-click-modal="false"
    >
      <div class="generate-options">
        <el-checkbox v-model="generateOptions.generateScript" size="large">
          生成剧本
        </el-checkbox>
        <el-checkbox v-model="generateOptions.generateVoice" size="large">
          生成口播
        </el-checkbox>
      </div>
      <template #footer>
        <el-button @click="generateDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleGenerate">确定</el-button>
      </template>
    </el-dialog>

    <!-- 生成结果 -->
    <el-card v-if="generatedResult" class="result-card">
      <template #header>
        <span>生成结果</span>
      </template>
      <el-alert
        title="剧本生成成功"
        type="success"
        :closable="false"
        show-icon
      >
        <template #default>
          <p>剧本集名称：{{ generatedResult.name }}</p>
          <p>生成数量：{{ generatedResult.count }} 个</p>
          <p>模型：{{ generatedResult.model }}</p>
          <p>模板：{{ generatedResult.templateName }}</p>
          <p>时长：{{ generatedResult.duration }}秒</p>
        </template>
      </el-alert>
      <div class="result-buttons">
        <el-button type="primary" @click="goToScriptSet">查看剧本集</el-button>
        <el-button @click="generatedResult = null">关闭</el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { MagicStick } from '@element-plus/icons-vue'
import type { ThemeCategory, MyTemplate } from '@/types'
import { mockApi, models } from '@/mock'

const router = useRouter()
const categories = ref<ThemeCategory[]>([])
const myTemplates = ref<MyTemplate[]>([])
const loading = ref(false)
const generatedResult = ref<any>(null)
const generateDialogVisible = ref(false)

const generateOptions = reactive({
  generateScript: true,
  generateVoice: true
})

const showGenerateConfirmDialog = () => {
  generateDialogVisible.value = true
}

const form = reactive({
  categoryId: null as number | null,
  seriesId: null as number | null,
  model: '',
  templateId: null as number | null,
  duration: 10,
  count: 1
})

const currentSeriesList = computed(() => {
  if (!form.categoryId) return []
  const category = categories.value.find(c => c.id === form.categoryId)
  return category?.series || []
})

const selectedSeries = computed(() => {
  if (!form.seriesId) return null
  return currentSeriesList.value.find(s => s.id === form.seriesId)
})

const selectedTemplate = computed(() => {
  if (!form.templateId) return null
  return myTemplates.value.find(t => t.id === form.templateId)
})

const canGenerate = computed(() => {
  return form.categoryId && form.seriesId && form.model && form.templateId && form.duration && form.count
})

const loadData = async () => {
  categories.value = await mockApi.getThemeCategories()
  myTemplates.value = await mockApi.getMyTemplates()
}

const handleCategoryChange = () => {
  form.seriesId = null
}

const handleSeriesChange = () => {
  // 选择系列后保持生成数量为1，系列预设仅作为参考提示
}

const handleTemplateChange = () => {
  // 选择模板后的处理
}

const handleGenerate = async () => {
  if (!form.categoryId) {
    ElMessage.warning('请选择题材')
    return
  }
  if (!form.seriesId) {
    ElMessage.warning('请选择系列')
    return
  }
  if (!form.model) {
    ElMessage.warning('请选择模型')
    return
  }
  if (!form.templateId) {
    ElMessage.warning('请选择模板')
    return
  }

  // 关闭确认弹窗
  generateDialogVisible.value = false
  
  loading.value = true
  try {
    const category = categories.value.find(c => c.id === form.categoryId)
    const series = currentSeriesList.value.find(s => s.id === form.seriesId)
    const template = myTemplates.value.find(t => t.id === form.templateId)
    
    const scriptSetName = `${category?.name} - ${series?.seriesName}`
    
    await mockApi.addScriptSet({
      name: scriptSetName,
      themeId: form.categoryId,
      themeName: scriptSetName,
      model: form.model,
      templateId: form.templateId,
      templateName: template?.name || '',
      duration: form.duration
    }, form.count)

    generatedResult.value = {
      name: scriptSetName,
      count: form.count,
      model: form.model,
      templateName: template?.name || '',
      duration: form.duration
    }
    ElMessage.success('剧本生成成功')
  } catch (error) {
    ElMessage.error('生成失败，请重试')
  } finally {
    loading.value = false
  }
}

const goToScriptSet = () => {
  router.push('/script-set')
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.generate-form {
  max-width: 1200px;
}

.estimated-nodes {
  white-space: pre-wrap;
  line-height: 1.5;
}

.tip {
  margin-left: 15px;
}

.result-card {
  margin-top: 20px;
}

.result-buttons {
  margin-top: 20px;
  display: flex;
  gap: 10px;
}
</style>
