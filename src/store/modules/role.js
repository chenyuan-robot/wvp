import { getAll } from '@/api/role'

const actions = {
  getAll({ commit }) {
    return new Promise((resolve, reject) => {
      getAll().then(response => {
        const data = response.data.message.data
        resolve(data)
      }).catch(error => {
        reject(error)
      })
    })
  }
}

export default {
  namespaced: true,
  actions
}

