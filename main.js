import {createApp, h, ref} from 'vue'
import './style.css'
const marker = "PR215 BROWSER VUE STANDALONE"
createApp({setup() {
  const count = ref(0)
  return () => h('main', [h('h1', marker), h('p', location.pathname === '/details/qa' ? 'Deep link rendered' : 'Home rendered'), h('a', {href:'/details/qa'}, 'Deep link'), h('button', {onClick:() => count.value++}, 'JavaScript count: '+count.value)])
}}).mount('#app')
