<template>
  <el-container class="layout-container">
    <el-aside width="200px">
      <div class="logo">
        <img src="@/assets/logo-nocolor.png" alt="logo" class="logo-img" />
      </div>
      <el-menu
        :default-active="activeMenu"
        router
        background-color="#eeeeee"
        text-color="#333333"
        active-text-color="#dc0000"
      >
        <el-menu-item index="/theme">
          <el-icon><Document /></el-icon>
          <span>题材管理</span>
        </el-menu-item>
        <el-menu-item index="/template">
          <el-icon><Grid /></el-icon>
          <span>剧本模板管理</span>
        </el-menu-item>
        <el-menu-item index="/my-template">
          <el-icon><Document /></el-icon>
          <span>我的剧本模板</span>
        </el-menu-item>
        <el-menu-item index="/script-generate">
          <el-icon><MagicStick /></el-icon>
          <span>剧本集生成</span>
        </el-menu-item>
        <el-menu-item index="/script-set">
          <el-icon><Collection /></el-icon>
          <span>剧本集管理</span>
        </el-menu-item>
        <el-menu-item index="/video-generate">
          <el-icon><VideoPlay /></el-icon>
          <span>视频生成</span>
        </el-menu-item>
        <el-sub-menu index="media">
          <template #title>
            <el-icon><FolderOpened /></el-icon>
            <span>素材管理</span>
          </template>
          <el-menu-item index="/image-manager">
            <el-icon><Picture /></el-icon>
            <span>图片管理</span>
          </el-menu-item>
          <el-menu-item index="/audio-manager">
            <el-icon><Mic /></el-icon>
            <span>音频管理</span>
          </el-menu-item>
          <el-menu-item index="/video-manager">
            <el-icon><Film /></el-icon>
            <span>视频管理</span>
          </el-menu-item>
        </el-sub-menu>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header>
        <div class="header-right">
          <span>欢迎，{{ userStore.username }}</span>
          <el-button type="danger" size="small" @click="handleLogout">退出</el-button>
        </div>
      </el-header>
      <el-main>
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { Document, Grid, MagicStick, Collection, VideoPlay, FolderOpened, Picture, Mic, Film } from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const activeMenu = computed(() => route.path)

const handleLogout = () => {
  userStore.logout()
  router.push('/login')
}
</script>

<style scoped>
.layout-container {
  height: 100%;
}

.el-aside {
  background-color: #eeeeee;
}

.logo {
  height: 60px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #d9271e;
}

.logo-img {
  height: 40px;
  filter: brightness(0) invert(1);
}

.el-header {
  background-color: #1e2d38;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 0 20px;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 15px;
}

.header-right span {
  color: #ffffff;
}

.el-main {
  background-color: #f5f7fa;
  padding: 20px;
}

/* 菜单项选中时背景色 */
:deep(.el-menu-item.is-active) {
  background-color: #e0e0e0 !important;
  border-left: 3px solid #dc0000;
}

:deep(.el-menu-item:hover) {
  background-color: #e8e8e8 !important;
}

:deep(.el-menu-item) {
  border-left: 3px solid transparent;
}

</style>
