<template>
  <div class="script-set-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>剧本集管理</span>
        </div>
      </template>

      <el-table :data="pagedScriptSets" border stripe>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="剧本集名称" />
        <el-table-column prop="themeName" label="所属题材" width="150" />
        <el-table-column prop="model" label="模型" width="120" />
        <el-table-column prop="duration" label="时长(秒)" width="100" />
        <el-table-column prop="templateName" label="模板" width="120" />
        <el-table-column label="剧本数量" width="100">
          <template #default="{ row }">
            {{ row.scripts.length }}
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="创建时间" width="180" />
        <el-table-column label="操作" width="280" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" @click="handleViewScripts(row)">
              查看剧本
            </el-button>
            <el-button type="warning" size="small" @click="handleEdit(row)">编辑</el-button>
            <el-button type="danger" size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-wrapper">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="scriptSets.length"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>

    <!-- 编辑剧本集对话框 -->
    <el-dialog
      v-model="editDialogVisible"
      title="编辑剧本集"
      width="500px"
      :close-on-click-modal="false"
    >
      <el-form
        :model="editForm"
        label-width="100px"
      >
        <el-form-item label="剧本集名称">
          <el-input v-model="editForm.name" placeholder="请输入剧本集名称" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="editDialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="loading" @click="handleEditSubmit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 剧本详情对话框 -->
    <el-dialog
      v-model="scriptDialogVisible"
      :title="`${currentScriptSet?.name} - 剧本列表`"
      width="1100px"
      :close-on-click-modal="false"
    >
      <div class="script-toolbar">
        <el-button type="primary" size="small" @click="handleAddScript">
          <el-icon><Plus /></el-icon>
          新增剧本
        </el-button>
      </div>

      <el-table :data="pagedScripts" border stripe max-height="450">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="content" label="剧本内容" show-overflow-tooltip />
        <el-table-column prop="voiceContent" label="口播内容" show-overflow-tooltip />
        <el-table-column prop="duration" label="时长(秒)" width="100" />
        <el-table-column prop="createdAt" label="创建时间" width="120" />
        <el-table-column label="操作" width="280" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" @click="handleViewScriptDetail(row)">
              查看
            </el-button>
            <el-button type="success" size="small" @click="handlePlayVoice(row)">播放</el-button>
            <el-button type="warning" size="small" @click="handleEditScript(row)">编辑</el-button>
            <el-button type="danger" size="small" @click="handleDeleteScript(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-wrapper">
        <el-pagination
          v-model:current-page="scriptCurrentPage"
          v-model:page-size="scriptPageSize"
          :page-sizes="[50, 100, 200]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="currentScriptSet?.scripts?.length || 0"
          @size-change="handleScriptSizeChange"
          @current-change="handleScriptCurrentChange"
        />
      </div>
    </el-dialog>

    <!-- 剧本编辑对话框 -->
    <el-dialog
      v-model="scriptEditDialogVisible"
      :title="isScriptEdit ? '编辑剧本' : '新增剧本'"
      width="600px"
      :close-on-click-modal="false"
    >
      <el-form
        :model="scriptForm"
        label-width="80px"
      >
        <el-form-item label="剧本内容">
          <el-input
            v-model="scriptForm.content"
            type="textarea"
            :rows="8"
            placeholder="请输入剧本内容"
          />
        </el-form-item>
        <el-form-item label="时长(秒)">
          <el-input-number
            v-model="scriptForm.duration"
            :min="4"
            :max="60"
            :step="1"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="scriptEditDialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="loading" @click="handleScriptSubmit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 剧本详情查看对话框 -->
    <el-dialog
      v-model="scriptDetailVisible"
      title="剧本详情"
      width="600px"
    >
      <el-descriptions :column="1" border>
        <el-descriptions-item label="ID">
          {{ currentScript?.id }}
        </el-descriptions-item>
        <el-descriptions-item label="时长">
          {{ currentScript?.duration }}秒
        </el-descriptions-item>
        <el-descriptions-item label="创建时间">
          {{ currentScript?.createdAt }}
        </el-descriptions-item>
        <el-descriptions-item label="剧本内容">
          <div style="white-space: pre-wrap; line-height: 1.6;">
            {{ currentScript?.content }}
          </div>
        </el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import type { ScriptSet, Script } from '@/types'
import { mockApi } from '@/mock'

const scriptSets = ref<ScriptSet[]>([])
const loading = ref(false)

// 剧本集分页
const currentPage = ref(1)
const pageSize = ref(20)

const pagedScriptSets = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return scriptSets.value.slice(start, end)
})

const handleSizeChange = (val: number) => {
  pageSize.value = val
  currentPage.value = 1
}

const handleCurrentChange = (val: number) => {
  currentPage.value = val
}

// 编辑对话框
const editDialogVisible = ref(false)
const currentScriptSet = ref<ScriptSet | null>(null)

const editForm = reactive({
  name: ''
})

const handleEdit = (row: ScriptSet) => {
  currentScriptSet.value = row
  editForm.name = row.name
  editDialogVisible.value = true
}

const handleDelete = (row: ScriptSet) => {
  ElMessageBox.confirm(
    `确定要删除剧本集「${row.name}」吗？删除后将无法恢复。`,
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(async () => {
    const success = await mockApi.deleteScriptSet(row.id)
    if (success) {
      ElMessage.success('删除成功')
      loadData()
    }
  }).catch(() => {})
}

const handleEditSubmit = async () => {
  if (!editForm.name || !editForm.name.trim()) {
    ElMessage.warning('请输入剧本集名称')
    return
  }

  loading.value = true
  try {
    if (currentScriptSet.value) {
      await mockApi.updateScriptSet(currentScriptSet.value.id, editForm)
      ElMessage.success('编辑成功')
      editDialogVisible.value = false
      loadData()
    }
  } catch (error) {
    ElMessage.error('操作失败')
  } finally {
    loading.value = false
  }
}

// 剧本列表分页
const scriptDialogVisible = ref(false)
const scriptCurrentPage = ref(1)
const scriptPageSize = ref(50)

const pagedScripts = computed(() => {
  if (!currentScriptSet.value?.scripts) return []
  const start = (scriptCurrentPage.value - 1) * scriptPageSize.value
  const end = start + scriptPageSize.value
  return currentScriptSet.value.scripts.slice(start, end)
})

const handleScriptSizeChange = (val: number) => {
  scriptPageSize.value = val
  scriptCurrentPage.value = 1
}

const handleScriptCurrentChange = (val: number) => {
  scriptCurrentPage.value = val
}

const handleViewScripts = (row: ScriptSet) => {
  currentScriptSet.value = row
  scriptCurrentPage.value = 1
  scriptDialogVisible.value = true
}

// 剧本编辑
const scriptEditDialogVisible = ref(false)
const scriptDetailVisible = ref(false)
const isScriptEdit = ref(false)
const currentScript = ref<Script | null>(null)
const currentScriptId = ref<number | null>(null)

const scriptForm = reactive({
  content: '',
  duration: 10
})

const handleAddScript = () => {
  isScriptEdit.value = false
  currentScriptId.value = null
  scriptForm.content = ''
  scriptForm.duration = 10
  scriptEditDialogVisible.value = true
}

const handleEditScript = (row: Script) => {
  isScriptEdit.value = true
  currentScriptId.value = row.id
  scriptForm.content = row.content
  scriptForm.duration = row.duration
  scriptEditDialogVisible.value = true
}

const handleViewScriptDetail = (row: Script) => {
  currentScript.value = row
  scriptDetailVisible.value = true
}

const handlePlayVoice = (row: Script) => {
  if (!row.voiceContent || row.voiceContent.trim() === '') {
    ElMessage.warning('不存在口播音频')
    return
  }
  ElMessage.success('正在播放口播...')
}

const handleDeleteScript = (row: Script) => {
  ElMessageBox.confirm(
    '确定要删除该剧本吗？',
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(async () => {
    if (currentScriptSet.value) {
      const success = await mockApi.deleteScript(currentScriptSet.value.id, row.id)
      if (success) {
        ElMessage.success('删除成功')
        loadData()
      }
    }
  }).catch(() => {})
}

const handleScriptSubmit = async () => {
  if (!scriptForm.content || !scriptForm.content.trim()) {
    ElMessage.warning('请输入剧本内容')
    return
  }

  loading.value = true
  try {
    if (currentScriptSet.value) {
      if (isScriptEdit.value && currentScriptId.value) {
        await mockApi.updateScript(
          currentScriptSet.value.id,
          currentScriptId.value,
          scriptForm.content,
          scriptForm.duration
        )
        ElMessage.success('编辑成功')
      } else {
        await mockApi.addScript(
          currentScriptSet.value.id,
          scriptForm.content,
          scriptForm.duration
        )
        ElMessage.success('新增成功')
      }
      scriptEditDialogVisible.value = false
      loadData()
    }
  } catch (error) {
    ElMessage.error('操作失败')
  } finally {
    loading.value = false
  }
}

const loadData = async () => {
  scriptSets.value = await mockApi.getScriptSets()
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

.script-toolbar {
  margin-bottom: 15px;
}

.pagination-wrapper {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>
