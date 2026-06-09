<template>
  <div class="my-template-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>我的剧本模板</span>
        </div>
      </template>

      <el-table :data="myTemplates" border stripe v-loading="loading">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="systemTemplateName" label="系统模板名称" width="180">
          <template #default="{ row }">
            <el-link type="primary" @click="handleViewSystemTemplate(row.systemTemplateName)">
              {{ row.systemTemplateName }}
            </el-link>
          </template>
        </el-table-column>
        <el-table-column prop="name" label="模板名称" width="180" show-overflow-tooltip />
        <el-table-column prop="content" label="模板内容" min-width="400" show-overflow-tooltip />
        <el-table-column prop="createdAt" label="创建时间" width="180" />
        <el-table-column label="操作" width="260" fixed="right">
          <template #default="{ row }">
            <el-button type="success" size="small" @click="handleView(row)">查看</el-button>
            <el-button type="primary" size="small" @click="handleEdit(row)">编辑</el-button>
            <el-button type="danger" size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <el-empty v-if="myTemplates.length === 0 && !loading" description="暂无我的模板数据" />
    </el-card>

    <!-- 查看我的模板对话框 -->
    <el-dialog
      v-model="viewDialogVisible"
      :title="currentTemplate?.name"
      width="800px"
    >
      <el-descriptions :column="1" border>
        <el-descriptions-item label="系统模板名称">
          {{ currentTemplate?.systemTemplateName }}
        </el-descriptions-item>
        <el-descriptions-item label="系统模板内容" v-if="getSystemTemplateContent(currentTemplate?.systemTemplateName)">
          <pre class="template-content">{{ getSystemTemplateContent(currentTemplate?.systemTemplateName) }}</pre>
        </el-descriptions-item>
        <el-descriptions-item label="模板名称">
          {{ currentTemplate?.name }}
        </el-descriptions-item>
        <el-descriptions-item label="创建时间">
          {{ currentTemplate?.createdAt }}
        </el-descriptions-item>
        <el-descriptions-item label="我的模板内容">
          <pre class="template-content">{{ currentTemplate?.content }}</pre>
        </el-descriptions-item>
      </el-descriptions>
    </el-dialog>

    <!-- 查看系统模板对话框 -->
    <el-dialog
      v-model="viewSystemDialogVisible"
      :title="currentSystemTemplateName"
      width="700px"
    >
      <el-descriptions :column="1" border v-if="currentSystemTemplate">
        <el-descriptions-item label="模板名称">
          {{ currentSystemTemplate.name }}
        </el-descriptions-item>
        <el-descriptions-item label="创建时间">
          {{ currentSystemTemplate.createdAt }}
        </el-descriptions-item>
        <el-descriptions-item label="模板内容">
          <pre class="template-content">{{ currentSystemTemplate.content }}</pre>
        </el-descriptions-item>
      </el-descriptions>
    </el-dialog>

    <!-- 编辑模板对话框 -->
    <el-dialog
      v-model="editDialogVisible"
      title="编辑我的模板"
      width="700px"
      :close-on-click-modal="false"
    >
      <el-form
        :model="form"
        label-width="100px"
      >
        <el-form-item label="系统模板名称">
          <el-input :value="currentEditingTemplate?.systemTemplateName" disabled />
        </el-form-item>
        <el-form-item label="模板名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入模板名称" />
        </el-form-item>
        <el-form-item label="模板内容" prop="content">
          <el-input
            v-model="form.content"
            type="textarea"
            :rows="12"
            placeholder="请编辑模板内容"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="editDialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="saving" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { MyTemplate, Template } from '@/types'
import { mockApi } from '@/mock'

const myTemplates = ref<MyTemplate[]>([])
const systemTemplates = ref<Template[]>([])
const viewDialogVisible = ref(false)
const viewSystemDialogVisible = ref(false)
const editDialogVisible = ref(false)
const loading = ref(false)
const saving = ref(false)
const currentTemplate = ref<MyTemplate | null>(null)
const currentEditingTemplate = ref<MyTemplate | null>(null)
const currentSystemTemplateName = ref('')

const form = reactive({
  name: '',
  content: ''
})

const currentSystemTemplate = computed(() => {
  return systemTemplates.value.find(t => t.name === currentSystemTemplateName.value) || null
})

const getSystemTemplateContent = (name?: string) => {
  if (!name) return null
  const template = systemTemplates.value.find(t => t.name === name)
  return template?.content || null
}

const loadMyTemplates = async () => {
  loading.value = true
  try {
    myTemplates.value = await mockApi.getMyTemplates()
  } finally {
    loading.value = false
  }
}

const loadSystemTemplates = async () => {
  systemTemplates.value = await mockApi.getTemplates()
}

const handleView = (row: MyTemplate) => {
  currentTemplate.value = row
  viewDialogVisible.value = true
}

const handleViewSystemTemplate = (systemTemplateName: string) => {
  currentSystemTemplateName.value = systemTemplateName
  viewSystemDialogVisible.value = true
}

const handleEdit = (row: MyTemplate) => {
  currentEditingTemplate.value = row
  form.name = row.name
  form.content = row.content
  editDialogVisible.value = true
}

const handleSave = async () => {
  if (!form.name || !form.name.trim()) {
    ElMessage.warning('请输入模板名称')
    return
  }
  if (!form.content || !form.content.trim()) {
    ElMessage.warning('请输入模板内容')
    return
  }

  saving.value = true
  try {
    if (currentEditingTemplate.value) {
      await mockApi.updateMyTemplate(currentEditingTemplate.value.id, form)
      ElMessage.success('保存成功')
      editDialogVisible.value = false
      loadMyTemplates()
    }
  } catch (error) {
    ElMessage.error('保存失败')
  } finally {
    saving.value = false
  }
}

const handleDelete = (row: MyTemplate) => {
  ElMessageBox.confirm(
    `确定要删除模板「${row.name}」吗？`,
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(async () => {
    const success = await mockApi.deleteMyTemplate(row.id)
    if (success) {
      ElMessage.success('删除成功')
      loadMyTemplates()
    }
  }).catch(() => {})
}

onMounted(() => {
  loadMyTemplates()
  loadSystemTemplates()
})
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.template-content {
  margin: 0;
  white-space: pre-wrap;
  line-height: 1.8;
  font-family: inherit;
  font-size: 14px;
}
</style>
