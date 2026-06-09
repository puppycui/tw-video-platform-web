<template>
  <div class="template-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>剧本模板管理</span>
          <el-button type="primary" @click="handleAdd">
            <el-icon><Plus /></el-icon>
            新增模板
          </el-button>
        </div>
      </template>

      <el-table :data="templates" border stripe>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="模板名称" width="180" />
        <el-table-column prop="content" label="模板内容" min-width="400" show-overflow-tooltip />
        <el-table-column prop="createdAt" label="创建时间" width="180" />
        <el-table-column label="操作" width="350" fixed="right">
          <template #default="{ row }">
            <el-button type="success" size="small" @click="handleView(row)">查看</el-button>
            <el-button type="primary" size="small" @click="handleEdit(row)">编辑</el-button>
            <el-button type="warning" size="small" @click="handleCreateMyTemplate(row)">创建我的模板</el-button>
            <el-button type="danger" size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 新增/编辑对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑模板' : '新增模板'"
      width="700px"
      :close-on-click-modal="false"
    >
      <el-form
        :model="form"
        label-width="80px"
      >
        <el-form-item label="模板名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入模板名称" />
        </el-form-item>
        <el-form-item label="模板内容" prop="content">
          <el-input
            v-model="form.content"
            type="textarea"
            :rows="10"
            placeholder="请输入模板内容"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="loading" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 查看模板对话框 -->
    <el-dialog
      v-model="viewDialogVisible"
      :title="currentTemplate?.name"
      width="700px"
    >
      <el-descriptions :column="1" border>
        <el-descriptions-item label="模板名称">
          {{ currentTemplate?.name }}
        </el-descriptions-item>
        <el-descriptions-item label="创建时间">
          {{ currentTemplate?.createdAt }}
        </el-descriptions-item>
        <el-descriptions-item label="模板内容">
          <pre class="template-content">{{ currentTemplate?.content }}</pre>
        </el-descriptions-item>
      </el-descriptions>
    </el-dialog>

    <!-- 创建我的剧本模板对话框 -->
    <el-dialog
      v-model="createMyDialogVisible"
      title="创建我的剧本模板"
      width="700px"
      :close-on-click-modal="false"
    >
      <el-form
        :model="myForm"
        label-width="100px"
      >
        <el-form-item label="系统模板名称">
          <el-input :value="currentSystemTemplate?.name" disabled />
        </el-form-item>
        <el-form-item label="我的模板名称" prop="name">
          <el-input v-model="myForm.name" placeholder="请输入我的模板名称" />
        </el-form-item>
        <el-form-item label="模板内容" prop="content">
          <el-input
            v-model="myForm.content"
            type="textarea"
            :rows="12"
            placeholder="请编辑模板内容"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="createMyDialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="loading" @click="handleSaveMyTemplate">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import type { Template } from '@/types'
import { mockApi } from '@/mock'

const templates = ref<Template[]>([])
const dialogVisible = ref(false)
const viewDialogVisible = ref(false)
const createMyDialogVisible = ref(false)
const isEdit = ref(false)
const loading = ref(false)
const currentId = ref<number | null>(null)
const currentTemplate = ref<Template | null>(null)
const currentSystemTemplate = ref<Template | null>(null)

const form = reactive({
  name: '',
  content: ''
})

const myForm = reactive({
  name: '',
  content: ''
})

const handleView = (row: Template) => {
  currentTemplate.value = row
  viewDialogVisible.value = true
}

const handleCreateMyTemplate = (row: Template) => {
  currentSystemTemplate.value = row
  myForm.name = ''
  myForm.content = row.content
  createMyDialogVisible.value = true
}

const handleSaveMyTemplate = async () => {
  if (!myForm.name || !myForm.name.trim()) {
    ElMessage.warning('请输入我的模板名称')
    return
  }
  if (!myForm.content || !myForm.content.trim()) {
    ElMessage.warning('请输入模板内容')
    return
  }

  loading.value = true
  try {
    await mockApi.addMyTemplate({
      systemTemplateName: currentSystemTemplate.value?.name || '',
      name: myForm.name,
      content: myForm.content
    })
    ElMessage.success('创建成功')
    createMyDialogVisible.value = false
  } catch (error) {
    ElMessage.error('创建失败')
  } finally {
    loading.value = false
  }
}

const loadTemplates = async () => {
  templates.value = await mockApi.getTemplates()
}

const handleAdd = () => {
  isEdit.value = false
  currentId.value = null
  form.name = ''
  form.content = ''
  dialogVisible.value = true
}

const handleEdit = (row: Template) => {
  isEdit.value = true
  currentId.value = row.id
  form.name = row.name
  form.content = row.content
  dialogVisible.value = true
}

const handleDelete = (row: Template) => {
  ElMessageBox.confirm(
    `确定要删除模板「${row.name}」吗？`,
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(async () => {
    const success = await mockApi.deleteTemplate(row.id)
    if (success) {
      ElMessage.success('删除成功')
      loadTemplates()
    }
  }).catch(() => {})
}

const handleSubmit = async () => {
  if (!form.name || !form.name.trim()) {
    ElMessage.warning('请输入模板名称')
    return
  }
  if (!form.content || !form.content.trim()) {
    ElMessage.warning('请输入模板内容')
    return
  }

  loading.value = true
  try {
    if (isEdit.value && currentId.value) {
      await mockApi.updateTemplate(currentId.value, form)
      ElMessage.success('编辑成功')
    } else {
      await mockApi.addTemplate(form)
      ElMessage.success('新增成功')
    }
    dialogVisible.value = false
    loadTemplates()
  } catch (error) {
    ElMessage.error('操作失败')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadTemplates()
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
