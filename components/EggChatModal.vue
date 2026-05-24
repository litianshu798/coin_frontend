<template>
  <view class="chat-modal-overlay" :class="{ 'show': visible, 'full': isFull }" @tap="onOverlayTap">
    <view class="chat-modal" :class="{ 'show': visible, 'full': isFull }" @tap.stop>
      <!-- 头部 -->
      <view class="chat-header">
        <view class="header-content">
          <view class="back-btn" v-if="isFull" @tap="closeChat">
            <text class="back-icon">←</text>
          </view>
          <view class="header-info">
            <text class="egg-name">{{ eggData?.name || '智慧小蛋' }}</text>
          </view>
        </view>
        <view class="header-actions">
          <view class="close-btn" v-if="!isFull" @tap="closeChat">
            <text class="close-icon">×</text>
          </view>
        </view>
      </view>

      <!-- 聊天消息列表 -->
      <scroll-view 
        class="chat-messages" 
        scroll-y 
        :scroll-top="scrollTop"
        scroll-with-animation
      >
        <view class="message-list bottom-up">
          <!-- 底部最新消息排列（CSS 反向） -->
          <!-- 底部占位：小蛋 + 最新发言冒泡（占据列表左下角位置） -->
          <view class="bottom-dock">
            <image src="/static/eggstyle/laugh.png" class="egg-dock"></image>
            <view v-if="latestEggBubble && latestEggBubble.content" class="latest-bubble-inlist">
              <view class="message-bubble">
                <text class="message-text">{{ latestEggBubble.content }}</text>
              </view>
            </view>
          </view>
          <transition-group name="msg" tag="view">
            <view 
              v-for="(message, index) in messages" 
              :key="message.__k || (message.time + '-' + index)"
              class="message-item"
              :class="{ 'user': message.type === 'user', 'egg': message.type === 'egg' }"
            >
              <view class="message-content">
                <view class="message-bubble">
                  <text class="message-text">{{ message.content }}</text>
                  <text v-if="message.type === 'user' || (message.type !== 'user' && index != messages.length - 1)" class="message-time">{{ formatTime(message.time) }}</text>
                  <br v-else />
                </view>
              </view>
            </view>
          </transition-group>
        </view>
      </scroll-view>

      <!-- 输入区域 -->
      <view class="chat-input-area">

        <!-- 录音状态 -->
        <view v-if="isRecording" class="recording-status">
          <view class="recording-animation">
            <view class="recording-dot"></view>
          </view>
          <text class="recording-text">正在录音...</text>
        </view>
        <view class="input-container">
          <input 
            v-model="inputText"
            class="text-input"
            placeholder="和小蛋说点什么..."
            confirm-type="send"
            @confirm="sendMessage"
            @input="onInputChange"
          />
          <view class="input-actions">

            <!--
            <view 
              class="voice-btn" 
              :class="{ 'recording': isRecording }"
              @touchstart="startRecording"
              @touchend="stopRecording"
              @touchcancel="stopRecording"
            >
              <img class="voice-icon" src="/static/birth/yuyin.png"></img>
            </view>
            -->

            <view 
              class="send-btn" 
              :class="{ 'active': !isStreaming && inputText.trim() }"
              @tap="sendMessage"
            >
              <img class="send-icon" src="/static/birth/fasong.png"></img>
            </view>
          </view>
        </view>
        
      </view>
    </view>
  </view>
</template>

<script>
import Request from './../request.js'
import { io } from 'socket.io-client'
const request = new Request().http

export default {
  name: 'EggChatModal',
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    isFull: {
      type: Boolean,
      default: false
    },
    welcomemsg: {
      type: String,
      default: ''
    },
    eggData: {
      type: Object,
      default: {}
    }
  },
  data() {
    return {
      inputText: '',
      isRecording: false,
      scrollTop: 0,
      messages: [],
      // 最新发言冒泡（不在历史列表中显示）
      latestEggBubble: null,
      latestEggBubblePrev: null,
      // Mock 回复内容
      eggReplies: [
        '这是个很好的问题呢！',
        '让我想想... 🤔',
        '你说得很有道理！',
        '我觉得可以从这个角度考虑...',
        '这让我想到了一个有趣的观点',
        '哇，你的想法很独特！',
        '我完全同意你的看法',
        '这确实是个值得思考的问题',
        '你有什么具体的想法吗？',
        '让我们一起探讨一下这个话题'
      ],
      es: null,
      isStreaming: false,
      socket: null,
      socketConnected: false,
      socketConnecting: false,
      socketError: null,
      reconnectAttempts: 0,
      maxReconnectAttempts: 5
    }
  },
  methods: {
    // 关闭聊天（弹窗模式）
    closeChat() {
      this.closeStream()
      this.$emit('close')
    },
    // 点击遮罩（仅弹窗模式关闭）
    onOverlayTap() {
      if (!this.isFull) {
        this.closeChat()
      }
    },
    // 输入变化
    onInputChange(e) {
      this.inputText = e.detail.value
    },
    // 发送消息
    sendMessage() {
      if (!this.inputText.trim() || this.isStreaming) return
      const text = this.inputText.trim()

      // 生成稳定 key，便于过渡动画识别
      const key = Date.now() + '-' + Math.random().toString(36).slice(2)
      // 添加用户消息（底部加入，column-reverse 下使用 unshift）
      this.messages.push({
        __k: key,
        type: 'user',
        content: text,
        time: new Date()
      })
      
      const userMessage = text
      this.inputText = ''
      
      // 滚动到底部
      this.scrollToBottom()
      
      // 流式回复（SSE）
      this.startStream(userMessage)
    },
    // 添加小蛋回复
    addEggReply(userMessage) {
      let reply = ''
      
      // 简单的关键词回复逻辑
      if (userMessage.includes('你好') || userMessage.includes('hi')) {
        reply = '你好呀！很高兴见到你！'
      } else if (userMessage.includes('名字')) {
        reply = `我的名字是${this.eggData?.name || '智慧小蛋'}，你可以叫我小蛋！`
      } else if (userMessage.includes('天气')) {
        reply = '今天天气不错呢，适合和朋友聊天！'
      } else if (userMessage.includes('心情')) {
        reply = '我每天都很开心，因为可以和你聊天！你今天心情怎么样？'
      } else {
        // 随机回复
        reply = this.eggReplies[Math.floor(Math.random() * this.eggReplies.length)]
      }
      
      this.messages.push({
        type: 'egg',
        content: reply,
        time: new Date()
      })
      
      this.scrollToBottom()
    },
    // 开始录音
    startRecording() {
      this.isRecording = true
      // TODO: 实现真实录音功能
      console.log('开始录音')
    },
    // 停止录音
    stopRecording() {
      if (!this.isRecording) return
      
      this.isRecording = false
      // TODO: 处理录音结果
      console.log('停止录音')
      
      // Mock 语音识别结果
      setTimeout(() => {
        this.inputText = '这是语音识别的结果'
      }, 300)
    },
    // 滚动到底部
    scrollToBottom() {
      this.$nextTick(() => {
        this.scrollTop = this.messages.length * 100
      })
    },
    // 格式化时间
    formatTime(time) {
      const now = new Date()
      const diff = now - time
      
      if (diff < 60000) { // 1分钟内
        return '刚刚'
      } else if (diff < 3600000) { // 1小时内
        return Math.floor(diff / 60000) + '分钟前'
      } else if (diff < 86400000) { // 24小时内
        return Math.floor(diff / 3600000) + '小时前'
      } else if(!diff) {
        return null
      } else {
        return time.toLocaleDateString()
      }
    },
    // 获取今日消息（服务端）
    async fetchTodayMessage() {
      this.messages.splice(0, this.messages.length)
      try {
        if (!this.eggData || !this.eggData.uid) {
          console.warn('eggData.uid 不存在，跳过请求')
          return
        }
        const res = await request({
          url: `/api/daily-chat/messages/today?itemId=${this.eggData.id}&device=${uni.getDeviceInfo()?.platform + '-' + uni.getDeviceInfo()?.deviceId}`,
          method: 'GET',
          hideLoading: true
        })
        if(Array.isArray(res?.data?.messages)) {
          for(let i = 0; i < res.data.messages.length; i++) {
            this.messages.unshift({
              __k: 'init-' + i + '-' + (res.data.messages[i].created_at || i),
              type: res.data.messages[i].role,
              content: res.data.messages[i].content[0]?.text.value,
              time: res.data.messages[i].created_at
            })
          }
        }

        this.messages.unshift({
          type: 'egg',
          content: this.welcomemsg
        })
      } catch (err) {
        console.error('获取今日消息失败:', err)
      }
    },
    // 连接Socket.IO
    connectSocket() {
      if (!this.visible || this.socketConnecting || this.socketConnected) {
        return
      }

      if (typeof window === 'undefined' || typeof io !== 'function') {
        return
      }

      this.socketConnecting = true
      this.socketError = null

      // const socketUrl = '/socket.io'
      const socketUrl = 'wss://vibesocket.8ilx.com/socket.io'
      this.socket = io(socketUrl, {
        transports: ['websocket', 'polling'],
        path: '/socket.io',
        reconnection: true,
        reconnectionAttempts: this.maxReconnectAttempts,
        reconnectionDelay: 1000,
        reconnectionDelayMax: 5000,
        timeout: 20000,
        query: {
          itemId: this.eggData?.id || '',
		      device: uni.getDeviceInfo()?.platform + '-' + uni.getDeviceInfo()?.deviceId
        },
      })

      this.socket.on('connect', () => {
        console.log('Socket.IO 连接成功')
        this.socketConnected = true
        this.socketConnecting = false
        this.reconnectAttempts = 0
        this.socketError = null
      })

      this.socket.on('disconnect', (reason) => {
        console.log('Socket.IO 断开连接:', reason)
        this.socketConnected = false
        this.socketConnecting = false
        
        if (reason === 'io server disconnect') {
          // 服务器主动断开，需要手动重连
          this.socket.connect()
        }
      })

      this.socket.on('reconnect', (attempt) => {
        console.log(`Socket.IO 重连成功，第 ${attempt} 次尝试`)
        this.socketConnected = true
        this.socketConnecting = false
        this.reconnectAttempts = attempt
        this.socketError = null
      })

      this.socket.on('reconnect_attempt', (attempt) => {
        console.log(`Socket.IO 重连尝试，第 ${attempt} 次`)
        this.reconnectAttempts = attempt
        this.socketConnecting = true
      })

      this.socket.on('reconnect_error', (error) => {
        console.error('Socket.IO 重连失败:', error)
        this.socketError = `重连失败: ${error.message || '连接错误'}`
      })

      this.socket.on('reconnect_failed', () => {
        console.error('Socket.IO 重连最终失败')
        this.socketError = '连接失败，请检查网络或稍后重试'
        this.socketConnecting = false
      })

      this.socket.on('connect_error', (error) => {
        console.error('Socket.IO 连接错误:', error)
        this.socketError = `连接错误: ${error.message || '未知错误'}`
        this.socketConnecting = false
      })

      // 监听消息流事件
      this.socket.on('message', (data) => {
        if (data && this.isStreaming) {
          // 将流式内容填充到“最新发言气泡”
          // this.latestEggBubble = this.latestEggBubble || { content: '', time: new Date() }
          // this.latestEggBubble.content += data
          this.messages[this.messages.length - 1].content += data
          this.scrollToBottom()
        }
      })

      this.socket.on('messageStart', () => {
        this.messages.push({
          type: 'assistant',
          content: '',
          time: new Date()
        })
      })

      this.socket.on('streamEnded', () => {
        // 将最新气泡推入历史，再清空气泡
        if (this.latestEggBubble && this.latestEggBubble.content) {
          this.messages.unshift({
            __k: 'bubble-' + Date.now(),
            type: 'egg',
            content: this.latestEggBubble.content,
            time: this.latestEggBubble.time || new Date()
          })
          this.latestEggBubblePrev = this.latestEggBubble
        }
        // this.latestEggBubble = null
        this.isStreaming = false
        this.closeStream()
      })
    },

    // 断开Socket.IO连接
    disconnectSocket() {
      if (this.socket) {
        this.socket.disconnect()
        this.socket = null
      }
      this.socketConnected = false
      this.socketConnecting = false
      this.socketError = null
      this.reconnectAttempts = 0
    },

    // 发送消息（Socket.IO流式聊天）
    startStream(userMessage) {
      if (!this.socketConnected) {
        // 如果未连接，先尝试连接
        this.connectSocket()
        // 等待连接成功后再发送消息
        setTimeout(() => {
          if (this.socketConnected) {
            this.sendMessageToSocket(userMessage)
          } else {
            this.fallbackToHttp(userMessage)
          }
        }, 1000)
        return
      }

      this.sendMessageToSocket(userMessage)
    },

    // 通过Socket.IO发送消息
    sendMessageToSocket(userMessage) {
      this.closeStream()
      this.isStreaming = true
      
      // 最新发言气泡（不立即进入历史列表）
      // this.latestEggBubble = { content: '', time: new Date() }
      // 将上一条最新发言挪入历史列表（如果存在）
      //if (this.latestEggBubblePrev && this.latestEggBubblePrev.content) {
      //  this.messages.push({ type: 'egg', content: this.latestEggBubblePrev.content, time: this.latestEggBubblePrev.time })
      //}
      this.latestEggBubblePrev = null

      const messageData = {
        itemId: String(this.eggData?.id || ''),
        message: userMessage,
		    device: uni.getDeviceInfo()?.platform + '-' + uni.getDeviceInfo()?.deviceId,
        stream: true
      }

      // 发送消息到后端
      this.socket.emit('sendMessage', messageData)
    },

    // HTTP降级方案
    fallbackToHttp(userMessage) {
      this.closeStream()
      this.isStreaming = true
      
      this.messages.unshift({
        type: 'egg',
        content: '',
        time: new Date()
      })
      this.scrollToBottom()
      const idx = this.messages.length - 1

      const messageData = {
        itemId: String(this.eggData?.id || ''),
        message: userMessage,
        stream: true
      }

      request({
        url: '/api/daily-chat/message/stream',
        method: 'POST',
        data: messageData,
        hideLoading: true
      }).then((res) => {
        const text = typeof res === 'string' ? res : (res?.data || res?.text || '')
        this.messages[idx].content = text
        this.scrollToBottom()
      }).catch((err) => {
        console.error('消息发送失败:', err)
        this.socketError = `消息发送失败: ${err.message || '网络错误'}`
      }).finally(() => {
        this.isStreaming = false
      })
    },
    // 关闭流式连接（清理消息流状态）
    closeStream() {
      // 旧的EventSource清理（兼容性）
      if (this.es && typeof this.es.close === 'function') {
        try { this.es.close() } catch (_) {}
      }
      this.es = null
      this.isStreaming = false
    }
  },
  watch: {
    visible(newVal) {
      if (newVal) {
        // 打开时滚动到底部
        setTimeout(() => {
          this.scrollToBottom()
        }, 500)
        // 打开弹窗时拉取今日消息
        this.fetchTodayMessage()
        this.scrollToBottom()
        // 连接Socket.IO
        this.connectSocket()
      } else {
        // 关闭时断开连接
        this.disconnectSocket()
        this.closeStream()
      }
    }
  }
}
</script>

<style scoped>
/* 遮罩层 */
.chat-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
}

.chat-modal-overlay.show {
  opacity: 1;
  visibility: visible;
}

/* 聊天弹框 */
.chat-modal {
  width: 90%;
  max-width: 400px;
  height: 69vh;
  max-height: 600px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 20px;
  backdrop-filter: blur(30px);
  -webkit-backdrop-filter: blur(30px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transform: scale(0.8) translateY(50px);
  opacity: 0;
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.chat-modal.show {
  transform: scale(1) translateY(0);
  opacity: 1;
}

/* 全屏模式 */
.chat-modal-overlay.full {
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  background: transparent;
}

.chat-modal.full {
  width: 100%;
  max-width: none;
  max-height: none;
  border-radius: 0;
  border: none;
  background: rgba(0, 0, 0, 0.25);
  box-shadow: none;
  transform: none;
  opacity: 1;
}

/* 头部 */
.chat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.05);
}

.header-content {
  display: flex;
  align-items: center;
  gap: 12px;
}

/* 左侧返回按钮与头像间距优化 */
.back-btn + .egg-avatar {
  margin-left: 4px;
}
.egg-avatar {
  width: 40px;
  height: 40px;
}

.header-info {
  display: flex;
  flex-direction: column;
}

.egg-name {
  color: #fff;
  font-size: 1rem;
  font-weight: 600;
}

.egg-status {
  color: #4CAF50;
  font-size: 0.8rem;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.back-btn {
  height: 32px;
  padding: 0 12px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.12);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.back-btn:hover {
  background: rgba(255, 255, 255, 0.18);
}

.back-icon {
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.9rem;
}

.close-btn {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.close-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

.close-icon {
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.5rem;
  line-height: 1;
}

/* 消息列表 */message-list
.chat-messages {
  flex: 1;
  padding: 0px;
  position: relative;
  display: flex;
  flex-direction: column-reverse;
}

.chat-messages  >>> .uni-scroll-view-content {
  display: flex;
  flex-direction: column-reverse;
  overflow-y: scroll;
}

/* 左下角小蛋 */
.egg-float-left {
  position: absolute;
  left: 10px;
  bottom: 8px;
  width: 48px;
  height: 48px;
  z-index: 4;
  animation: eggFloat 3s ease-in-out infinite;
  filter: brightness(1.05) saturate(1.05);
}

/* 最新气泡（靠近小蛋） */
.latest-bubble {
  position: absolute;
  left: 64px; /* 与小蛋保持 16px 间距 */
  bottom: 12px;
  max-width: min(70%, 520px);
  z-index: 5;
  animation: bubbleIn 220ms ease-out;
}

.latest-bubble .message-bubble {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 16px;
  padding: 12px 16px;
  box-shadow: 0 8px 20px rgba(0,0,0,0.18);
}

.latest-bubble .message-text {
  color: #222;
  font-size: 15px;
  line-height: 1.5;
  word-break: break-word;
}

@keyframes bubbleIn {
  from { opacity: 0; transform: translateY(6px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

/* 移动端优化：避免长文破版 */
@media (max-width: 480px) {
  .latest-bubble {
    left: 60px;
    right: 12px;
    max-width: none;
  }
  .latest-bubble .message-text {
    font-size: 14px;
    line-height: 1.6;
    white-space: normal;
  }
}
.message-list {
  padding: 15px 0px;
}

/* 底部到顶部排列（最新在下方） */
.message-list.bottom-up {
  display: flex;
  flex-direction: column-reverse;
}

/* 列表底部停靠区：小蛋 + 最新冒泡占位，固定在列表底部参与布局 */
.bottom-dock {
  display: flex;
  align-items: flex-end;
  gap: 12px;
  padding: 8px 16px;
  left: -19px;
  height: 0;
  position: relative;
  z-index: 5;
  top: 19px;
}

.egg-dock {
  width: 60px;
  height: 60px;
  flex-shrink: 1;
  animation: eggFloat 3s ease-in-out infinite;
}

.latest-bubble-inlist {
  max-width: min(74%, 560px);
}

.latest-bubble-inlist .message-bubble {
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(255, 255, 255, 0.6);
  border-radius: 16px;
  padding: 12px 16px;
  box-shadow: 0 10px 24px rgba(0,0,0,0.22);
}

.latest-bubble-inlist .message-text {
  color: #1F2937; /* slate-800 */
  font-size: 15px;
  line-height: 1.65;
  word-break: break-word;
}

@media (max-width: 480px) {
  .egg-dock { width: 70px; height: 70px; }
  .latest-bubble-inlist { max-width: calc(100% - 60px - 16px); }
  .latest-bubble-inlist .message-text { font-size: 14px; line-height: 1.6; }
}

.message-item {
  display: flex;
  margin-bottom: 12px;
  animation: messageSlideIn 0.28s ease-out;
}

@keyframes messageSlideIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 过渡组动画（从底部进出，适配 column-reverse） */
.msg-enter-active, .msg-leave-active {
  transition: all 260ms cubic-bezier(0.22, 1, 0.36, 1);
}
.msg-enter-from {
  opacity: 0;
  transform: translateY(8px) scale(0.98);
}
.msg-enter-to {
  opacity: 1;
  transform: translateY(0) scale(1);
}
.msg-leave-from {
  opacity: 1;
  transform: translateY(0) scale(1);
}
.msg-leave-to {
  opacity: 0;
  transform: translateY(-6px) scale(0.98);
}

.message-item.user {
  flex-direction: row-reverse;
}

.message-avatar {
  flex-shrink: 0;
  margin: 0 8px;
}

.avatar-img {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
}

.user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(228, 132, 67, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 0.8rem;
  font-weight: 600;
}

.message-content {
  max-width: 76%;
}

.message-bubble {
  padding: 12px 16px;
  border-radius: 16px;
  position: relative;
}

/* 统一主题：磨砂玻璃 + 清晰分层（仅调整颜色与阴影，不改布局） */
.message-item.egg .message-bubble {
  background: rgba(30, 30, 32, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.10);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 10px 24px rgba(0,0,0,0.25);
  border-radius: 16px 16px 8px 16px; /* 左侧圆角更圆润 */
}

.message-item.user .message-bubble {
  background: linear-gradient(135deg, #F5742F, #E9974A);
  border: 1px solid rgba(255, 255, 255, 0.10);
  box-shadow: 0 10px 28px rgba(0,0,0,0.28);
  border-radius: 16px 16px 16px 8px; /* 右侧圆角更圆润 */
}

/* 气泡文本 */
.message-text {
  color: #F8FAFC; /* 更白一点，增强可读性 */
  font-size: 15px;
  line-height: 1.6;
  display: block;
  margin-bottom: 6px;
}

/* 蛋的消息文本偏深，强调区分 */
.message-item.egg .message-text {
  color: rgba(255,255,255,0.95);
}
.message-time {
  color: rgba(255, 255, 255, 0.85);
  font-size: 12px;
}

/* 输入区域 */
.chat-input-area {
  position: relative;
  padding: 16px 16px;
  background: rgba(255, 255, 255, 0.05);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.input-container {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  padding: 8px 12px;
}

/* 小蛋背景动画 */
.egg-floating-bg {
  position: absolute;
  right: 12px;
  bottom: 4px;
  width: 64px;
  height: 64px;
  opacity: 0.9;
  z-index: 1;
  animation: eggFloat 3s ease-in-out infinite;
  filter: brightness(1.05) saturate(1.05);
}

@keyframes eggFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}

.text-input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: #fff;
  font-size: 1rem;
  padding: 0 12px;
}

.text-input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.input-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.voice-btn, .send-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.voice-btn {
  background: rgba(255, 255, 255, 0.1);
}

.voice-btn.recording {
  background: rgba(244, 67, 54, 0.8);
  animation: recordingPulse 1s ease-in-out infinite;
}

@keyframes recordingPulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
}

.voice-icon {
    width: 27px;
    height: 27px;
}

.send-btn {
  background: rgba(255, 255, 255, 0.2);
  opacity: 0.5;
}

.send-btn.active {
  background: rgba(245, 116, 47, 0.8);
  opacity: 1;
}

.send-icon {
    width: 27px;
    height: 27px;
}

/* 录音状态 */
.recording-status {
  position: absolute;
  left: 5%;
  bottom: 120px;
  width: 90%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 12px;
  padding: 8px;
  background: rgba(244, 67, 54, 0.1);
  border-radius: 12px;
}

.recording-animation {
  display: flex;
  align-items: center;
  gap: 4px;
}

.recording-dot {
  width: 6px;
  height: 6px;
  background: #F44336;
  border-radius: 50%;
  animation: recordingDot 1.4s ease-in-out infinite;
}

@keyframes recordingDot {
  0%, 80%, 100% {
    transform: scale(0);
    opacity: 0.5;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}

.recording-text {
  color: #F44336;
  font-size: 0.9rem;
  font-weight: 500;
}

/* 响应式适配 */
@media (max-width: 480px) {
  .chat-modal {
    width: 95%;
    height: 100%;
  }
  
  .message-content {
    max-width: 75%;
  }
}

/* 滚动条样式 */
::-webkit-scrollbar {
  width: 4px;
}

::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
}

::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 2px;
}
</style>