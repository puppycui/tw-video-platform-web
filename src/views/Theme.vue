<template>
  <div class="theme-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>题材管理</span>
          <el-button type="primary" @click="handleAdd">
            <el-icon><Plus /></el-icon>
            新增题材
          </el-button>
        </div>
      </template>

      <el-table :data="pagedCategories" border stripe>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="题材名称" width="200" />
        <el-table-column label="系列数量" width="120">
          <template #default="{ row }">
            <el-tag type="info">{{ row.series?.length || 0 }} 个</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="创建时间" width="180" />
        <el-table-column label="操作" width="280" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" @click="handleView(row)">
              查看系列
            </el-button>
            <el-button type="warning" size="small" @click="handleEdit(row)">
              编辑
            </el-button>
            <el-button type="danger" size="small" @click="handleDelete(row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-wrapper">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="categories.length"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>

    <!-- 新增/编辑对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑题材' : '新增题材'"
      width="500px"
      :close-on-click-modal="false"
    >
      <el-form label-width="100px">
        <el-form-item label="题材名称">
          <el-input v-model="form.name" placeholder="请输入题材名称（如：父亲节）" />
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
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import type { ThemeCategory } from '@/types'
import { mockApi } from '@/mock'

const router = useRouter()
const categories = ref<ThemeCategory[]>([])
const dialogVisible = ref(false)
const isEdit = ref(false)
const loading = ref(false)
const currentId = ref<number | null>(null)

// 分页
const currentPage = ref(1)
const pageSize = ref(20)

const pagedCategories = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return categories.value.slice(start, end)
})

const handleSizeChange = (val: number) => {
  pageSize.value = val
  currentPage.value = 1
}

const handleCurrentChange = (val: number) => {
  currentPage.value = val
}

const form = reactive({
  name: ''
})

const loadData = async () => {
  categories.value = await mockApi.getThemeCategories()
}

const handleAdd = () => {
  isEdit.value = false
  currentId.value = null
  form.name = ''
  dialogVisible.value = true
}

const handleView = (row: ThemeCategory) => {
  router.push(`/theme/${row.id}`)
}

const handleEdit = (row: ThemeCategory) => {
  isEdit.value = true
  currentId.value = row.id
  form.name = row.name
  dialogVisible.value = true
}

const handleDelete = (row: ThemeCategory) => {
  ElMessageBox.confirm(
    `确定要删除题材「${row.name}」吗？删除后该分类下的所有系列也会被删除。`,
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(async () => {
    const success = await mockApi.deleteThemeCategory(row.id)
    if (success) {
      ElMessage.success('删除成功')
      loadData()
    }
  }).catch(() => {})
}

const handleSubmit = async () => {
  if (!form.name || !form.name.trim()) {
    ElMessage.warning('请输入题材名称')
    return
  }

  loading.value = true
  try {
    if (isEdit.value && currentId.value) {
      await mockApi.updateThemeCategory(currentId.value, form)
      ElMessage.success('编辑成功')
    } else {
      await mockApi.addThemeCategory(form)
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

.pagination-wrapper {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>
