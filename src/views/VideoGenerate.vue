<template>
  <div class="video-generate-page">
    <el-card>
      <template #header>
        <span>视频生成</span>
      </template>

      <el-form
        ref="formRef"
        :model="form"
        label-width="120px"
        class="generate-form"
      >
        <el-form-item label="选择剧本集" required>
          <el-select
            v-model="form.scriptSetId"
            placeholder="请选择剧本集"
            style="width: 100%"
            @change="handleScriptSetChange"
          >
            <el-option
              v-for="set in scriptSets"
              :key="set.id"
              :label="`${set.name} (${set.scripts.length}个剧本)`"
              :value="set.id"
            />
          </el-select>
        </el-form-item>

        <div v-if="currentScriptSet" class="script-selection">
          <div class="selection-header">
            <span>选择剧本（已选 {{ selectedScripts.length }} 个）</span>
            <div class="selection-actions">
              <el-checkbox
                v-model="selectAll"
                :indeterminate="isIndeterminate"
                @change="handleSelectAll"
              >
                全选当前剧本集所有剧本
              </el-checkbox>
            </div>
          </div>

          <el-table
            ref="tableRef"
            :data="currentScriptSet.scripts"
            border
            stripe
            max-height="300"
            @selection-change="handleSelectionChange"
          >
            <el-table-column type="selection" width="55" />
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="content" label="剧本内容" show-overflow-tooltip />
            <el-table-column prop="voiceContent" label="口播内容" show-overflow-tooltip />
            <el-table-column prop="duration" label="时长(秒)" width="100" />
            <el-table-column label="操作" width="120">
              <template #default="{ row }">
                <el-button type="success" size="small" @click="handlePlayVoice(row)">播放</el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>

        <el-divider />

        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="画面比例" required>
              <el-select v-model="form.aspectRatio" placeholder="请选择" style="width: 100%">
                <el-option
                  v-for="ratio in aspectRatios"
                  :key="ratio.value"
                  :label="ratio.label"
                  :value="ratio.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="分辨率" required>
              <el-select v-model="form.resolution" placeholder="请选择" style="width: 100%">
                <el-option
                  v-for="res in resolutions"
                  :key="res"
                  :label="res"
                  :value="res"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item label="选择模型" required>
          <el-select v-model="form.model" placeholder="请选择模型" style="width: 300px">
            <el-option
              v-for="model in models"
              :key="model"
              :label="model"
              :value="model"
            />
          </el-select>
        </el-form-item>

        <el-form-item>
          <el-button
            type="primary"
            size="large"
            :loading="loading"
            :disabled="!canGenerate"
            @click="handleGenerate"
          >
            <el-icon><VideoPlay /></el-icon>
            生成视频
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 生成结果对话框 -->
    <el-dialog
      v-model="resultDialogVisible"
      title="生成结果"
      width="500px"
    >
      <el-result
        icon="success"
        title="视频生成成功"
        :sub-title="resultMessage"
      >
        <template #extra>
          <el-button type="primary" @click="resultDialogVisible = false">
            确定
          </el-button>
        </template>
      </el-result>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted, nextTick } from 'vue'
import { ElMessage } from 'element-plus'
import { VideoPlay } from '@element-plus/icons-vue'
import type { ScriptSet, Script } from '@/types'
import { mockApi, models, aspectRatios, resolutions } from '@/mock'

const scriptSets = ref<ScriptSet[]>([])
const tableRef = ref()
const loading = ref(false)
const resultDialogVisible = ref(false)
const resultMessage = ref('')
const selectAll = ref(false)
const isIndeterminate = ref(false)

const form = reactive({
  scriptSetId: null as number | null,
  duration: 10,
  aspectRatio: '16:9',
  resolution: '1080p',
  model: 'GPT-4'
})

const selectedScripts = ref<Script[]>([])

const currentScriptSet = computed(() => {
  if (!form.scriptSetId) return null
  return scriptSets.value.find(s => s.id === form.scriptSetId)
})

const canGenerate = computed(() => {
  return form.scriptSetId && selectedScripts.value.length > 0 && form.aspectRatio && form.resolution && form.model
})

const loadScriptSets = async () => {
  scriptSets.value = await mockApi.getScriptSets()
}

const handleScriptSetChange = async () => {
  selectedScripts.value = []
  selectAll.value = false
  isIndeterminate.value = false
  await nextTick()
  
  // 默认选中第一个剧本
  if (currentScriptSet.value && currentScriptSet.value.scripts.length > 0) {
    const firstScript = currentScriptSet.value.scripts[0]
    selectedScripts.value = [firstScript]
    tableRef.value?.toggleRowSelection(firstScript, true)
    isIndeterminate.value = true
  }
}

const handleSelectionChange = (selection: Script[]) => {
  selectedScripts.value = selection
  
  if (!currentScriptSet.value) return
  
  const total = currentScriptSet.value.scripts.length
  if (selection.length === 0) {
    selectAll.value = false
    isIndeterminate.value = false
  } else if (selection.length === total) {
    selectAll.value = true
    isIndeterminate.value = false
  } else {
    selectAll.value = false
    isIndeterminate.value = true
  }
}

const handleSelectAll = (value: boolean) => {
  if (!currentScriptSet.value) return
  
  if (value) {
    // 选择剧本集下所有剧本
    currentScriptSet.value.scripts.forEach(script => {
      tableRef.value?.toggleRowSelection(script, true)
    })
  } else {
    tableRef.value?.clearSelection()
  }
}

const handlePlayVoice = (row: Script) => {
  if (!row.voiceContent || row.voiceContent.trim() === '') {
    ElMessage.warning('不存在口播音频')
    return
  }
  ElMessage.success('正在播放口播...')
}

const handleGenerate = async () => {
  if (!form.scriptSetId) {
    ElMessage.warning('请选择剧本集')
    return
  }
  if (selectedScripts.value.length === 0) {
    ElMessage.warning('请至少选择一个剧本')
    return
  }
  if (!form.aspectRatio) {
    ElMessage.warning('请选择画面比例')
    return
  }
  if (!form.resolution) {
    ElMessage.warning('请选择分辨率')
    return
  }
  if (!form.model) {
    ElMessage.warning('请选择模型')
    return
  }

  loading.value = true
  try {
    const result = await mockApi.generateVideo({
      scriptSetId: form.scriptSetId,
      scriptIds: selectedScripts.value.map(s => s.id),
      duration: form.duration,
      aspectRatio: form.aspectRatio,
      resolution: form.resolution,
      model: form.model
    })

    if (result.success) {
      resultMessage.value = result.message
      resultDialogVisible.value = true
    }
  } catch (error) {
    ElMessage.error('生成失败，请重试')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadScriptSets()
})
</script>

<style scoped>
.generate-form {
  max-width: 900px;
}

.script-selection {
  border: 1px solid #ebeef5;
  border-radius: 4px;
  padding: 15px;
  background: #fafafa;
}

.selection-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid #ebeef5;
}

.selection-header > span {
  font-weight: 500;
}

.selection-actions {
  display: flex;
  gap: 10px;
}
</style>
