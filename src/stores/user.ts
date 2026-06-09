import { defineStore } from 'pinia'
import type { User } from '@/types'
import { mockApi } from '@/mock'

export const useUserStore = defineStore('user', {
  state: () => ({
    user: null as User | null,
    token: localStorage.getItem('token') || ''
  }),

  getters: {
    isLoggedIn: (state) => !!state.token
  },

  actions: {
    async login(username: string, password: string): Promise<boolean> {
      const result = await mockApi.login(username, password)
      if (result.success) {
        this.setUser(result.data!)
        return true
      }
      return false
    },

    setUser(user: User) {
      this.user = user
      this.token = user.token
      localStorage.setItem('token', user.token)
    },

    logout() {
      this.user = null
      this.token = ''
      localStorage.removeItem('token')
    }
  }
})
