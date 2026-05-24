import { defineConfig } from 'vite'
import dns from "dns"
dns.setDefaultResultOrder("verbatim")
import uni from '@dcloudio/vite-plugin-uni'  // 引用官方插件

const devTag = process?.env?.NODE_ENV
let baseUrl = 'http://43.138.191.40:2025/'
let crmUrl = 'http://43.138.191.40:2025/'
let webSocket = 'ws://43.138.191.40:2025'
if (devTag == 'development') {
	baseUrl = 'http://localhost:2025'
	crmUrl = 'http://localhost:2025'
	webSocket = 'ws://43.138.191.40:2025'
	// webSocket = 'ws://localhost:2025'
}
export default defineConfig({
	// build: {
	// 	target: 'es2015',
	// },
	plugins: [
		uni()
	],
	server: {
		proxy: {
			'/api': {
				target: baseUrl, // 8iSA 服务 
				changeOrigin: true,
				rewrite: path => path.replace(/^\/api/, ''),
			},
			'/socket.io': {
				target: webSocket, // WebSocket 服务
				changeOrigin: true,
				secure: true,
				ws: true,
				// rewrite: path => path.replace(/^\/socket.io/, ''),
			},
		}
	}
})
