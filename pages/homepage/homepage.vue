<template>
  <view class="fortune-page" :style="themeStyleVars">
	  <view class="loading" v-if="loading">加载中，请稍后...</view>
    <view
      v-if="showSplash"
      class="splash-overlay fortune-page"  
      :style="themeStyleVars"
      :class="{ 'splash-overlay--leaving': splashLeaving }"
      @tap="handleSplashTap"
    >
      <view class="splash-calendar-container">
        <img class="splash-zodiac-logo" :src="zodiac" mode="heightFix" />
        
        <view class="splash-brand-header">
          <view style="display: flex; justify-content: center; align-items: center;" class="ft">
            <img v-if="itemdata?.logo" :src="itemdata?.logo" style="text-align: center; margin: 10px 0 10px; height: 50px;" mode="heightFix" />
            <view v-if="itemdata?.logo" style="margin-left: 8px; color: white; font-size: 50rpx;">· </view>
            <view style="margin-left: 8px; color: white; font-size: 50rpx;" v-if="currentTheme == 'metal'">日进斗金</view>
            <view style="margin-left: 8px; color: white; font-size: 50rpx;" v-if="currentTheme == 'water'">水到渠成</view>
            <view style="margin-left: 8px; color: white; font-size: 50rpx;" v-if="currentTheme == 'fire'">红红火火</view>
            <view style="margin-left: 8px; color: white; font-size: 50rpx;" v-if="currentTheme == 'earth'">安居乐业</view>
            <view style="margin-left: 8px; color: white; font-size: 50rpx;" v-if="currentTheme == 'wood'">步步生花</view>
            <view style="margin-left: 8px; color: white; font-size: 50rpx;" v-if="currentTheme == 'myth'">时来运转</view>
          </view>
        </view>

        <view class="splash-calendar-card" v-if="lunarData">
          <view class="calendar-title">今日黄历</view>
          
          <view class="calendar-item" v-if="lunarData.cs">
            <view class="calendar-label">冲煞</view>
            <view class="calendar-value">{{ lunarData.cs }}</view>
          </view>

          <view class="calendar-item" v-if="lunarData.yi && lunarData.yi.length">
            <view class="calendar-label">宜</view>
            <view class="calendar-value calendar-list">
              <text v-for="(item, idx) in lunarData.yi" :key="idx" class="calendar-tag good">{{ item }}</text>
            </view>
          </view>

          <view class="calendar-item" v-if="lunarData.ji && lunarData.ji.length">
            <view class="calendar-label">忌</view>
            <view class="calendar-value calendar-list">
              <text v-for="(item, idx) in lunarData.ji" :key="idx" class="calendar-tag bad">{{ item }}</text>
            </view>
          </view>

          <view class="calendar-item" v-if="lunarData.js">
            <view class="calendar-label">吉神方位</view>
            <view class="calendar-value calendar-direction">
              <text v-if="lunarData.js.xi">喜神: {{ lunarData.js.xi }}</text>
              <text v-if="lunarData.js.fu">福神: {{ lunarData.js.fu }}</text>
              <text v-if="lunarData.js.cai">财神: {{ lunarData.js.cai }}</text>
            </view>
          </view>
        </view>

        <view class="splash-tap-hint" :class="{ 'hint-blink': !splashLeaving }">
          轻触屏幕进入
        </view>
      </view>
    </view>
    <view class="celestial-background">
      <view class="halo halo-one"></view>
      <view class="halo halo-two"></view>
      <view class="floating-cloud floating-cloud-left"></view>
      <view class="floating-cloud floating-cloud-right"></view>
    </view>

    <view class="content-shell">
		
	  <img v-if="itemdata?.logotop" :src="itemdata?.logotop" style="text-align: center; margin: 16px auto -15px; height: 50px;" mode="heightFix" />
	  <view style="display: flex; justify-content: center; align-items: center;" class="ft">
		  <img v-if="itemdata?.logo" :src="itemdata?.logo" style="text-align: center; margin: 10px 0 10px; height: 50px;" mode="heightFix" />
		  <view v-if="itemdata?.logo" style="margin-left: 8px; color: white; font-size: 50rpx;">· </view>
		  
		  <view style="margin-left: 8px; color: white; font-size: 50rpx;" v-if="currentTheme == 'metal'">日进斗金</view>
		  <view style="margin-left: 8px; color: white; font-size: 50rpx;" v-if="currentTheme == 'water'">水到渠成</view>
		  <view style="margin-left: 8px; color: white; font-size: 50rpx;" v-if="currentTheme == 'fire'">红红火火</view>
		  <view style="margin-left: 8px; color: white; font-size: 50rpx;" v-if="currentTheme == 'earth'">安居乐业</view>
		  <view style="margin-left: 8px; color: white; font-size: 50rpx;" v-if="currentTheme == 'wood'">步步生花</view>
		  <view style="margin-left: 8px; color: white; font-size: 50rpx;" v-if="currentTheme == 'myth'">时来运转</view>
	  </view>

      <view
        class="draw-container"
        v-if="!activeRecord"
        :class="{ drawing: drawState === 'drawing', settled: drawState === 'done' }"
		@click="iosGrantedTips"
      >
        <view class="lottery-tube">
          <view class="tube-shadow"></view>
          <view class="tube-body">
            <view class="tube-top"></view>
            <view class="tube-inner">
              <view
                v-for="stick in decorativeSticks"
                :key="stick"
                class="tube-stick"
                :style="{ animationDelay: stick * 80 + 'ms' }"
              ></view>
            </view>
          </view>
          <view class="draw-stick" :class="{ active: drawAnimationActive }"></view>
        </view>

        <view class="draw-tip">
          <text v-if="drawState === 'drawing'">正在抽取今日零花签...</text>
		  
		  <!-- #ifdef H5 || MP-WEIXIN -->
		  <text v-else>点我抽取今日零花签</text>
		  <!-- #endif -->
        </view>
      </view>

      <view v-if="activeRecord" class="fortune-section">
        <view class="fortune-card" :class="{ flipped: showInterpretation }">
          <view class="fortune-card-inner">
            <view class="fortune-card-face card-front">
              <view class="fortune-poem">
                <view
                  v-for="(line, index) in activeRecord.poemLines"
                  :key="index"
                  class="poem-column"
                >
                  <!-- <view class="poem-line" :class="{'ios-font': isIOS}">{{ line }}</view> -->
				  <view
				    v-for="(text, index) in line"
				    :key="index"
				    class="poem-line"
				  >{{text}}</view>
                </view>
              </view>

              <img src="/static/coin.jpg" class="fortune-coin" />

              <view class="fortune-header">
                <view class="fortune-title" :class="{'ios-font': isIOS}">
                  <view v-for="(text, index) in activeRecord?.drawNum || formatChineseOrdinal(activeRecord?.drawId) || []" style="font-weight: 400; ">
                    {{ text }}
                  </view>
				  <view style="height: 10px;" />
				  <view
				    v-for="(text, index) in activeRecord?.slip.title || []"
				    :key="index"
				  >{{text}}</view>
                </view>
              </view>
            </view>

            <view class="fortune-card-face card-back">
              <view class="interpret-back">
                <view class="interpret-back-top">
                  <text class="interpret-back-title">灵兽解签</text>
                </view>
                <view class="interpret-back-body">
                  <view v-if="interpretationLoading" class="interpret-loading">
                    <text class="loading-text">灵兽正阅签...</text>
                  </view>
                  <scroll-view v-else scroll-y class="interpret-back-scroll">
                    <text class="interpret-body" :class="{ 'typing-active': isTyping }">{{ interpretationDisplayText }}</text>
                  </scroll-view>
                </view>
                <img class="interpret-back-zodiac" :src="zodiac" />
              </view>
            </view>
          </view>
        </view>
      </view>

      <view v-if="activeRecord" class="history-container">
        <view class="history-ring left" @click="openInterpretation">
          <img :src="zodiac" />
          <view>灵兽解签</view>
        </view>

        <button @tap.stop="shareApplication()" open-type="share" hover-class="none" class="history-ring middle">
          <img src="/static/fenxiang.png"/>
          <view>分享签文</view>
        </button>

        <view class="history-ring right history-trigger" v-if="!view">
          <img src="/static/history.png" @click="openHistoryModal" />
          <view>过往记录</view>
        </view>
        
        <view class="history-ring right history-trigger" v-else-if="!itemdata?.logo">
          <img src="/static/chouqian.png" @click="openDraw" />
          <view>我也想抽！</view>
        </view>
      </view>
      
    </view>
    

    <view
      v-if="showHistoryModal"
      class="history-overlay"
      @click="closeHistoryModal"
    >
      <view class="history-modal" @click.stop>
        <view class="history-modal-header">
          <text class="history-modal-title">历史零花签</text>
          <view class="history-modal-close" @click="closeHistoryModal"></view>
        </view>
        <view class="history-modal-body">
          <scroll-view scroll-y class="history-modal-list">
            <view
              v-for="(item, index) in historyRecords"
              :key="item.id"
              class="history-modal-card"
              :class="{ active: index === selectedHistoryIndex }"
              @click="handleHistoryTap(index); closeHistoryModal()"
            >
              <view class="history-modal-card-top">
                <text class="history-modal-card-title">{{ item?.slip.title }}</text>
                <text class="history-modal-card-date">{{ item.drawDate }}</text>
              </view>
              <view class="history-modal-card-bottom">
                <text class="history-modal-card-summary">{{ formatChineseOrdinal(item?.slip.id) }}签</text>
              </view>
            </view>
          </scroll-view>
        </view>
      </view>
    </view>
    
  </view>
</template>

<script>
import Request from '../../request.js'
const request = new Request().http

export default {
  name: 'FortuneDrawingPage',
  data() {
    return {
      drawState: 'idle',
	  loading: true,
      todayDate: '',
	  itemdata: '',
      id: '',
	  zodiac: '/static/zodiac/shengxiao.png',
      decorativeSticks: [],
      drawAnimationActive: false,
      drawTimer: null,
      interpretTimer: null,
      historyRecords: [],
      displayedRecord: null,
      selectedHistoryIndex: -1,
      historyScrollLeft: 0,
      showInterpretation: false,
      interpretationLoading: false,
      isTyping: false,
      isIOS: false,
      showHistoryModal: false,
      interpretationDisplayText: '',
      typewriterTimer: null,
      typewriterSpeed: 45,
      currentTheme: 'fire',
      themeOptions: [
        { value: 'metal', label: '金', preview: 'linear-gradient(135deg, #f4d38a 0%, #c7853b 100%)' },
        { value: 'wood', label: '木', preview: 'linear-gradient(135deg, #9bd893 0%, #3f9963 100%)' },
        { value: 'water', label: '水', preview: 'linear-gradient(135deg, #88c7ff 0%, #2a6bdc 100%)' },
        { value: 'fire', label: '火', preview: 'linear-gradient(135deg, #ff9c7a 0%, #d7463f 100%)' },
        { value: 'earth', label: '土', preview: 'linear-gradient(135deg, #d4b68f 0%, #8c6838 100%)' }
      ],
      themeTaglineMap: {
        metal: '日进斗金',
        water: '水到渠成',
        fire: '红红火火',
        earth: '安居乐业',
        wood: '步步生花',
        myth: '时来运转'
      },
      themeConfig: {
        metal: {
            bgStart: '#4b3307',
            bgMid: '#7d5110',
            bgEnd: '#c4881a',
            bgTail: '#f9d96e',
            panelBg: 'rgba(255, 244, 217, 0.82)',
            panelBorder: 'rgba(255, 220, 150, 0.6)',
            panelShadow: 'rgba(244, 198, 110, 0.55)',
            panelShadowSoft: 'rgba(121, 82, 24, 0.32)',
		    cardBg: 'rgb(255, 252, 246)',
            titleGradientStart: '#fff6cf',
            titleGradientMid: '#f3c241',
            titleGradientEnd: '#fffbe6',
            buttonGradientStart: '#ffeaa6',
            buttonGradientMid: '#f0c240',
            buttonGradientEnd: '#fff6d9',
            buttonText: '#5c3608',
            buttonShadow: 'rgba(240, 178, 64, 0.6)',
            tipText: 'rgba(255, 242, 218, 0.9)',
            cardBgStart: 'rgba(255, 252, 244, 0.96)',
            cardBgEnd: 'rgba(255, 247, 232, 0.96)',
            cardBorder: 'rgba(255, 224, 170, 0.6)',
            cardShadow: 'rgba(73, 47, 13, 0.22)',
            badgeGradientStart: 'rgba(255, 244, 204, 0.95)',
            badgeGradientEnd: 'rgba(237, 186, 76, 0.85)',
            badgeText: '#432402',
            textPrimary: 'rgba(226, 170, 40, 0.95)',
            textSecondary: 'rgba(226, 170, 40, 0.78)',
            textTertiary: 'rgba(255, 238, 204, 0.85)',
            tagGoodBg: 'rgba(243, 198, 96, 0.45)',
            tagGoodBorder: 'rgba(255, 224, 170, 0.5)',
            tagGoodText: '#fff8e4',
            tagCautionBg: 'rgba(181, 110, 40, 0.4)',
            tagCautionBorder: 'rgba(221, 160, 92, 0.45)',
            tagCautionText: '#ffe8d2',
            overlayBg: 'rgba(30, 18, 6, 0.7)',
            modalBg: 'rgba(255, 249, 232, 0.96)',
            modalBorder: 'rgba(236, 188, 110, 0.5)',
            modalButtonStart: '#ffe6b0',
            modalButtonEnd: '#f0bd45',
            modalButtonText: '#4a2906',
            historyChipBg: 'rgba(255, 241, 210, 0.72)',
            historyChipBorder: 'rgba(239, 196, 126, 0.5)',
            historyChipActiveBg: 'rgba(247, 212, 137, 0.85)',
            historyChipActiveBorder: 'rgba(230, 180, 98, 0.6)',
            historyChipText: 'rgba(84, 48, 10, 0.92)',
            historyChipSubtext: 'rgba(110, 70, 20, 0.75)'
          },
        wood: {
          bgStart: '#0f2418',
          bgMid: '#1a3a26',
          bgEnd: '#245238',
          bgTail: '#2f3c2a',
          panelBg: 'rgba(22, 48, 34, 0.6)',
          cardBg: 'rgb(247, 255, 244)',
          panelBorder: 'rgba(166, 210, 168, 0.22)',
          panelShadow: 'rgba(120, 190, 125, 0.45)',
          panelShadowSoft: 'rgba(10, 28, 18, 0.45)',
          titleGradientStart: '#e1f6d9',
          titleGradientMid: '#7ec683',
          titleGradientEnd: '#f0ffe6',
          buttonGradientStart: '#d9f2c7',
          buttonGradientMid: '#7fc47b',
          buttonGradientEnd: '#f1ffdd',
          buttonText: '#1f4b2d',
          buttonShadow: 'rgba(108, 178, 114, 0.45)',
          tipText: 'rgba(207, 236, 214, 0.78)',
          cardBgStart: 'rgba(26, 56, 39, 0.92)',
          cardBgEnd: 'rgba(16, 36, 27, 0.92)',
          cardBorder: 'rgba(172, 214, 174, 0.2)',
          cardShadow: 'rgba(6, 18, 12, 0.45)',
          badgeGradientStart: 'rgba(216, 247, 205, 0.85)',
          badgeGradientEnd: 'rgba(123, 196, 119, 0.7)',
          badgeText: '#1f412b',
          textPrimary: 'rgba(13, 119, 41, 0.72)',
          textSecondary: 'rgba(13, 119, 41, 0.72)',
          textTertiary: 'rgba(198, 228, 206, 0.62)',
          tagGoodBg: 'rgba(123, 196, 119, 0.38)',
          tagGoodBorder: 'rgba(173, 222, 178, 0.32)',
          tagGoodText: '#e6f7e0',
          tagCautionBg: 'rgba(87, 132, 98, 0.4)',
          tagCautionBorder: 'rgba(133, 181, 143, 0.36)',
          tagCautionText: '#d6f1de',
          overlayBg: 'rgba(7, 20, 12, 0.72)',
          modalBg: 'rgba(18, 38, 28, 0.94)',
          modalBorder: 'rgba(142, 185, 150, 0.3)',
          modalButtonStart: '#d6f2c8',
          modalButtonEnd: '#78c186',
          modalButtonText: '#173c28',
          historyChipBg: 'rgba(31, 60, 41, 0.56)',
          historyChipBorder: 'rgba(158, 206, 168, 0.16)',
          historyChipActiveBg: 'rgba(71, 111, 77, 0.76)',
          historyChipActiveBorder: 'rgba(158, 206, 168, 0.4)',
          historyChipText: 'rgba(226, 246, 229, 0.92)',
          historyChipSubtext: 'rgba(215, 242, 221, 0.7)'
        },
        water: {
          bgStart: '#0d1c32',
          bgMid: '#133458',
          bgEnd: '#1f4f7a',
          bgTail: '#1b3f63',
          panelBg: 'rgba(18, 46, 72, 0.62)',
          cardBg: 'rgb(244, 249, 254)',
          panelBorder: 'rgba(150, 195, 255, 0.22)',
          panelShadow: 'rgba(86, 150, 221, 0.45)',
          panelShadowSoft: 'rgba(10, 20, 36, 0.45)',
          titleGradientStart: '#d2e8ff',
          titleGradientMid: '#5c9be6',
          titleGradientEnd: '#eaf4ff',
          buttonGradientStart: '#b8e0ff',
          buttonGradientMid: '#4b8fe1',
          buttonGradientEnd: '#e2f2ff',
          buttonText: '#113a64',
          buttonShadow: 'rgba(82, 146, 215, 0.45)',
          tipText: 'rgba(198, 226, 255, 0.8)',
          cardBgStart: 'rgba(24, 54, 82, 0.94)',
          cardBgEnd: 'rgba(17, 38, 62, 0.94)',
          cardBorder: 'rgba(132, 180, 232, 0.24)',
          cardShadow: 'rgba(4, 14, 24, 0.48)',
          badgeGradientStart: 'rgba(184, 224, 255, 0.88)',
          badgeGradientEnd: 'rgba(86, 150, 221, 0.72)',
          badgeText: '#0f2f50',
          textPrimary: 'rgba(16, 120, 231, 0.78)',
          textSecondary: 'rgba(16, 120, 231, 0.78)',
          textTertiary: 'rgba(185, 210, 240, 0.68)',
          tagGoodBg: 'rgba(104, 170, 232, 0.38)',
          tagGoodBorder: 'rgba(158, 202, 255, 0.36)',
          tagGoodText: '#e4f1ff',
          tagCautionBg: 'rgba(80, 120, 166, 0.46)',
          tagCautionBorder: 'rgba(126, 167, 210, 0.38)',
          tagCautionText: '#d8ecff',
          overlayBg: 'rgba(6, 16, 30, 0.76)',
          modalBg: 'rgba(15, 34, 56, 0.95)',
          modalBorder: 'rgba(108, 162, 218, 0.32)',
          modalButtonStart: '#bde3ff',
          modalButtonEnd: '#4c8fe3',
          modalButtonText: '#0d2c4e',
          historyChipBg: 'rgba(27, 56, 82, 0.58)',
          historyChipBorder: 'rgba(144, 189, 242, 0.2)',
          historyChipActiveBg: 'rgba(53, 96, 138, 0.78)',
          historyChipActiveBorder: 'rgba(144, 189, 242, 0.45)',
          historyChipText: 'rgba(220, 239, 255, 0.95)',
          historyChipSubtext: 'rgba(198, 226, 255, 0.8)'
        },
        fire: {
          bgStart: '#2a0f14',
          bgMid: '#3f1a1e',
          bgEnd: '#61251d',
          bgTail: '#7c2f21',
          panelBg: 'rgba(66, 24, 21, 0.62)',
          cardBg: 'rgb(255, 245, 244)',
          panelBorder: 'rgba(255, 173, 150, 0.24)',
          panelShadow: 'rgba(220, 102, 78, 0.48)',
          panelShadowSoft: 'rgba(32, 10, 8, 0.5)',
          titleGradientStart: '#ffd9c1',
          titleGradientMid: '#f16b4f',
          titleGradientEnd: '#ffe8d9',
          buttonGradientStart: '#ffc6a3',
          buttonGradientMid: '#f36b4d',
          buttonGradientEnd: '#ffe2ce',
          buttonText: '#601f16',
          buttonShadow: 'rgba(230, 104, 80, 0.48)',
          tipText: 'rgba(255, 219, 206, 0.76)',
          cardBgStart: 'rgba(83, 30, 27, 0.94)',
          cardBgEnd: 'rgba(52, 18, 16, 0.94)',
          cardBorder: 'rgba(255, 187, 168, 0.26)',
          cardShadow: 'rgba(28, 8, 6, 0.55)',
          badgeGradientStart: 'rgba(255, 199, 168, 0.88)',
          badgeGradientEnd: 'rgba(240, 110, 82, 0.78)',
          badgeText: '#4a120d',
          textPrimary: 'rgba(195, 57, 15, 0.76)',
          textSecondary: 'rgba(195, 57, 15, 0.76)',
          textTertiary: 'rgba(255, 204, 186, 0.66)',
          tagGoodBg: 'rgba(240, 130, 90, 0.42)',
          tagGoodBorder: 'rgba(255, 188, 162, 0.35)',
          tagGoodText: '#ffe1d5',
          tagCautionBg: 'rgba(160, 68, 52, 0.5)',
          tagCautionBorder: 'rgba(210, 100, 80, 0.38)',
          tagCautionText: '#ffd8cf',
          overlayBg: 'rgba(32, 8, 6, 0.75)',
          modalBg: 'rgba(58, 20, 17, 0.95)',
          modalBorder: 'rgba(236, 132, 102, 0.36)',
          modalButtonStart: '#ffc7a6',
          modalButtonEnd: '#f06744',
          modalButtonText: '#4a140d',
          historyChipBg: 'rgba(78, 28, 24, 0.62)',
          historyChipBorder: 'rgba(245, 166, 142, 0.22)',
          historyChipActiveBg: 'rgba(120, 46, 34, 0.78)',
          historyChipActiveBorder: 'rgba(239, 148, 120, 0.48)',
          historyChipText: 'rgba(255, 224, 214, 0.94)',
          historyChipSubtext: 'rgba(255, 208, 192, 0.74)'
        },
        myth: {
          bgStart: '#2a0f14',
          bgMid: '#3f1a1e',
          bgEnd: '#61251d',
          bgTail: '#7c2f21',
          panelBg: 'rgba(66, 24, 21, 0.62)',
          cardBg: 'rgb(255, 245, 244)',
          panelBorder: 'rgba(255, 173, 150, 0.24)',
          panelShadow: 'rgba(220, 102, 78, 0.48)',
          panelShadowSoft: 'rgba(32, 10, 8, 0.5)',
          titleGradientStart: '#ffd9c1',
          titleGradientMid: '#f16b4f',
          titleGradientEnd: '#ffe8d9',
          buttonGradientStart: '#ffc6a3',
          buttonGradientMid: '#f36b4d',
          buttonGradientEnd: '#ffe2ce',
          buttonText: '#601f16',
          buttonShadow: 'rgba(230, 104, 80, 0.48)',
          tipText: 'rgba(255, 219, 206, 0.76)',
          cardBgStart: 'rgba(83, 30, 27, 0.94)',
          cardBgEnd: 'rgba(52, 18, 16, 0.94)',
          cardBorder: 'rgba(255, 187, 168, 0.26)',
          cardShadow: 'rgba(28, 8, 6, 0.55)',
          badgeGradientStart: 'rgba(255, 199, 168, 0.88)',
          badgeGradientEnd: 'rgba(240, 110, 82, 0.78)',
          badgeText: '#4a120d',
          textPrimary: 'rgba(195, 57, 15, 0.76)',
          textSecondary: 'rgba(195, 57, 15, 0.76)',
          textTertiary: 'rgba(255, 204, 186, 0.66)',
          tagGoodBg: 'rgba(240, 130, 90, 0.42)',
          tagGoodBorder: 'rgba(255, 188, 162, 0.35)',
          tagGoodText: '#ffe1d5',
          tagCautionBg: 'rgba(160, 68, 52, 0.5)',
          tagCautionBorder: 'rgba(210, 100, 80, 0.38)',
          tagCautionText: '#ffd8cf',
          overlayBg: 'rgba(32, 8, 6, 0.75)',
          modalBg: 'rgba(58, 20, 17, 0.95)',
          modalBorder: 'rgba(236, 132, 102, 0.36)',
          modalButtonStart: '#ffc7a6',
          modalButtonEnd: '#f06744',
          modalButtonText: '#4a140d',
          historyChipBg: 'rgba(78, 28, 24, 0.62)',
          historyChipBorder: 'rgba(245, 166, 142, 0.22)',
          historyChipActiveBg: 'rgba(120, 46, 34, 0.78)',
          historyChipActiveBorder: 'rgba(239, 148, 120, 0.48)',
          historyChipText: 'rgba(255, 224, 214, 0.94)',
          historyChipSubtext: 'rgba(255, 208, 192, 0.74)'
        },
        earth: {
          bgStart: '#1d150d',
          bgMid: '#2c2316',
          bgEnd: '#3b2d1a',
          bgTail: '#4a3620',
          panelBg: 'rgba(53, 42, 28, 0.62)',
          cardBg: 'rgb(255, 249, 244)',
          panelBorder: 'rgba(224, 198, 158, 0.22)',
          panelShadow: 'rgba(190, 146, 86, 0.45)',
          panelShadowSoft: 'rgba(24, 16, 8, 0.48)',
          titleGradientStart: '#f3e0c4',
          titleGradientMid: '#c48a45',
          titleGradientEnd: '#f8ebd3',
          buttonGradientStart: '#f1d4a8',
          buttonGradientMid: '#c99752',
          buttonGradientEnd: '#f8e6c8',
          buttonText: '#503210',
          buttonShadow: 'rgba(197, 151, 82, 0.45)',
          tipText: 'rgba(237, 220, 196, 0.78)',
          cardBgStart: 'rgba(64, 48, 30, 0.94)',
          cardBgEnd: 'rgba(43, 30, 20, 0.94)',
          cardBorder: 'rgba(217, 188, 140, 0.24)',
          cardShadow: 'rgba(22, 14, 6, 0.5)',
          badgeGradientStart: 'rgba(242, 214, 170, 0.88)',
          badgeGradientEnd: 'rgba(196, 147, 82, 0.72)',
          badgeText: '#4c3414',
          textPrimary: 'rgba(170, 131, 11, 0.78)',
          textSecondary: 'rgba(170, 131, 11, 0.78)',
          textTertiary: 'rgba(219, 198, 166, 0.66)',
          tagGoodBg: 'rgba(201, 155, 90, 0.4)',
          tagGoodBorder: 'rgba(236, 205, 157, 0.36)',
          tagGoodText: '#f6e6ce',
          tagCautionBg: 'rgba(141, 98, 52, 0.46)',
          tagCautionBorder: 'rgba(188, 146, 102, 0.4)',
          tagCautionText: '#f1dfc8',
          overlayBg: 'rgba(28, 20, 12, 0.74)',
          modalBg: 'rgba(52, 40, 26, 0.95)',
          modalBorder: 'rgba(208, 173, 126, 0.34)',
          modalButtonStart: '#f3dab3',
          modalButtonEnd: '#c79552',
          modalButtonText: '#4a2f12',
          historyChipBg: 'rgba(70, 52, 30, 0.6)',
          historyChipBorder: 'rgba(224, 190, 140, 0.22)',
          historyChipActiveBg: 'rgba(108, 78, 42, 0.78)',
          historyChipActiveBorder: 'rgba(217, 181, 128, 0.42)',
          historyChipText: 'rgba(244, 224, 196, 0.9)',
          historyChipSubtext: 'rgba(229, 204, 168, 0.72)'
        }
      },
      flag:0,
      shake : 1800,
      last_update : 0,
      x : 0,
      y : 0,
      z : 0,
      last_x : 0,
      last_y : 0,
      last_z : 0,
	  uid: 0,
	  view: false,
      hasToday: false,
	  needAuth: false,
      shakeListenerAttached: false,
      boundDeviceMotionHandler: null,
      showSplash: true,
      splashLeaving: false,
      splashTimer: null,
      splashCleanupTimer: null,
      splashFailsafeTimer: null
    }
  },
  computed: {
    activeRecord() {
      return this.displayedRecord
    },
    todayDisplay() {
      return this.todayDate ? this.formatDisplayDate(this.todayDate) : ''
    },
    titleGradientStyle() {
      const theme = this.themeConfig[this.currentTheme] || this.themeConfig.fire
      return {
        background: `linear-gradient(135deg, ${theme.titleGradientStart}, ${theme.titleGradientMid} 45%, ${theme.titleGradientEnd})`,
        backgroundClip: 'text',
        WebkitBackgroundClip: 'text',
        color: 'transparent',
        WebkitTextFillColor: 'transparent'
      }
    },
    themeStyleVars() {
      const theme = this.themeConfig[this.currentTheme] || this.themeConfig.fire || {}
      return {
        '--bg-start': theme.bgStart,
        '--bg-mid': theme.bgMid,
        '--card-bg': theme.cardBg,
        '--bg-end': theme.bgEnd,
        '--bg-tail': theme.bgTail,
        '--panel-bg': theme.panelBg,
        '--panel-border': theme.panelBorder,
        '--panel-shadow': theme.panelShadow,
        '--panel-shadow-soft': theme.panelShadowSoft,
        '--title-gradient-start': theme.titleGradientStart,
        '--title-gradient-mid': theme.titleGradientMid,
        '--title-gradient-end': theme.titleGradientEnd,
        '--button-gradient-start': theme.buttonGradientStart,
        '--button-gradient-mid': theme.buttonGradientMid,
        '--button-gradient-end': theme.buttonGradientEnd,
        '--button-text': theme.buttonText,
        '--button-shadow': theme.buttonShadow,
        '--tip-text': theme.tipText,
        '--card-bg-start': theme.cardBgStart,
        '--card-bg-end': theme.cardBgEnd,
        '--card-border': theme.cardBorder,
        '--card-shadow': theme.cardShadow,
        '--badge-gradient-start': theme.badgeGradientStart,
        '--badge-gradient-end': theme.badgeGradientEnd,
        '--badge-text': theme.badgeText,
        '--text-primary': theme.textPrimary,
        '--text-secondary': theme.textSecondary,
        '--text-tertiary': theme.textTertiary,
        '--tag-good-bg': theme.tagGoodBg,
        '--tag-good-border': theme.tagGoodBorder,
        '--tag-good-text': theme.tagGoodText,
        '--tag-caution-bg': theme.tagCautionBg,
        '--tag-caution-border': theme.tagCautionBorder,
        '--tag-caution-text': theme.tagCautionText,
        '--overlay-bg': theme.overlayBg,
        '--modal-bg': theme.modalBg,
        '--modal-border': theme.modalBorder,
        '--modal-button-start': theme.modalButtonStart,
        '--modal-button-end': theme.modalButtonEnd,
        '--modal-button-text': theme.modalButtonText,
        '--history-chip-bg': theme.historyChipBg,
        '--history-chip-border': theme.historyChipBorder,
        '--history-chip-active-bg': theme.historyChipActiveBg,
        '--history-chip-active-border': theme.historyChipActiveBorder,
        '--history-chip-text': theme.historyChipText,
        '--history-chip-subtext': theme.historyChipSubtext
      }
    },
    shareCanvasInlineStyle() {
      return `width:${this.shareCanvasWidth}rpx;height:${this.shareCanvasHeight}rpx;`
    },
    brandDisplayName() {
      return this.itemdata?.brandName || this.itemdata?.storeName || this.itemdata?.ownerName || '有围生肖花钱'
    }
  },
  onLoad(options) {
	// options.uid = '81b6dadd-28c5-4ba8-b306-9944c857e2af'
	
	if(options.view) {
		this.view = true
	}
    this.initializeBaseData(options.uid)
    this.armSplashFailsafe()
	this.uid = options.uid
	
	const platform = uni.getSystemInfoSync().platform
	if(platform == 'ios'){
		this.isIOS = true
	}
	if(this.isIOS) {
		uni.loadFontFace({
		  family: 'LingShouCalligraphy',
		  source: 'url("https://vibe01.com/font.woff2")'
		})
	} else {
		uni.loadFontFace({
		  family: 'LingShouCalligraphy',
		  source: 'url("https://vibe01.com/font.ttf")'
		})
	}
  },
  onUnload() {
    this.clearTimers()
    this.teardownShakeListener()
    this.clearSplashTimers()
  },
  methods: {
    shareApplication() {
		},
    formatChineseOrdinal(value) {
      const safeValue = value === undefined || value === null ? '' : String(value)
      const trimmedValue = safeValue.trim()
      if (!trimmedValue) {
        return ''
      }
      if (trimmedValue.startsWith('第')) {
        return trimmedValue
      }
      const numericValue = Number(trimmedValue)
      if (!Number.isFinite(numericValue)) {
        return `第${trimmedValue}`
      }
      if (numericValue === 0) {
        return '第零'
      }
      if (numericValue < 0) {
        return `第${numericValue}`
      }
      const integerValue = Math.floor(numericValue)
      const cnNums = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九']
      const cnUnits = ['', '十', '百', '千']
      const cnSectionUnits = ['', '万', '亿', '兆']
      const convertSection = (section) => {
        const originalSection = section
        let sectionStr = ''
        let zeroPending = false
        for (let i = 3; i >= 0; i--) {
          const unitBase = Math.pow(10, i)
          const digit = Math.floor(section / unitBase)
          section %= unitBase
          if (digit === 0) {
            if (sectionStr && !zeroPending) {
              zeroPending = true
            }
          } else {
            if (zeroPending) {
              sectionStr += cnNums[0]
              zeroPending = false
            }
            sectionStr += cnNums[digit] + cnUnits[i]
          }
        }
        if (originalSection >= 10 && originalSection < 20) {
          sectionStr = sectionStr.replace(/^一十/, '十')
        }
        return sectionStr || cnNums[0]
      }
      let remaining = integerValue
      let sectionIndex = 0
      let result = ''
      let zeroGap = false
      while (remaining > 0) {
        const section = remaining % 10000
        const hasMoreSections = Math.floor(remaining / 10000) > 0
        if (section !== 0) {
          const sectionStr = convertSection(section)
          const suffix = result ? (zeroGap ? `${cnNums[0]}${result}` : result) : ''
          result = `${sectionStr}${cnSectionUnits[sectionIndex]}${suffix}`
          zeroGap = hasMoreSections && (section < 1000 || section % 1000 === 0)
        } else {
          if (result) {
            zeroGap = true
          }
        }
        remaining = Math.floor(remaining / 10000)
        sectionIndex += 1
      }
      result = result
        .replace(/零+/g, '零')
        .replace(/零(万|亿|兆)/g, '$1')
        .replace(/零$/g, '')
        .replace(/^零/, '')
      if (result.startsWith('一十')) {
        result = result.slice(1)
      }
      return `第${result || cnNums[0]}`
    },
    armSplashFailsafe() {
      if (this.splashFailsafeTimer) {
        clearTimeout(this.splashFailsafeTimer)
      }
      this.splashFailsafeTimer = setTimeout(() => {
        this.scheduleSplashDismiss(0)
      }, 4800)
    },
    scheduleSplashDismiss(delay = 600) {
      if (!this.showSplash || this.splashLeaving) {
        return
      }
      if (this.splashTimer) {
        clearTimeout(this.splashTimer)
        this.splashTimer = null
      }
      this.splashTimer = setTimeout(() => {
        this.splashLeaving = true
        if (this.splashCleanupTimer) {
          clearTimeout(this.splashCleanupTimer)
        }
        this.splashCleanupTimer = setTimeout(() => {
          // this.showSplash = false
        }, 1020)
      }, Math.max(delay, 0))
    },
    clearSplashTimers() {
      if (this.splashTimer) {
        clearTimeout(this.splashTimer)
        this.splashTimer = null
      }
      if (this.splashCleanupTimer) {
        clearTimeout(this.splashCleanupTimer)
        this.splashCleanupTimer = null
      }
      if (this.splashFailsafeTimer) {
        clearTimeout(this.splashFailsafeTimer)
        this.splashFailsafeTimer = null
      }
    },
    setupShakeDetection() {
		// #ifdef MP-WEIXIN
			this.attachDeviceMotionListener()
		// #endif
    },

    deviceMotionHandler(eventData) {
      if(this.flag==0){
        var acceleration = eventData.accelerationIncludingGravity,
          currTime = new Date().valueOf(),
          diffTime = currTime - this.last_update;
              
        if (diffTime > 100) {
          this.last_update = currTime;
          this.x = acceleration.x;
          this.y = acceleration.y;
          this.z = acceleration.z;
          var speed = Math.abs(this.x + this.y + this.z - this.last_x - this.last_y - this.last_z) / diffTime * 10000
          if (speed > this.shake) {
            this.startDrawing()
          }
          this.last_x = this.x;
          this.last_y = this.y;
          this.last_z = this.z;
        }
      }
      
    },
	iosGrantedTips() {
	// #ifdef H5 || MP-WEIXIN
		  this.startDrawing()
	// #endif
	},
	ios13granted() {
		DeviceMotionEvent.requestPermission().then((permissionState) => {
			if (permissionState === 'granted') {
				window.addEventListener('devicemotion', this.deviceMotionHandler, true);
			}
		}).catch((error) => {
			alert(error)
		})
	},

    attachDeviceMotionListener() {
	  uni.startAccelerometer();
	  uni.onAccelerometerChange((res) => {
		if (res.x > 2 || res.y > 2 || res.z > 2) {
			if (!this.loading) {
				this.startDrawing()
				// this.loading = true
			}
		}		
	  });
    },
    teardownShakeListener() {
      uni.stopAccelerometer();
    },
	resolveZodiacByBirthday(dateStr) {
	  if (!dateStr) {
	    return null
	  }
	  const date = new Date(dateStr.replace(/-/g, '/'))
	  if (Number.isNaN(date.getTime())) {
	    return null
	  }
	  const year = date.getFullYear()
	  const zodiacList = ['鼠','牛','虎','兔','龙','蛇','马','羊','猴','鸡','狗','猪']
	  const baseYear = 1900
	  const index = (year - baseYear) % 12
	  const zodiac = zodiacList[index >= 0 ? index : (index + 12) % 12]
	  this.resolveGuardianAsset(zodiac)
	},
	resolveGuardianAsset(identifier) {
	  if (!identifier) {
	    return '/static/zodiac/shengxiao.png'
	  }
	  const raw = identifier.toString().replace(/生肖|守护|灵兽|属|座/g, '').trim()
	  const lower = raw.toLowerCase()
	  const chineseMap = {
	    鼠: 'shengxiao',
	    牛: 'niuxiao',
	    虎: 'hushengxiao',
	    兔: 'tuxiao',
	    龙: 'shengxiao_1',
	    蛇: 'sheshengxiao',
	    马: 'mashengxiao',
	    羊: 'yangshengxiao',
	    猴: 'houshengxiao',
	    鸡: 'jishengxiao',
	    狗: 'gou',
	    猪: 'zhushengxiao'
	  }
	  const englishMap = {
	    rat: 'shengxiao',
	    mouse: 'shengxiao',
	    ox: 'niuxiao',
	    cow: 'niuxiao',
	    tiger: 'hushengxiao',
	    rabbit: 'tuxiao',
	    hare: 'tuxiao',
	    dragon: 'shengxiao_1',
	    snake: 'sheshengxiao',
	    horse: 'mashengxiao',
	    goat: 'yangshengxiao',
	    sheep: 'yangshengxiao',
	    ram: 'yangshengxiao',
	    monkey: 'houshengxiao',
	    rooster: 'jishengxiao',
	    chicken: 'jishengxiao',
	    dog: 'gou',
	    pig: 'zhushengxiao',
	    boar: 'zhushengxiao'
	  }
	  if (chineseMap[raw]) {
	    this.zodiac = `/static/zodiac/${chineseMap[raw]}.png`
	  } else if (englishMap[lower]) {
	    this.zodiac = `/static/zodiac/${englishMap[lower]}.png`
	  } else {
		this.zodiac = '/static/zodiac/shengxiao.png'
	  }
	},
	
    async initializeBaseData(uid) {
	  if(!uid) {
		const stored_uid = uni.getStorageSync('uid')
		if(!stored_uid) {
        this.scheduleSplashDismiss(0)
			uni.redirectTo({
			  url: '/pages/index/index'
			})
			return
		}
		uid = stored_uid
	  }
	  
	  let res_data = await request({
		url: "/api/items/find-by-uid",
		method: "POST",
		data: { 
		  uid
		},
		hideLoading: true
	  })
	  this.loading = false
      // 移除自动关闭，等待用户点击
      if(res_data?.uid) {

		this.uid = uid
		if(!this.view) {
			uni.setStorageSync('uid', uid)
		}
		
        if(!res_data.active) {
          this.scheduleSplashDismiss(0)
          uni.redirectTo({
            url: '/pages/index/index?uid=' + res_data?.uid
          })
        }
        this.itemdata = res_data
        this.id = res_data?.id
        this.currentTheme = res_data?.theme || 'fire'
		    // #ifdef MP-WEIXIN
        uni.setBackgroundColor({
            backgroundColor: this.themeConfig[this.currentTheme].bgStart,
            backgroundColorTop: this.themeConfig[this.currentTheme].bgStart,
            backgroundColorBottom: this.themeConfig[this.currentTheme].bgEnd
        });
		    // #endif

	    this.resolveZodiacByBirthday(res_data.ownerBirthday)
      } else {
        this.scheduleSplashDismiss(0)
        uni.redirectTo({
          url: '/pages/index/index'
        })
      }
	  
	  
	const lunar = await request({
	  url: "/api/fortune/lunar",
	  method: "POST",
	  data: { 
		itemId: this.id
	  },
	  hideLoading: true
	})
	console.log(lunar)
	this.lunarData = lunar || null
	
      this.todayDate = this.formatDate(new Date())
      this.decorativeSticks = Array.from({ length: 18 }, (_, index) => index)
      this.queryHistory(true)
    },
    restoreTheme() {
      try {
        if (uni.getStorageSync) {
          const storedTheme = uni.getStorageSync('fortune_theme')
          if (storedTheme && this.themeConfig[storedTheme]) {
            this.currentTheme = storedTheme
          }
        }
      } catch (error) {
        // 忽略本地存储读取异常
      }
    },
    async queryHistory(firsttime = false) {
      let res_data = await request({
        url: "/api/fortune/history",
        method: "POST",
        data: { 
          itemId: this.id
        },
        hideLoading: true
      })
      this.selectedHistoryIndex = -1
      const list = res_data?.records || []
      this.hasToday = false
      if(Array.isArray(list)) {
        for(let i=0; i<list.length; i++) {
          if(!list[i]?.slip) continue
          list[i].poemLines = list[i].slip.originalText.replace('。', '').split('；').reverse()
          const rawOrder = list[i].slip?.id
          list[i].drawNum = this.formatChineseOrdinal(rawOrder)
          // 判断是今天
          if(new Date().toLocaleDateString() == new Date(list[i].drawDate).toLocaleDateString()) {
            this.hasToday = true
            setTimeout(() => {
              this.setActiveHistory(i)
            })
          }
        }
      }
      this.historyRecords.push(...list)
      this.displayedRecord = null
      this.showInterpretation = false
      if (!this.hasToday) {
        this.setupShakeDetection()
      } else {
        this.teardownShakeListener()
      }
    },
    startDrawing() {
      if (this.drawState === 'drawing') {
        return
      }
      this.showInterpretation = false
      this.teardownShakeListener()
      this.drawState = 'drawing'
      this.drawAnimationActive = true
      this.displayedRecord = null
      this.selectedHistoryIndex = -1
      this.clearTimers()
      this.drawTimer = setTimeout(async () => {
        const signature = await this.generateSignature()
        if (!signature) {
          this.drawState = 'idle'
          this.drawAnimationActive = false
          if (!this.hasToday && typeof window !== 'undefined' && 'DeviceMotionEvent' in window) {
            this.setupShakeDetection()
          }
          return
        }
        this.upsertHistory(signature)
        this.displayedRecord = signature
        this.selectedHistoryIndex = this.historyRecords.findIndex(
          (item) => item.drawDate === signature.drawDate
        )
        this.drawState = 'done'
        this.drawAnimationActive = false
        this.hasToday = true
      }, 5600)
    },
    async generateSignature() {
      const res_data = await request({
        url: "/api/fortune/draw",
        method: "POST",
        data: { 
          itemId: this.id
        },
        hideLoading: true
      })
      if(res_data?.message) {
        uni.showToast({
          title: res_data.message,
          icon: 'error'
        });
        return
      } 
      res_data.poemLines = res_data?.slip.originalText.replace('。', '').split('；').reverse()
      const signatureOrder = res_data?.slip.id || 0
      res_data.drawNum = this.formatChineseOrdinal(signatureOrder)
	  
      this.share = {
        title: '今日零花签：' + res_data?.slip.title,
        path: `/pages/homepage/homepage?uid=${this.uid}&view=true`,
        imageUrl: `https://itemverse-1302328644.cos.ap-guangzhou.myqcloud.com/cards/${this.currentTheme}.jpg`
      }
      this.historyRecords.unshift(res_data)
      return res_data
    },
    upsertHistory(record) {
      const existingIndex = this.historyRecords.findIndex((item) => item.drawDate === record.drawDate)
      if (existingIndex > -1) {
        this.historyRecords.splice(existingIndex, 1, record)
      } else {
        this.historyRecords.unshift(record)
      }
      this.historyRecords = [...this.historyRecords]
    },
    handleHistoryTap(index) {
      this.setActiveHistory(index)
    },
    openHistoryModal() {
      if (!this.historyRecords.length) {
        return
      }
      this.showHistoryModal = true
    },
	openDraw() {
		const myUID = uni.getStorageSync('uid')
		if(myUID && false) {
			uni.redirectTo({ url: `/pages/homepage/homepage?uid=${this.uid}` })
			return
		}
		uni.navigateTo({
			url: '/pages/homepage/draw'
		})
	},
    closeHistoryModal() {
      this.showHistoryModal = false
    },
    setActiveHistory(index) {
      if (Number.isNaN(index) || index < 0 || index >= this.historyRecords.length) {
        return
      }
	  
      this.selectedHistoryIndex = index
      this.displayedRecord = this.historyRecords[index]
	  this.todayDate = this.displayedRecord?.drawDate
	  
	  this.share = {
	  	title: '今日零花签：' + this.displayedRecord?.slip.title,
	  	path: `/pages/homepage/homepage?uid=${this.uid}&view=true`,
		  imageUrl: `https://itemverse-1302328644.cos.ap-guangzhou.myqcloud.com/cards/${this.currentTheme}.jpg`
	  }
      this.showInterpretation = false
      this.interpretationLoading = false
      this.isTyping = false
      this.interpretationDisplayText = ''
      this.clearInterpretTimer()
      this.clearTypewriter()
      if (this.drawState !== 'done') {
        this.drawState = 'done'
      }
    },
    openInterpretation() {
      if (this.showInterpretation) {
        this.closeInterpretation()
        return
      }
      this.showInterpretation = true
      this.interpretationLoading = true
      this.isTyping = false
      this.interpretationDisplayText = ''
      this.clearInterpretTimer()
      this.clearTypewriter()

      const todayKey = this.todayDate
      const cacheKey = `${this.id}_interpretation_${todayKey}`
      let cached = ''
      try {
        cached = uni.getStorageSync(cacheKey)
      } catch (error) {
        cached = ''
      }
      if (cached) {
        this.interpretationDisplayText = cached
        this.interpretationLoading = false
        this.isTyping = false
      } else {
        this.interpretTimer = setTimeout(() => {
          this.interpretationLoading = false
          this.startTypewriter()
        }, 2300)
      }
    },
    startTypewriter() {
      const fullText = this.activeRecord?.slip?.interpretationText || ''
      if (!fullText) {
        this.interpretationDisplayText = ''
        this.isTyping = false
        return
      }
      const todayKey = this.todayDate
      const cacheKey = `${this.id}_interpretation_${todayKey}`
      this.isTyping = true
      this.interpretationDisplayText = ''
      let currentIndex = 0
      this.typewriterTimer = setInterval(() => {
        if (currentIndex >= fullText.length) {
          this.clearTypewriter()
          this.isTyping = false
          try {
            uni.setStorageSync(cacheKey, fullText)
          } catch (error) {
            // ignore storage errors
          }
          return
        }
        const nextSlice = fullText.slice(currentIndex, currentIndex + 2)
        this.interpretationDisplayText += nextSlice
        currentIndex += nextSlice.length
      }, this.typewriterSpeed)
    },
    closeInterpretation() {
      this.showInterpretation = false
      this.interpretationLoading = false
      this.isTyping = false
      this.clearInterpretTimer()
      this.clearTypewriter()
    },
    computeHistoryScrollOffset() {
      const chipWidth = 180
      const gap = 20
      const totalChips = this.historyRecords.length
      if (totalChips <= 0) {
        return 0
      }
      const trackWidth = totalChips * chipWidth + Math.max(totalChips - 1, 0) * gap
      const visibleWidth = 750 - 2 * 48
      return Math.max(trackWidth - visibleWidth, 0)
    },
    clearTimers() {
      if (this.drawTimer) {
        clearTimeout(this.drawTimer)
        this.drawTimer = null
      }
      this.clearInterpretTimer()
      this.clearTypewriter()
    },
    clearInterpretTimer() {
      if (this.interpretTimer) {
        clearTimeout(this.interpretTimer)
        this.interpretTimer = null
      }
    },
    clearTypewriter() {
      if (this.typewriterTimer) {
        clearInterval(this.typewriterTimer)
        this.typewriterTimer = null
      }
    },
    startTypewriter() {
      const fullText = this.activeRecord?.slip?.interpretationText || ''
      if (!fullText) {
        this.interpretationDisplayText = ''
        this.isTyping = false
        return
      }
      const todayKey = this.todayDate
      const cacheKey = `${this.id}_interpretation_${todayKey}`
      this.isTyping = true
      this.interpretationDisplayText = ''
      let currentIndex = 0
      this.typewriterTimer = setInterval(() => {
        if (currentIndex >= fullText.length) {
          this.clearTypewriter()
          this.isTyping = false
          try {
            uni.setStorageSync(cacheKey, fullText)
          } catch (error) {
            // ignore storage errors
          }
          return
        }
        this.interpretationDisplayText += fullText[currentIndex]
        currentIndex += 1
      }, this.typewriterSpeed)
    },
    formatDate(input) {
      const date = input instanceof Date ? input : new Date(input)
      const year = date.getFullYear()
      const month = `${date.getMonth() + 1}`.padStart(2, '0')
      const day = `${date.getDate()}`.padStart(2, '0')
      return `${year}-${month}-${day}`
    },
    formatDisplayDate(dateStr) {
      const date = new Date(dateStr.replace(/-/g, '/'))
      const month = date.getMonth() + 1
      const day = date.getDate()
      return `${month}月${day}日`
    },
    offsetDate(offset) {
      const date = new Date()
      date.setDate(date.getDate() + offset)
      return this.formatDate(date)
    }
  }
}
</script>


<style lang="scss" scoped>
@font-face {
	font-family: 'LingShouCalligraphy';
	src: url('https://vibe01.com/font.ttf') format('truetype');
}
body {
	-webkit-font-smoothing: antialiased;
	-moz-osx-font-smoothing: grayscale;
	background: linear-gradient(160deg, var(--bg-start) 0%, var(--bg-mid) 35%, var(--bg-end) 70%, var(--bg-tail) 100%);
}

.fortune-page {
  position: relative;
  min-height: 100vh;
  width: 100%;
  display: flex;
  justify-content: center;
  overflow: hidden;
  background: linear-gradient(160deg, var(--bg-start) 0%, var(--bg-mid) 35%, var(--bg-end) 70%, var(--bg-tail) 100%);
  --bg-start: #0f1f33;
  --bg-mid: #152a41;
  --bg-end: #2a3c54;
  --bg-tail: #48352e;
  --panel-bg: rgba(21, 35, 53, 0.6);
  --panel-border: rgba(255, 222, 173, 0.18);
  --panel-shadow: rgba(231, 185, 96, 0.45);
  --panel-shadow-soft: rgba(10, 12, 24, 0.45);
  --button-gradient-start: #f7d49e;
  --button-gradient-mid: #de9f61;
  --button-gradient-end: #f8e9c8;
  --button-text: #4a2d17;
  --button-shadow: rgba(222, 159, 97, 0.45);
  --tip-text: rgba(249, 244, 238, 0.76);
  --card-bg-start: rgba(36, 48, 69, 0.92);
  --card-bg-end: rgba(22, 29, 45, 0.92);
  --card-border: rgba(255, 215, 173, 0.18);
  --card-shadow: rgba(6, 10, 18, 0.45);
  --badge-gradient-start: rgba(255, 230, 180, 0.8);
  --badge-gradient-end: rgba(226, 166, 116, 0.7);
  --badge-text: #42210b;
  --text-primary: #f9f4ee;
  --text-secondary: rgba(249, 244, 238, 0.7);
  --text-tertiary: rgba(255, 235, 210, 0.64);
  --tag-good-bg: rgba(222, 181, 120, 0.5);
  --tag-good-border: rgba(255, 224, 188, 0.45);
  --tag-good-text: #fbe9c2;
  --tag-caution-bg: rgba(114, 58, 50, 0.5);
  --tag-caution-border: rgba(213, 130, 96, 0.4);
  --tag-caution-text: #f6d1c0;
  --overlay-bg: rgba(10, 14, 24, 0.72);
  --modal-bg: rgba(20, 28, 44, 0.95);
  --modal-border: rgba(215, 176, 132, 0.3);
  --modal-button-start: #f5d7a5;
  --modal-button-end: #d89f66;
  --modal-button-text: #432310;
  --history-chip-bg: rgba(32, 42, 59, 0.58);
  --history-chip-border: rgba(255, 224, 188, 0.12);
  --history-chip-active-bg: rgba(78, 54, 42, 0.78);
  --history-chip-active-border: rgba(224, 188, 144, 0.4);
  --history-chip-text: rgba(255, 243, 220, 0.9);
  --history-chip-subtext: rgba(255, 243, 220, 0.66);
}

.splash-overlay {
  position: fixed;
  inset: 0;
  z-index: 8;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.splash-overlay--leaving {
  opacity: 0;
  transform: scale(1.03);
  pointer-events: none;
}

.splash-content {
  width: 460rpx;
  padding: 68rpx 36rpx 56rpx;
  border-radius: 48rpx;
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 38rpx 90rpx rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 30rpx;
  position: relative;
  overflow: hidden;
  animation: splashFloat 2.6s ease-in-out infinite;
}

.splash-ring {
  position: absolute;
  width: 360rpx;
  height: 360rpx;
  border-radius: 50%;
  border: 2rpx solid rgba(255, 163, 120, 0.35);
  animation: splashPulse 2.2s ease-in-out infinite;
}

.splash-logo,
.splash-zodiac {
  z-index: 1;
}

.splash-zodiac-logo {
  height: 130px;
}

.splash-logo {
  width: 170rpx;
  height: 170rpx;
  object-fit: contain;
  animation: splashFadeSlide 1.1s ease both;
}

.splash-divider {
  width: 90rpx;
  height: 2rpx;
  background: linear-gradient(90deg, rgba(255, 173, 130, 0), rgba(255, 173, 130, 0.8), rgba(255, 173, 130, 0));
}

.splash-zodiac {
  width: 220rpx;
  height: 220rpx;
  animation: splashFadeSlide 1.1s ease 0.15s both;
}

.splash-caption {
  font-size: 30rpx;
  letter-spacing: 8rpx;
  color: #6b3b22;
  z-index: 1;
  text-align: center;
}

@keyframes splashFloat {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10rpx);
  }
}

@keyframes splashPulse {
  0% {
    opacity: 0.35;
    transform: scale(0.9);
  }
  50% {
    opacity: 0.65;
    transform: scale(1.05);
  }
  100% {
    opacity: 0.35;
    transform: scale(0.9);
  }
}

@keyframes splashFadeSlide {
  0% {
    opacity: 0;
    transform: translateY(18rpx);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}


.ft{
	font-family: 'LingShouCalligraphy', 'STKaiti', 'KaiTi', 'Yuanti SC', 'Lantinghei SC', 'PingFang SC', 'Microsoft YaHei', sans-serif;
}

.splash-calendar-container {
  width: 100%;
  max-width: 650rpx;
  padding: 0 48rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 48rpx;
  position: relative;
  z-index: 1;
}

.splash-brand-header {
  animation: splashFadeSlide 1.1s ease both;
}

.splash-calendar-card {
  width: 100%;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 32rpx;
  padding: 48rpx 40rpx;
  box-shadow: 0 30rpx 80rpx rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  gap: 32rpx;
  animation: splashFadeSlide 1.1s ease 0.2s both;
}

.calendar-title {
  text-align: center;
  font-size: 42rpx;
  font-weight: 600;
  color: #5c361e;
  letter-spacing: 8rpx;
  padding-bottom: 16rpx;
  border-bottom: 2rpx solid rgba(0, 0, 0, 0.08);
}

.calendar-item {
  display: flex;
  gap: 24rpx;
  align-items: flex-start;
}

.calendar-label {
  flex-shrink: 0;
  width: 140rpx;
  font-size: 30rpx;
  font-weight: 600;
  color: #8a5a3b;
  line-height: 1.6;
}

.calendar-value {
  flex: 1;
  font-size: 30rpx;
  color: #2f1c11;
  line-height: 1.6;
}

.calendar-list {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.calendar-tag {
  display: inline-block;
  padding: 10rpx 24rpx;
  border-radius: 8rpx;
  font-size: 26rpx;
  line-height: 1.4;
}

.calendar-tag.good {
  background: rgba(71, 207, 149, 0.15);
  color: #1d8655;
  border: 1rpx solid rgba(71, 207, 149, 0.3);
}

.calendar-tag.bad {
  background: rgba(255, 140, 140, 0.15);
  color: #c7443d;
  border: 1rpx solid rgba(255, 140, 140, 0.3);
}

.calendar-direction {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}

.calendar-direction text {
  font-size: 28rpx;
  color: #5c361e;
}

.splash-tap-hint {
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.85);
  letter-spacing: 4rpx;
  text-align: center;
  opacity: 0.8;
  animation: splashFadeSlide 1.1s ease 0.4s both;
}

.hint-blink {
  animation: splashFadeSlide 1.1s ease 0.4s both, hintBlink 1.8s ease-in-out infinite 1.5s;
}

@keyframes hintBlink {
  0%, 100% {
    opacity: 0.8;
  }
  50% {
    opacity: 0.3;
  }
}

.celestial-background {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.halo {
  position: absolute;
  border-radius: 50%;
  filter: blur(0.5px);
  opacity: 0.45;
}

.halo-one {
  width: 520rpx;
  height: 520rpx;
  top: -160rpx;
  right: -60rpx;
  background: radial-gradient(circle, rgba(255, 215, 160, 0.6) 0%, rgba(26, 33, 54, 0) 70%);
}

.halo-two {
  width: 640rpx;
  height: 640rpx;
  bottom: -220rpx;
  left: -120rpx;
  background: radial-gradient(circle, rgba(157, 214, 255, 0.4) 0%, rgba(26, 33, 54, 0) 70%);
}

.floating-cloud {
  position: absolute;
  border-radius: 50%;
  filter: blur(5px);
  width: 320rpx;
  height: 160rpx;
  background: radial-gradient(circle at top, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0));
  opacity: 0.5;
  animation: cloudDrift 12s ease-in-out infinite;
}

.floating-cloud-left {
  top: 220rpx;
  left: -60rpx;
}

.floating-cloud-right {
  top: 120rpx;
  right: -40rpx;
  animation-delay: 3s;
}

.content-shell {
  position: relative;
  width: 100%;
  max-width: 700rpx;
  padding: 40rpx 48rpx 120rpx;
  box-sizing: border-box;
  color: var(--text-primary);
  display: flex;
  flex-direction: column;
  gap: 40rpx;
  z-index: 1;
  /* #ifdef MP-WEIXIN */
  padding-top: calc(var(--status-bar-height) + 47px);
  /* #endif */ 
}

.top-banner {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.banner-title {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 7rpx;
  gap: 8rpx;
}

.main-title {
  font-size: 44rpx;
  letter-spacing: 6rpx;
  font-weight: 600;
}

.subtitle {
  font-size: 22rpx;
  color: var(--text-secondary);
  letter-spacing: 4rpx;
}

.banner-date {
  text-align: right;
  display: flex;
  flex-direction: column;
  gap: 6rpx;
  color: var(--text-secondary);
  .date-lunar {
    font-size: 20rpx;
  }
}

.date-today {
  font-size: 28rpx;
  font-weight: 500;
  color: var(--text-primary);
}

.theme-strip {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24rpx;
  padding-bottom: 8rpx;
}

.theme-label {
  font-size: 22rpx;
  color: var(--text-secondary);
  letter-spacing: 4rpx;
}

.theme-options {
  display: flex;
  gap: 16rpx;
}

.theme-option {
  display: flex;
  align-items: center;
  gap: 10rpx;
  padding: 10rpx 18rpx;
  border-radius: 999rpx;
  border: 1rpx solid transparent;
  background: rgba(255, 255, 255, 0.08);
  color: var(--text-secondary);
  transition: all 0.3s ease;
}

.theme-option.active {
  border-color: var(--badge-gradient-start);
  background: rgba(255, 255, 255, 0.16);
  color: var(--text-primary);
}

.theme-option:active {
  transform: scale(0.96);
}

.theme-dot {
  width: 26rpx;
  height: 26rpx;
  border-radius: 50%;
  box-shadow: 0 4rpx 10rpx rgba(0, 0, 0, 0.25);
}

.theme-text {
  font-size: 22rpx;
  letter-spacing: 4rpx;
}

.history-entry {
  display: flex;
  justify-content: center;
  margin-top: 20rpx;
}

.history-container {
  position: relative;
  margin-top: 15px;
  .history-trigger {
    width: 50px;
    position: absolute;
    right: 0;
    top: 0;
  }
  view {
    font-size: 12px;
  }
  .history-ring {
    opacity: 0;
    width: 70px;
    text-align: center;
    color: white;
    img, image {
      width: 50px;
      height: 50px;
    }
  }
  .left {
    animation: modalLeft 1.2s ease;
    animation-fill-mode: forwards;
    animation-delay: .5s;
  }
  .right {
    animation: modalRight 1.2s ease;
    animation-fill-mode: forwards;
    animation-delay: .5s;
  }

  button {
    border: none;
    background: none;
    padding: 0;
    margin: 0;
    cursor: pointer;
    outline: none;
    /* 移除聚焦时的轮廓线 */
  }
  uni-button:after {
    border: none;
  }
  button:after {
    border: none;
  }
  .middle {
    line-height: 1.3;
    font-size: 12px;
    animation: modalMiddle 1.2s ease;
    animation-fill-mode: forwards;
    animation-delay: .5s;
    background: none;
    position: absolute;
    left: calc(50% - 35px);
    top: 0;
    img {
      width: 46px;
      height: 46px;
      margin: 2.3px auto;
    }
  }
}



.draw-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 36rpx;
  padding: 48rpx 32rpx 40rpx;
  margin-top: 130rpx;
}

.draw-container.drawing {
  transform: translateY(-6rpx);
}

.draw-container.settled {
  opacity: 0.97;
}

.lottery-tube {
  position: relative;
  width: 320rpx;
  height: 300rpx;
  display: flex;
  justify-content: center;
  align-items: flex-end;
}

.tube-shadow {
  position: absolute;
  bottom: -24rpx;
  width: 180rpx;
  height: 40rpx;
  background: radial-gradient(circle, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0));
  opacity: 0.6;
  filter: blur(6rpx);
}

.tube-body {
  position: relative;
  width: 588rpx;
  height: 388rpx;
  border-radius: 98rpx 98rpx 23rpx 23rpx;
  background: linear-gradient(180deg, rgba(205, 150, 78, 0.85), rgba(118, 70, 36, 0.95));
  border: 2rpx solid rgba(255, 239, 204, 0.6);
  overflow: hidden;
}

.tube-top {
  position: absolute;
  top: -30rpx;
  left: 50%;
  transform: translateX(-50%);
  width: 200rpx;
  height: 60rpx;
}

.tube-inner {
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 8rpx;
}

.tube-stick {
  width: 10rpx;
  height: 100%;
  border-radius: 12rpx;
  background: linear-gradient(180deg, rgba(255, 239, 214, 0.88), rgba(215, 160, 96, 0.72));
  animation: stickGlow 2.8s ease-in-out infinite;
}

.draw-stick {
  position: absolute;
  bottom: 160rpx;
  width: 26rpx;
  height: 186rpx;
  border-radius: 20rpx;
  background: linear-gradient(180deg, rgba(255, 242, 214, 0.95), rgba(203, 152, 84, 0.9));
  transform-origin: bottom center;
  opacity: 0;
}

.draw-stick.active {
  animation: drawStick 4.6s cubic-bezier(0.32, 0.68, 0.46, 0.99);
}

.draw-button {
  min-width: 260rpx;
  padding: 24rpx 64rpx;
  border-radius: 999rpx;
  background: linear-gradient(135deg, var(--button-gradient-start), var(--button-gradient-mid) 45%, var(--button-gradient-end) 100%);
  color: var(--button-text);
  font-size: 30rpx;
  letter-spacing: 6rpx;
  font-weight: 600;
  text-align: center;
  box-shadow: 0 18rpx 36rpx var(--button-shadow);
  transition: transform 0.3s ease, box-shadow 0.3s ease, opacity 0.3s ease;
}

.draw-button:not(.disabled):active {
  transform: translateY(6rpx) scale(0.98);
  box-shadow: 0 8rpx 22rpx var(--button-shadow);
}

.draw-button.disabled {
  opacity: 0.7;
}

.draw-tip {
  font-size: 32rpx;
  color: var(--tip-text);
  letter-spacing: 2rpx;
  text-align: center;
  margin-top: 17px;
  line-height: 1.6;
}

.fortune-section {
  display: flex;
  flex-direction: column;
  gap: 32rpx;
}

.fortune-card {
  position: relative;
  height: 65vh;
  perspective: 2000rpx;
}

.fortune-card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.8s cubic-bezier(0.65, 0, 0.35, 1);
}

.fortune-card.flipped .fortune-card-inner {
  transform: rotateY(180deg);
}

.fortune-card-face {
  position: absolute;
  inset: 0;
  padding: 30rpx 39rpx;
  border-radius: 5px;
  background: white;
  background: var(--card-bg);
  box-shadow: 3px 9px 15px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

.card-front {
  animation: modalRise 1.6s ease;
}

.card-front .fortune-coin {
  width: 320px;
  height: 320px;
  position: absolute;
  left: -130px;
  top: -50px;
  opacity: 0.03;
}

.card-back {
  transform: rotateY(180deg);
  padding: 42rpx 46rpx;
}

.interpret-back {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.interpret-back-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24rpx;
}

.interpret-back-title {
  font-size: 34rpx;
  letter-spacing: 4rpx;
  color: var(--text-secondary);
  font-weight: 600;
}

.interpret-back-action {
  padding: 18rpx 56rpx;
  border-radius: 999rpx;
  background: linear-gradient(135deg, var(--modal-button-start), var(--modal-button-end));
  color: var(--modal-button-text);
  font-size: 26rpx;
  letter-spacing: 4rpx;
  text-align: center;
  box-shadow: 0 16rpx 32rpx rgba(0, 0, 0, 0.2);
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.interpret-back-action:active {
  transform: scale(0.95);
  opacity: 0.88;
}

.interpret-back-body {
  flex: 1;
  display: flex;
  margin-top: 32rpx;
}

.interpret-back-zodiac {
  position: absolute;
  z-index: 1;
  right: -59px;
  bottom: -50px;
  width: 300px;
  transform: rotate(9deg);
}

.interpret-back-body .interpret-loading {
  flex: 1;
  justify-content: center;
  align-items: center;
  padding: 0;
}

.interpret-back-scroll {
  flex: 1;
  height: 100%;
  position: relative;
  z-index: 2;
}

.interpret-back-scroll .interpret-body {
  display: block;
}

.fortune-header {
  justify-content: space-between;
  align-items: center;
  position: absolute;
  bottom: 30px;
}

.fortune-title {
  font-size: 36rpx;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: 6rpx;
  font-family: 'LingShouCalligraphy', 'STKaiti', 'KaiTi', 'Yuanti SC', 'Lantinghei SC', 'PingFang SC', 'Microsoft YaHei', sans-serif;
}

.fortune-level {
  padding: 8rpx 24rpx;
  border-radius: 999rpx;
  background: linear-gradient(135deg, var(--badge-gradient-start), var(--badge-gradient-end));
  color: var(--badge-text);
  font-size: 22rpx;
}

.fortune-poem {
  display: flex;
  justify-content: right;
  padding: 0;
  position: absolute;
  right: 15px;
}

.poem-column {
  position: relative;
  justify-content: center;
  min-width: 70rpx;
  padding: 18rpx 0 18rpx;
  overflow: hidden;
}

.poem-column::before,
.poem-column::after {
  content: '';
  position: absolute;
  inset: 10rpx;
}

.poem-column::after {
  inset: 0;
  pointer-events: none;
}

.poem-line {
  // writing-mode: vertical-rl;
  // -webkit-writing-mode: vertical-rl;
  text-orientation: mixed;
  font-size: 46rpx;
  line-height: 1.3;
  letter-spacing: 6rpx;
  color: var(--text-secondary);
  font-family: 'LingShouCalligraphy', 'STKaiti', 'KaiTi', 'Yuanti SC', 'Lantinghei SC', 'PingFang SC', 'Microsoft YaHei', sans-serif;
}

.ios-font {
	font-family: 'LingShouCalligraphy', 'STKaiti', 'KaiTi', 'Yuanti SC', 'Lantinghei SC', 'PingFang SC', 'Microsoft YaHei', sans-serif !important;
}

.fortune-meaning {
  font-size: 28rpx;
  line-height: 1.7;
  color: var(--text-primary);
  letter-spacing: 2rpx;
}

.fortune-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.tag {
  padding: 10rpx 24rpx;
  border-radius: 999rpx;
  font-size: 22rpx;
  letter-spacing: 2rpx;
}

.tag.good {
  background: var(--tag-good-bg);
  color: var(--tag-good-text);
  border: 1rpx solid var(--tag-good-border);
}

.tag.caution {
  background: var(--tag-caution-bg);
  color: var(--tag-caution-text);
  border: 1rpx solid var(--tag-caution-border);
}

.fortune-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.interpret-button {
  padding: 18rpx 48rpx;
  border-radius: 999rpx;
  background: linear-gradient(135deg, var(--modal-button-start), var(--modal-button-end));
  color: var(--modal-button-text);
  font-size: 26rpx;
  letter-spacing: 4rpx;
  box-shadow: 0 14rpx 28rpx rgba(0, 0, 0, 0.18);
}

.meta-date {
  font-size: 22rpx;
  color: var(--text-tertiary);
}

.history-overlay {
  position: fixed;
  inset: 0;
  background: var(--overlay-bg);
  display: flex;
  justify-content: center;
  align-items: flex-end;
  padding: 48rpx 36rpx 80rpx;
  box-sizing: border-box;
  z-index: 1200;
  backdrop-filter: blur(12rpx);
}

.history-modal {
  width: 100%;
  max-width: 640rpx;
  background: var(--modal-bg);
  border-radius: 36rpx;
  border: 1rpx solid var(--modal-border);
  padding: 40rpx 32rpx;
  display: flex;
  flex-direction: column;
  gap: 28rpx;
  animation: modalRise 0.32s ease;
}

.interpret-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28rpx;
  padding: 80rpx 0;
}

.loading {
	position: fixed;
	width: 100%;
	height: 100%;
	z-index: 9;
	text-align: center;
	background: white;
	color: rgba(0, 0, 0, 0.7);
	padding-top: 50%;
}

.loading-circle {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  border: 6rpx solid rgba(255, 255, 255, 0.2);
  border-top-color: rgba(255, 255, 255, 0.8);
  animation: spin 1.1s linear infinite;
}

.loading-text {
  font-size: 26rpx;
  color: var(--text-secondary);
  letter-spacing: 4rpx;
}

.interpret-content {
  max-height: 520rpx;
  display: flex;
  flex-direction: column;
  gap: 24rpx;
  color: var(--text-primary);
}

.interpret-title {
  font-size: 36rpx;
  margin-bottom: 8px;
  letter-spacing: 4rpx;
  color: var(--text-secondary);
}

.interpret-body {
  font-size: 32rpx;
  line-height: 1.8;
  color: var(--text-secondary);
  letter-spacing: 2rpx;
  white-space: pre-wrap;
  position: relative;
  z-index: 2;
  text-shadow: 0px 0px 1px rgba(255,255,255,0.3);
}

.interpret-body.typing-active::after {
  content: '';
  position: absolute;
  bottom: 12rpx;
  left: calc(100% + 4rpx);
  width: 2rpx;
  height: 1.2em;
  background: currentColor;
  animation: caretBlink 0.8s steps(1, end) infinite;
  opacity: 0.7;
}

.modal-close,
.history-modal-action {
  align-self: center;
  padding: 18rpx 96rpx;
  border-radius: 999rpx;
  background: linear-gradient(135deg, var(--modal-button-start), var(--modal-button-end));
  color: var(--modal-button-text);
  font-size: 26rpx;
  letter-spacing: 4rpx;
  box-shadow: 0 16rpx 32rpx rgba(0, 0, 0, 0.2);
}

@keyframes cloudDrift {
  0%, 100% {
    transform: translateX(0);
    opacity: 0.5;
  }
  50% {
    transform: translateX(40rpx);
    opacity: 0.7;
  }
}

@keyframes stickGlow {
  0%, 100% {
    opacity: 0.7;
  }
  50% {
    opacity: 1;
  }
}

@keyframes caretBlink {
  0%, 100% {
    opacity: 0;
  }
  45% {
    opacity: 1;
  }
  55% {
    opacity: 1;
  }
}

@keyframes drawStick {
  0% {
    opacity: 0;
    transform: translateY(60rpx) scale(0.98);
  }
  30% {
    opacity: 1;
    transform: translateY(-90rpx) scale(1.02);
  }
  60% {
    transform: translateY(-36rpx) rotate(4deg);
  }
  100% {
    opacity: 0.01;
    transform: translateY(120rpx) rotate(-2deg);
  }
}

@keyframes modalRise {
  from {
    opacity: 0;
    transform: translateY(40rpx);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes modalRight {
  from {
    opacity: 0;
    transform: translateX(80rpx);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
@keyframes modalMiddle {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}


@keyframes modalLeft {
  from {
    opacity: 0;
    transform: translateX(-80rpx);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.history-modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.history-modal-title {
  font-size: 32rpx;
  letter-spacing: 4rpx;
  color: var(--history-chip-subtext);
}

.history-modal-close {
  width: 44rpx;
  height: 44rpx;
  border-radius: 50%;
  border: 1rpx solid var(--modal-border);
  position: relative;
}

.history-modal-close::before,
.history-modal-close::after {
  content: '';
  position: absolute;
  top: 12rpx;
  left: 50%;
  width: 2rpx;
  height: 20rpx;
  background: var(--modal-border);
}

.history-modal-close::before {
  transform: translateX(-50%) rotate(45deg);
}

.history-modal-close::after {
  transform: translateX(-50%) rotate(-45deg);
}

.history-modal-body {
  flex: 1;
}

.history-modal-list {
  max-height: 480rpx;
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.history-modal-card {
  padding: 28rpx 26rpx;
  border-radius: 28rpx;
  border: 1rpx solid var(--history-chip-border);
  background: var(--history-chip-bg);
  display: flex;
  flex-direction: column;
  gap: 20rpx;
  transition: transform 0.3s ease, border 0.3s ease, background 0.3s ease;
  margin-bottom: 24rpx;
}

.history-modal-card.active {
  border-color: var(--history-chip-active-border);
  background: var(--history-chip-active-bg);
}

.history-modal-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: var(--history-chip-text);
}

.history-modal-card-title {
  font-size: 28rpx;
  font-weight: 600;
}

.history-modal-card-date {
  font-size: 24rpx;
  color: var(--history-chip-subtext);
}

.history-modal-card-summary {
  font-size: 24rpx;
  color: var(--history-chip-subtext);
}

.history-modal-footer {
  display: flex;
  justify-content: center;
  padding-top: 12rpx;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 375px) {
  .content-shell {
    padding: 42rpx 32rpx 100rpx;
  }

  .draw-container {
    padding: 42rpx 26rpx 36rpx;
  }
}

</style>
