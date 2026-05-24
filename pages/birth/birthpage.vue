<template>
  <view class="activation-page" :style="themeStyleVars">
	<view class="loading" v-if="loading">加载中，请稍后...</view>
    <view class="celestial-background">
      <view class="halo halo-one"></view>
      <view class="halo halo-two"></view>
      <view class="floating-cloud floating-cloud-left"></view>
      <view class="floating-cloud floating-cloud-right"></view>
    </view>

    <view class="activation-shell">
		
	  <img v-if="logotop" :src="logotop" style="text-align: center; margin: 0 auto -8px; height: 50px;" mode="heightFix" />
		
      <view class="brand-logo">

        <img v-if="logo" :src="logo" mode="heightFix" />
        <img v-else src="/static/logo.png" style="width: 110rpx;" mode="aspectFit" />

        <view>· 生肖花钱</view>
      </view>

      <view v-if="currentStep === 1" class="step-card">

        <view class="verification-card">
		  
			<view class="coin" v-if="eggPersonality">
				<view class="coin__front" :style="`background-image: url('https://itemverse-1302328644.cos.ap-guangzhou.myqcloud.com/${eggPersonality}coin.png');`"></view>
				<view class="coin__back"></view>
				<view class="coin__edge">
					<view v-for="(a, i) in 100" :key="i"></view>
				</view>
				<view class="coin__shadow"></view>
			</view>
			<view v-if="eggPersonality == 'metal'" style="text-align: center;">日进斗金</view>
			<view v-if="eggPersonality == 'water'" style="text-align: center;">水到渠成</view>
			<view v-if="eggPersonality == 'fire'" style="text-align: center;">红红火火</view>
			<view v-if="eggPersonality == 'earth'" style="text-align: center;">安居乐业</view>
			<view v-if="eggPersonality == 'wood'" style="text-align: center;">步步生花</view>
			<view v-if="eggPersonality == 'myth'" style="text-align: center;">时来运转</view>
		  
        </view>
		
        <view class="birthday-section">
          <view class="calendar-switch">
            <view
              v-for="option in calendarOptions"
              :key="option.value"
              class="calendar-switch__item"
              :class="{ active: calendarType === option.value }"
              @click="switchCalendarType(option.value)"
            >
              {{ option.label }}
            </view>
          </view>

          <picker
            v-if="calendarType === 'solar'"
            mode="date"
            :value="solarBirthday"
            @change="onBirthdayChange"
            class="birthday-picker"
          >
            <view class="picker-input">
              <text v-if="solarBirthday" class="picker-value">{{ formattedBirthday }}</text>
              <text v-else class="picker-placeholder">选择公历生日</text>
              <text class="picker-icon">⇢</text>
            </view>
          </picker>

          <picker
            v-else
            mode="multiSelector"
            :range="lunarPickerRange"
            :value="lunarPickerValue"
            @change="onLunarPickerConfirm"
            @columnchange="onLunarPickerColumnChange"
            class="birthday-picker"
          >
            <view class="picker-input">
              <text v-if="lunarDisplayText" class="picker-value">{{ formattedBirthday }}</text>
              <text v-else class="picker-placeholder">选择农历生日</text>
              <text class="picker-icon">⇢</text>
            </view>
          </picker>

          <view v-if="calendarType === 'lunar' && lunarDisplayText" class="lunar-hint">
            {{ lunarDisplayText }}
          </view>

          <view v-if="guardianName" class="guardian-preview">
            <image class="guardian-illustration" :src="guardianImage" mode="aspectFit" />
            <text class="guardian-text">{{ guardianDescription }}</text>
          </view>
        </view>
      </view>
	  
	  
	  <view class="card-actions">
	    <view
	      class="primary-button"
	      :class="{ disabled: !userBirthday || isActivating }"
	      @click="confirmCompleteSetup"
	    >
	      {{ isActivating ? '激活中...' : '确认激活' }}
	    </view>
	  </view>
	  
    </view>
  </view>
</template>

<script>
import Request from '../../request.js'
import { defaultTheme, themeConfig } from '../themeConfig.js'

const LUNAR_INFO = [
  0x04bd8, 0x04ae0, 0x0a570, 0x054d5, 0x0d260, 0x0d950, 0x16554, 0x056a0, 0x09ad0, 0x055d2,
  0x04ae0, 0x0a5b6, 0x0a4d0, 0x0d250, 0x1d255, 0x0b540, 0x0d6a0, 0x0ada2, 0x095b0, 0x14977,
  0x04970, 0x0a4b0, 0x0b4b5, 0x06a50, 0x06d40, 0x1ab54, 0x02b60, 0x09570, 0x052f2, 0x04970,
  0x06566, 0x0d4a0, 0x0ea50, 0x06e95, 0x05ad0, 0x02b60, 0x186e3, 0x092e0, 0x1c8d7, 0x0c950,
  0x0d4a0, 0x1d8a6, 0x0b550, 0x056a0, 0x1a5b4, 0x025d0, 0x092d0, 0x0d2b2, 0x0a950, 0x0b557,
  0x06ca0, 0x0b550, 0x15355, 0x04da0, 0x0a5d0, 0x14573, 0x052d0, 0x0a9a8, 0x0e950, 0x06aa0,
  0x0aea6, 0x0ab50, 0x04b60, 0x0aae4, 0x0a570, 0x05260, 0x0f263, 0x0d950, 0x05b57, 0x056a0,
  0x096d0, 0x04dd5, 0x04ad0, 0x0a4d0, 0x0d4d4, 0x0d250, 0x0d558, 0x0b540, 0x0b5a0, 0x195a6,
  0x095b0, 0x049b0, 0x0a974, 0x0a4b0, 0x0b27a, 0x06a50, 0x06d40, 0x0af46, 0x0ab60, 0x09570,
  0x04af5, 0x04970, 0x064b0, 0x074a3, 0x0ea50, 0x06b58, 0x05ac0, 0x0ab60, 0x096d5, 0x092e0,
  0x0c960, 0x0d954, 0x0d4a0, 0x0da50, 0x07552, 0x056a0, 0x0abb7, 0x025d0, 0x092d0, 0x0cab5,
  0x0a950, 0x0b4a0, 0x0baa4, 0x0ad50, 0x055d9, 0x04ba0, 0x0a5b0, 0x15176, 0x052b0, 0x0a930,
  0x07954, 0x06aa0, 0x0ad50, 0x05b52, 0x04b60, 0x0a6e6, 0x0a4e0, 0x0d260, 0x0ea65, 0x0d530,
  0x05aa0, 0x076a3, 0x096d0, 0x04bd7, 0x04ad0, 0x0a4d0, 0x1d0b6, 0x0d250, 0x0d520, 0x0dd45,
  0x0b5a0, 0x056d0, 0x055b2, 0x049b0, 0x0a577, 0x0a4b0, 0x0aa50, 0x1b255, 0x06d20, 0x0ada0,
  0x14b63, 0x09370, 0x049f8, 0x04970, 0x064b0, 0x168a6, 0x0ea50, 0x06b20, 0x1a6c4, 0x0aae0,
  0x0a2e0, 0x0d2e3, 0x0c960, 0x0d557, 0x0d4a0, 0x0da50, 0x05d55, 0x056a0, 0x0a6d0, 0x055d4,
  0x052d0, 0x0a9b8, 0x0a950, 0x0b4a0, 0x0b6a6, 0x0ad50, 0x055a0, 0x0aba4, 0x0a5b0, 0x052b0,
  0x0b273, 0x06930, 0x07337, 0x06aa0, 0x0ad50, 0x14b55, 0x04b60, 0x0a570, 0x054e4, 0x0d160,
  0x0e968, 0x0d520, 0x0daa0, 0x16aa6, 0x056d0, 0x04ae0, 0x0a9d4, 0x0a2d0, 0x0d150, 0x0f252,
  0x0d520
]
const MIN_LUNAR_YEAR = 1900
const MAX_LUNAR_YEAR = 2100
const LUNAR_BASE_UTC = Date.UTC(1900, 0, 31)
const LUNAR_MONTH_TEXT = ['正月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '冬月', '腊月']
const LUNAR_DAY_STRINGS = [
  '初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十',
  '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十',
  '廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十'
]

const request = new Request().http

export default {
  name: 'ActivationPage',
  data() {
    return {
      logo: '',
      logotop: '',
      currentStep: 1,
	    loading: true,
      totalSteps: 2,
      currentTheme: defaultTheme,
      themeConfig,
      stepItems: [
        { value: 1, title: '验证正品码', subtitle: '确认真身' },
        { value: 2, title: '填写生日', subtitle: '守护灵兽降临' }
      ],
      verificationCode: '',
      verificationTime: '',
      eggId: '',
      eggName: '',
      brand: '',
      eggPersonality: '',
      guardianName: '',
      guardianDescription: '',
      guardianImage: '/static/zodiac/shengxiao.png',
      activationResult: null,
      userBirthday: '',
      solarBirthday: '',
      calendarType: 'solar',
      calendarOptions: [
        { value: 'solar', label: '公历' },
        { value: 'lunar', label: '农历' }
      ],
      lunarDisplayText: '',
      lunarPickerRange: [[], [], []],
      lunarPickerValue: [0, 0, 0],
      lunarYears: [],
      lunarMonths: [],
      lunarDays: [],
      selectedLunarMeta: null,
      isActivating: false,
      itemUid: ''
    }
  },
  computed: {
    themeStyleVars() {
      const theme = this.themeConfig[this.currentTheme] || this.themeConfig[defaultTheme]
      return {
        '--bg-start': theme.bgStart,
		    '--coin-color': theme.textPrimary,
        '--bg-mid': theme.bgMid,
        '--bg-end': theme.bgEnd,
        '--bg-tail': theme.bgTail,
        '--panel-bg': theme.panelBg,
        '--panel-border': theme.panelBorder,
        '--panel-shadow': theme.panelShadow,
        '--panel-shadow-soft': theme.panelShadowSoft,
        '--button-gradient-start': theme.buttonGradientStart,
        '--button-gradient-mid': theme.buttonGradientMid,
        '--button-gradient-end': theme.buttonGradientEnd,
        '--button-text': theme.buttonText,
        '--button-shadow': theme.buttonShadow,
        '--text-primary': theme.textPrimary,
        '--text-secondary': theme.textSecondary,
        '--text-tertiary': theme.textTertiary,
        '--badge-gradient-start': theme.badgeGradientStart,
        '--badge-gradient-end': theme.badgeGradientEnd,
        '--badge-text': theme.badgeText,
        '--tag-good-bg': theme.tagGoodBg,
        '--tag-good-border': theme.tagGoodBorder,
        '--tag-good-text': theme.tagGoodText,
        '--tag-caution-bg': theme.tagCautionBg,
        '--tag-caution-border': theme.tagCautionBorder,
        '--tag-caution-text': theme.tagCautionText,
        '--overlay-bg': theme.overlayBg,
        '--card-border': theme.cardBorder,
        '--card-shadow': theme.cardShadow,
        '--modal-border': theme.modalBorder,
        '--modal-button-start': theme.modalButtonStart,
        '--modal-button-end': theme.modalButtonEnd,
        '--modal-button-text': theme.modalButtonText
      }
    },
    verificationCodeDisplay() {
      if (!this.verificationCode) {
        return ''
      }
      return this.verificationCode.replace(/\s+/g, '').replace(/(.{4})/g, '$1 ').trim()
    },
    formattedBirthday() {
      if (this.calendarType === 'lunar') {
        return this.lunarDisplayText || '尚未选择'
      }
      return this.solarBirthday ? this.formatBirthday(this.solarBirthday) : '尚未选择'
    }
  },
  created() {
    this.setupLunarPicker()
  },
  onLoad(options) {
    this.loadItemverse(options?.uid)
	const platform = uni.getSystemInfoSync().platform
	if(platform == 'ios'){
		this.isIOS = true
	}
	if(this.isIOS) {
		uni.loadFontFace({
		  family: 'LingShouCalligraphy',
		  source: 'url("https://vibe01.com/font.woff2")',
		  success: console.log
		})
	} else {
		uni.loadFontFace({
		  family: 'LingShouCalligraphy',
		  source: 'url("https://vibe01.com/font.ttf")',
		  success: console.log
		})
	}

  },
  methods: {
    async loadItemverse(uid) {
      if (!uid) {
        uni.showToast({ title: '缺少灵器编号', icon: 'none' })
        uni.redirectTo({ url: '/pages/index/index' })
        return
      }
      this.itemUid = uid
      const response = await request({
        url: '/api/items/find-by-uid',
        method: 'POST',
        data: { uid },
        hideLoading: true
      })
	  this.loading = false
      if (response?.uid) {
        if (response?.active) {
          uni.redirectTo({ url: '/pages/homepage/homepage?uid=' + uid })
          return
        }
        this.eggId = response.id || ''
        this.eggName = response.name || response.nickname || '灵兽花钱'
        this.brand = response.brand || ''
        this.logo = response.logo || ''
        this.logotop = response.logotop || ''
        this.eggPersonality = response.theme || 'fire'
        this.verificationCode = response.genuineCode || response.authCode || response.code || response.uid || ''
        this.verificationTime = this.formatDateTime(new Date())
        if (response.theme && this.themeConfig[response.theme]) {
          this.currentTheme = response.theme
        }
        if (response.guardianName || response.zodiac) {
          this.guardianName = response.guardianName || response.zodiac
          this.guardianImage = this.resolveGuardianAsset(this.guardianName)
        }
        if (response.guardianDesc || response.description) {
          this.guardianDescription = response.guardianDesc || response.description
        }
      } else {
        uni.redirectTo({ url: '/pages/index/index' })
      }
    },
    getStepStatus(stepValue) {
      if (this.currentStep === stepValue) {
        return 'active'
      }
      if (this.currentStep > stepValue) {
        return 'completed'
      }
      return ''
    },
    handleStepOneNext() {
      if (this.currentStep < 2) {
        this.currentStep = 2
      }
    },
    onBirthdayChange(event) {
      const value = event?.detail?.value || ''
      this.solarBirthday = value
      this.userBirthday = value
      if (!value) {
        this.selectedLunarMeta = null
        this.lunarDisplayText = ''
        return
      }
      const lunarMeta = this.convertSolarToLunarMeta(value)
      if (lunarMeta) {
        this.selectedLunarMeta = lunarMeta
        this.lunarDisplayText = this.formatLunarDisplay(lunarMeta)
        if (this.calendarType === 'lunar') {
          this.syncLunarPickerValue(lunarMeta)
        }
      }
      this.updateGuardianByDate('solar', lunarMeta)
    },
    switchCalendarType(type) {
      if (this.calendarType === type) {
        return
      }
      this.calendarType = type
      if (type === 'lunar') {
        if (this.userBirthday) {
          const meta = this.convertSolarToLunarMeta(this.userBirthday)
          if (meta) {
            this.selectedLunarMeta = meta
            this.lunarDisplayText = this.formatLunarDisplay(meta)
            this.syncLunarPickerValue(meta)
          }
        }
      } else if (type === 'solar') {
        this.solarBirthday = this.userBirthday
      }
    },
    setupLunarPicker() {
      this.lunarYears = this.generateLunarYearOptions()
      const currentYear = new Date().getFullYear()
      const yearIndex = this.lunarYears.findIndex((item) => item.value === currentYear)
      const safeYearIndex = yearIndex >= 0 ? yearIndex : this.lunarYears.length - 1
      const targetYear = this.lunarYears[safeYearIndex].value
      this.lunarMonths = this.generateLunarMonthOptions(targetYear)
      this.lunarDays = this.generateLunarDayOptions(targetYear, this.lunarMonths[0])
      this.lunarPickerValue = [safeYearIndex, 0, 0]
      this.updateLunarPickerRange()
    },
    generateLunarYearOptions() {
      const years = []
      for (let year = MIN_LUNAR_YEAR; year <= MAX_LUNAR_YEAR; year += 1) {
        years.push({ label: `${year}年`, value: year })
      }
      return years
    },
    generateLunarMonthOptions(year) {
      const months = []
      const leap = this.leapMonth(year)
      for (let month = 1; month <= 12; month += 1) {
        months.push({ label: LUNAR_MONTH_TEXT[month - 1], month, isLeap: false, days: this.monthDays(year, month) })
        if (leap === month) {
          months.push({ label: `闰${LUNAR_MONTH_TEXT[month - 1]}`, month, isLeap: true, days: this.leapDays(year) })
        }
      }
      return months
    },
    generateLunarDayOptions(year, monthInfo) {
      const days = []
      const totalDays = monthInfo ? monthInfo.days : 29
      for (let day = 1; day <= totalDays; day += 1) {
        days.push({ label: this.toLunarDayText(day), value: day })
      }
      return days
    },
    updateLunarPickerRange() {
      this.lunarPickerRange = [
        this.lunarYears.map((item) => item.label),
        this.lunarMonths.map((item) => item.label),
        this.lunarDays.map((item) => item.label)
      ]
    },
    onLunarPickerConfirm(event) {
      const [yearIndex, monthIndex, dayIndex] = event?.detail?.value || [0, 0, 0]
      const yearInfo = this.lunarYears[yearIndex]
      const monthInfo = this.lunarMonths[monthIndex]
      const dayInfo = this.lunarDays[dayIndex]
      if (!yearInfo || !monthInfo || !dayInfo) {
        return
      }
      const solarDate = this.convertLunarToSolarDate(yearInfo.value, monthInfo.month, dayInfo.value, !!monthInfo.isLeap)
      if (!solarDate) {
        uni.showToast({ title: '暂不支持该日期', icon: 'none' })
        return
      }
      this.userBirthday = this.formatDate(solarDate)
      this.solarBirthday = this.userBirthday
      this.selectedLunarMeta = {
        year: yearInfo.value,
        month: monthInfo.month,
        day: dayInfo.value,
        isLeap: !!monthInfo.isLeap
      }
      this.lunarDisplayText = this.formatLunarDisplay(this.selectedLunarMeta)
      this.lunarPickerValue = [yearIndex, monthIndex, dayIndex]
      this.updateGuardianByDate('lunar', this.selectedLunarMeta)
    },
    onLunarPickerColumnChange(event) {
      const { column, value } = event?.detail || {}
      const pickerValue = [...this.lunarPickerValue]
      pickerValue[column] = value
      if (column === 0) {
        const yearInfo = this.lunarYears[value]
        if (yearInfo) {
          this.lunarMonths = this.generateLunarMonthOptions(yearInfo.value)
          pickerValue[1] = 0
          this.lunarDays = this.generateLunarDayOptions(yearInfo.value, this.lunarMonths[0])
          pickerValue[2] = 0
        }
      } else if (column === 1) {
        const yearInfo = this.lunarYears[pickerValue[0]]
        const monthInfo = this.lunarMonths[value]
        if (yearInfo && monthInfo) {
          this.lunarDays = this.generateLunarDayOptions(yearInfo.value, monthInfo)
          pickerValue[2] = Math.min(pickerValue[2], this.lunarDays.length - 1)
        }
      }
      this.lunarPickerValue = pickerValue
      this.updateLunarPickerRange()
    },
    syncLunarPickerValue(meta) {
      if (!meta) {
        return
      }
      const yearIndex = this.lunarYears.findIndex((item) => item.value === meta.year)
      if (yearIndex < 0) {
        return
      }
      this.lunarMonths = this.generateLunarMonthOptions(meta.year)
      const monthIndex = this.lunarMonths.findIndex((item) => item.month === meta.month && !!item.isLeap === !!meta.isLeap)
      if (monthIndex < 0) {
        return
      }
      this.lunarDays = this.generateLunarDayOptions(meta.year, this.lunarMonths[monthIndex])
      const dayIndex = this.lunarDays.findIndex((item) => item.value === meta.day)
      this.lunarPickerValue = [Math.max(0, yearIndex), Math.max(0, monthIndex), Math.max(0, dayIndex)]
      this.updateLunarPickerRange()
    },
    formatLunarDisplay(meta) {
      if (!meta) {
        return ''
      }
      const monthText = LUNAR_MONTH_TEXT[meta.month - 1] || `${meta.month}月`
      const dayText = this.toLunarDayText(meta.day)
      return `农历 ${meta.year}年${meta.isLeap ? '闰' : ''}${monthText}${dayText}`
    },
    toLunarDayText(day) {
      return LUNAR_DAY_STRINGS[day - 1] || `初${day}`
    },
    convertSolarToLunarMeta(dateStr) {
      if (!dateStr) {
        return null
      }
      const date = new Date(dateStr.replace(/-/g, '/'))
      if (Number.isNaN(date.getTime())) {
        return null
      }
      const result = this.solarToLunar(date)
      return result
        ? { year: result.year, month: result.month, day: result.day, isLeap: result.isLeap }
        : null
    },
    convertLunarToSolarDate(year, month, day, isLeap) {
      const result = this.lunarToSolar(year, month, day, isLeap)
      return result
    },
    updateGuardianByDate(sourceType, lunarMeta) {
      if (!this.userBirthday) {
        return
      }
      const zodiacInfo = this.resolveZodiacByBirthday(this.userBirthday, sourceType, lunarMeta)
      if (zodiacInfo) {
        this.guardianName = zodiacInfo.name
        this.guardianDescription = zodiacInfo.name
        this.guardianImage = this.resolveGuardianAsset(zodiacInfo.name)
      }
    },
    confirmCompleteSetup() {
      if (this.isActivating || !this.userBirthday) {
        if (!this.userBirthday) {
          uni.showToast({ title: '请选择生日', icon: 'none' })
        }
        return
      }
      uni.showModal({
        title: '确认激活',
        content: '灵兽将与您的生日绑定，确认后短时间内无法修改，是否继续？',
        confirmText: '确认激活',
        cancelText: '再想想',
        success: (res) => {
          if (res.confirm) {
            this.completeSetup()
          }
        }
      })
    },
    async completeSetup() {
      this.isActivating = true
      try {
        const result = await request({
          url: '/api/items/bind',
          method: 'POST',
          data: {
            bindID: `${uni.getDeviceInfo()?.platform || 'unknown'}-${uni.getDeviceInfo()?.deviceId || 'device'}`,
            uid: this.itemUid,
            name: this.eggName,
            ownerBirthday: this.userBirthday,
            ownerBirthdayType: this.calendarType,
            birthdayCalendarType: this.calendarType,
            birthday: this.formatDate(new Date())
          },
          hideLoading: true
        })
        if (result) {
          this.activationResult = result
          const guardianName = result.guardianName || result.zodiacName || result.zodiac || this.guardianName || '守护灵兽'
          this.guardianName = guardianName
          this.guardianImage = this.resolveGuardianAsset(guardianName)
          uni.showToast({ title: '激活成功', icon: 'success' })
          setTimeout(() => {
            this.goHome()
          }, 800)
        } else {
          uni.showToast({ title: '激活失败，请稍后重试', icon: 'none' })
        }
      } catch (error) {
        uni.showToast({ title: '网络异常，请稍后再试', icon: 'none' })
      } finally {
        this.isActivating = false
      }
    },
    resetFlow() {
      this.currentStep = 1
    },
    goHome() {
      uni.redirectTo({ url: '/pages/homepage/homepage?uid=' + this.itemUid })
    },
    formatDate(input) {
      const date = input instanceof Date ? input : new Date(input)
      const year = date.getFullYear()
      const month = `${date.getMonth() + 1}`.padStart(2, '0')
      const day = `${date.getDate()}`.padStart(2, '0')
      return `${year}-${month}-${day}`
    },
    formatBirthday(dateStr) {
      const date = new Date(dateStr.replace(/-/g, '/'))
      const year = date.getFullYear()
      const month = `${date.getMonth() + 1}`.padStart(2, '0')
      const day = `${date.getDate()}`.padStart(2, '0')
      return `${year}年${month}月${day}日`
    },
    formatDateTime(date) {
      const target = date instanceof Date ? date : new Date(date)
      const y = target.getFullYear()
      const m = `${target.getMonth() + 1}`.padStart(2, '0')
      const d = `${target.getDate()}`.padStart(2, '0')
      const hh = `${target.getHours()}`.padStart(2, '0')
      const mm = `${target.getMinutes()}`.padStart(2, '0')
      return `${y}-${m}-${d} ${hh}:${mm}`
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
        return `/static/zodiac/${chineseMap[raw]}.png`
      }
      if (englishMap[lower]) {
        return `/static/zodiac/${englishMap[lower]}.png`
      }
      return '/static/zodiac/shengxiao.png'
    },
    resolveZodiacByBirthday(dateStr, calendarType = 'solar', lunarMeta = null) {
      if (!dateStr) {
        return null
      }
      let zodiacYear = null
      if (calendarType === 'lunar') {
        zodiacYear = lunarMeta?.year || this.selectedLunarMeta?.year
      } else {
        const lunar = this.convertSolarToLunarMeta(dateStr)
        zodiacYear = lunar?.year
      }
      if (!zodiacYear) {
        return null
      }
      const zodiacList = [
        { name: '属鼠', description: '机敏如鼠，灵韵牵引财运流动。' },
        { name: '属牛', description: '沉稳如牛，厚积薄发守护家业。' },
        { name: '属虎', description: '勇猛如虎，胆识开道气势如虹。' },
        { name: '属兔', description: '温润如兔，柔和心境凝聚福泽。' },
        { name: '属龙', description: '腾云之龙，掌握风云聚拢灵气。' },
        { name: '属蛇', description: '智慧如蛇，洞察机缘财路自来。' },
        { name: '属马', description: '奔腾如马，疾速迈向锦绣前程。' },
        { name: '属羊', description: '温雅如羊，祥瑞之气润泽万物。' },
        { name: '属猴', description: '机巧如猴，灵慧反应掌控财运。' },
        { name: '属鸡', description: '昂扬如鸡，报晓鸿运迎来新生。' },
        { name: '属狗', description: '忠诚如狗，守护财富稳如磐石。' },
        { name: '属猪', description: '福厚如猪，安享富足运势盈门。' }
      ]
      const baseYear = 1900
      const index = (zodiacYear - baseYear) % 12
      const zodiac = zodiacList[index >= 0 ? index : (index + 12) % 12]
      return zodiac || null
    },
    lYearDays(year) {
      let sum = 348
      const info = LUNAR_INFO[year - MIN_LUNAR_YEAR]
      for (let mask = 0x8000; mask > 0x8; mask >>= 1) {
        sum += info & mask ? 1 : 0
      }
      return sum + this.leapDays(year)
    },
    leapMonth(year) {
      return LUNAR_INFO[year - MIN_LUNAR_YEAR] & 0xf
    },
    leapDays(year) {
      const lm = this.leapMonth(year)
      if (!lm) {
        return 0
      }
      return (LUNAR_INFO[year - MIN_LUNAR_YEAR] & 0x10000) ? 30 : 29
    },
    monthDays(year, month) {
      return (LUNAR_INFO[year - MIN_LUNAR_YEAR] & (0x10000 >> month)) ? 30 : 29
    },
    solarToLunar(date) {
      const time = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
      let offset = Math.floor((time - LUNAR_BASE_UTC) / 86400000)
      if (offset < 0) {
        return null
      }
      let lunarYear = MIN_LUNAR_YEAR
      let daysInYear = this.lYearDays(lunarYear)
      while (lunarYear < MAX_LUNAR_YEAR && offset >= daysInYear) {
        offset -= daysInYear
        lunarYear += 1
        daysInYear = this.lYearDays(lunarYear)
      }
      let leap = this.leapMonth(lunarYear)
      let lunarMonth = 1
      let isLeap = false
      while (lunarMonth <= 12) {
        let daysInMonth
        if (leap > 0 && lunarMonth === leap + 1 && !isLeap) {
          lunarMonth -= 1
          isLeap = true
          daysInMonth = this.leapDays(lunarYear)
        } else {
          daysInMonth = this.monthDays(lunarYear, lunarMonth)
        }
        if (offset < daysInMonth) {
          break
        }
        offset -= daysInMonth
        if (isLeap && lunarMonth === leap) {
          isLeap = false
        }
        lunarMonth += 1
      }
      const lunarDay = offset + 1
      return { year: lunarYear, month: lunarMonth, day: lunarDay, isLeap }
    },
    lunarToSolar(year, month, day, isLeapMonth = false) {
      if (year < MIN_LUNAR_YEAR || year > MAX_LUNAR_YEAR) {
        return null
      }
      let offset = 0
      for (let y = MIN_LUNAR_YEAR; y < year; y += 1) {
        offset += this.lYearDays(y)
      }
      const leap = this.leapMonth(year)
      for (let m = 1; m < month; m += 1) {
        offset += this.monthDays(year, m)
        if (leap === m) {
          offset += this.leapDays(year)
        }
      }
      if (isLeapMonth) {
        if (leap !== month) {
          return null
        }
        offset += this.monthDays(year, month)
      }
      offset += day - 1
      const utcTime = LUNAR_BASE_UTC + offset * 86400000
      const date = new Date(utcTime)
      return new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())
    }
  }
}
</script>

<style lang="scss" scoped>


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

.activation-page {
  position: relative;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  
  padding: 20rpx 48rpx 80rpx;
  /* #ifdef MP-WEIXIN */
  padding: 120rpx 48rpx 160rpx;
  /* #endif */ 
  box-sizing: border-box;
  background: linear-gradient(160deg, var(--bg-start, #0f1f33) 0%, var(--bg-mid, #152a41) 35%, var(--bg-end, #2a3c54) 70%, var(--bg-tail, #48352e) 100%);
  color: var(--text-primary, rgba(249, 244, 238, 0.9));
  overflow: hidden;
}

.celestial-background {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.halo {
  position: absolute;
  border-radius: 50%;
  filter: blur(1px);
  opacity: 0.45;
}

.halo-one {
  width: 520rpx;
  height: 520rpx;
  top: -160rpx;
  right: -80rpx;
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
  filter: blur(6px);
  width: 320rpx;
  height: 160rpx;
  background: radial-gradient(circle at top, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0));
  opacity: 0.48;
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

.activation-shell {
  margin-top: 38px;
  position: relative;
  width: 100%;
  max-width: 720rpx;
  display: flex;
  flex-direction: column;
  gap: 40rpx;
  z-index: 1;
}

.brand-logo {
  text-align: center;
  img, image {
    display: inline-block;
    height: 110rpx;
  }
  view {
    display: inline-block;
    color: white;
    font-size: 50rpx;
    position: relative;
    margin-left: 12px;
    top: -20px;
    font-family: 'LingShouCalligraphy', 'STKaiti', 'KaiTi', 'Yuanti SC', 'Lantinghei SC', 'PingFang SC', 'Microsoft YaHei', sans-serif;
  }
}

.step-progress {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20rpx;
  padding: 24rpx 32rpx;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 999rpx;
  border: 1rpx solid rgba(255, 255, 255, 0.12);
}

.step-node {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 140rpx;
  gap: 12rpx;
}

.node-circle {
  width: 64rpx;
  height: 64rpx;
  border-radius: 50%;
  border: 1rpx solid rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.6);
  background: rgba(255, 255, 255, 0.08);
  transition: all 0.3s ease;
}

.node-circle.active {
  background: linear-gradient(135deg, var(--badge-gradient-start, rgba(255, 230, 180, 0.8)), var(--badge-gradient-end, rgba(226, 166, 116, 0.7)));
  color: var(--badge-text, #42210b);
  border-color: rgba(255, 255, 255, 0.4);
  box-shadow: 0 10rpx 26rpx rgba(0, 0, 0, 0.26);
}

.node-circle.completed {
  background: rgba(255, 255, 255, 0.16);
  color: rgba(255, 255, 255, 0.85);
  border-color: rgba(255, 255, 255, 0.28);
}

.node-number {
  font-size: 28rpx;
  font-weight: 600;
  letter-spacing: 2rpx;
}

.node-title {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.65);
  letter-spacing: 2rpx;
}

.node-title.active,
.node-title.completed {
  color: rgba(255, 255, 255, 0.9);
}

.node-subtitle {
  font-size: 20rpx;
  color: rgba(255, 255, 255, 0.45);
}

.node-connector {
  flex: 1;
  height: 2rpx;
  display: flex;
  align-items: center;
}

.connector-line {
  width: 100%;
  height: 2rpx;
  background: rgba(255, 255, 255, 0.18);
  transition: background 0.3s ease;
}

.node-connector.completed .connector-line {
  background: linear-gradient(135deg, var(--badge-gradient-start, rgba(255, 230, 180, 0.8)), var(--badge-gradient-end, rgba(226, 166, 116, 0.7)));
}

.step-card {
  padding: 0rpx 44rpx 6rpx;
  display: flex;
  flex-direction: column;
  gap: 25rpx;
}

.card-header {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.card-title {
  font-size: 38rpx;
  letter-spacing: 4rpx;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.92);
}

.card-subtitle {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.58);
  letter-spacing: 2rpx;
  line-height: 1.6;
}

.verification-card {
  display: flex;
  flex-direction: column;
}

.code-badge {
  align-self: flex-start;
  padding: 18rpx 26rpx;
  border-radius: 24rpx;
  background: linear-gradient(135deg, var(--badge-gradient-start, rgba(255, 230, 180, 0.8)), var(--badge-gradient-end, rgba(226, 166, 116, 0.7)));
  color: var(--badge-text, #42210b);
  display: flex;
  flex-direction: column;
  gap: 8rpx;
  box-shadow: 0 12rpx 26rpx rgba(0, 0, 0, 0.18);
}

.code-label {
  font-size: 22rpx;
  opacity: 0.8;
  letter-spacing: 2rpx;
}

.code-value {
  font-size: 30rpx;
  letter-spacing: 6rpx;
  font-weight: 700;
}

.verification-status {
  display: flex;
  align-items: center;
  gap: 12rpx;
  color: rgba(255, 255, 255, 0.68);
}

.status-dot {
  width: 12rpx;
  height: 12rpx;
  border-radius: 50%;
  background: #7ee08a;
  box-shadow: 0 0 10rpx rgba(126, 224, 138, 0.6);
}

.status-text {
  font-size: 24rpx;
  letter-spacing: 2rpx;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24rpx;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 8rpx;
  padding: 18rpx 22rpx;
  border-radius: 20rpx;
  background: rgba(255, 255, 255, 0.05);
  border: 1rpx solid rgba(255, 255, 255, 0.08);
}

.info-label {
  font-size: 22rpx;
  color: rgba(255, 255, 255, 0.58);
  letter-spacing: 2rpx;
}

.info-value {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.92);
  letter-spacing: 2rpx;
}

.card-actions {
  display: flex;
  margin-top: 16px;
  justify-content: center;
}

.card-actions.align-right {
  justify-content: flex-end;
}

.primary-button,
.secondary-button {
  width: 220rpx;
  padding: 30rpx 56rpx;
  border-radius: 999rpx;
  text-align: center;
  font-size: 30rpx;
  letter-spacing: 4rpx;
  transition: all 0.3s ease;
}

.primary-button {
  background: linear-gradient(135deg, var(--button-gradient-start, #f7d49e), var(--button-gradient-mid, #de9f61) 45%, var(--button-gradient-end, #f8e9c8) 100%);
  color: var(--button-text, #4a2d17);
  box-shadow: 0 18rpx 36rpx var(--button-shadow, rgba(222, 159, 97, 0.45));
}

.primary-button:active {
  transform: translateY(4rpx);
  box-shadow: 0 12rpx 24rpx var(--button-shadow, rgba(222, 159, 97, 0.45));
}

.primary-button.disabled {
  opacity: 0.6;
  pointer-events: none;
}

.secondary-button {
  background: rgba(255, 255, 255, 0.12);
  color: rgba(255, 255, 255, 0.82);
  border: 1rpx solid rgba(255, 255, 255, 0.24);
}

.secondary-button:active {
  transform: translateY(4rpx);
  opacity: 0.86;
}

.summary-card {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
  padding: 26rpx 28rpx;
  border-radius: 24rpx;
  background: rgba(255, 255, 255, 0.06);
  border: 1rpx solid rgba(255, 255, 255, 0.12);
}

.summary-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: rgba(255, 255, 255, 0.85);
}

.summary-label {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.58);
}

.summary-value {
  font-size: 26rpx;
  letter-spacing: 3rpx;
}

.birthday-section {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
  margin: 10px 0;
}

.calendar-switch {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.calendar-switch__item {
  flex: 1;
  text-align: center;
  padding: 16rpx 0;
  border-radius: 999rpx;
  border: 1rpx solid rgba(255, 255, 255, 0.25);
  color: rgba(255, 255, 255, 0.65);
  font-size: 24rpx;
  letter-spacing: 4rpx;
  transition: all 0.2s ease;
}

.calendar-switch__item.active {
  background: linear-gradient(135deg, var(--button-gradient-start, #f7d49e), var(--button-gradient-mid, #de9f61));
  color: var(--button-text, #4a2d17);
  border-color: transparent;
  box-shadow: 0 8rpx 20rpx rgba(0, 0, 0, 0.25);
}

.lunar-hint {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.68);
  letter-spacing: 2rpx;
  text-align: center;
}

.section-title {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.7);
  letter-spacing: 2rpx;
}

.birthday-picker {
  width: 100%;
}

.picker-input {
  display: flex;
  align-items: center;
  flex-grow: 1;
  justify-content: space-between;
  padding: 28rpx 32rpx;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 24rpx;
  border: 1rpx solid rgba(255, 255, 255, 0.12);
}

.picker-value {
  font-size: 28rpx;
  color: rgba(255, 255, 255, 1);
  letter-spacing: 3rpx;
}

.picker-placeholder {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.8);
}

.picker-icon {
  font-size: 32rpx;
  color: rgba(255, 255, 255, 0.7);
}

.success-card {
  gap: 32rpx;
  align-items: center;
  text-align: center;
}

.success-banner {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}

.success-title {
  font-size: 42rpx;
  letter-spacing: 6rpx;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.95);
}

.success-subtitle {
  font-size: 26rpx;
  letter-spacing: 4rpx;
  color: rgba(255, 255, 255, 0.68);
}

.guardian-preview {
  padding-top: 5px;
  margin-left: 18px;
  text-align: center;
}

.guardian-illustration {
  width: 58rpx;
  height: 58rpx;
  opacity: 0.92;
  display: block;
  margin: auto;
}

.guardian-name {
  font-family: 'LingShouCalligraphy', 'STKaiti', 'KaiTi', 'Yuanti SC', 'PingFang SC', 'Microsoft YaHei', sans-serif;
  font-size: 44rpx;
  letter-spacing: 6rpx;
  color: rgba(255, 255, 255, 0.92);
}

.guardian-text {
  font-size: 26rpx;
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.7);
}

.guardian-meta {
  display: flex;
  justify-content: center;
  gap: 40rpx;
  flex-wrap: wrap;
}

.meta-item {
  display: flex;
  flex-direction: column;
  gap: 8rpx;
  padding: 18rpx 26rpx;
  border-radius: 22rpx;
  background: rgba(255, 255, 255, 0.08);
  border: 1rpx solid rgba(255, 255, 255, 0.12);
}

.meta-label {
  font-size: 22rpx;
  color: rgba(255, 255, 255, 0.6);
}

.meta-value {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.9);
}

@keyframes cloudDrift {
  0%, 100% {
    transform: translateX(0);
    opacity: 0.48;
  }
  50% {
    transform: translateX(30rpx);
    opacity: 0.7;
  }
}

@media (max-width: 375px) {
  .activation-page {
    padding: 20rpx 32rpx 140rpx;
  }

  .step-card {
    padding: 0rpx 32rpx 0rpx;
  }

  .step-progress {
    padding: 18rpx 24rpx;
  }

  .node-title {
    font-size: 22rpx;
  }

  .node-subtitle {
    display: none;
  }


}



$coin-diameter: 230px;
$coin-thickness: 20px;
$edge-faces: 100;
$edge-face-length: 3.14 * $coin-diameter / $edge-faces;
$turn-time: 3s;


.coin {
  position: relative;
  width: $coin-diameter;
  height: $coin-diameter;
  margin: 30px auto;
  transform-style: preserve-3d;
  animation: rotate3d $turn-time ease;
  transition: all 0.3s;
}

.coin__front,
.coin__back {
  position: absolute;
  width: $coin-diameter;
  height: $coin-diameter;
  border-radius: 50%;
  overflow: hidden;
  background-color: var(--coin-color, rgb(255, 223, 95));
  color: #000;
  font-size: $coin-diameter * 0.6;

  // 金币表面的闪动 buling~buling~~
  &:after {
    content: "";
    position: absolute;
    left: -$coin-diameter / 2;
    bottom: 100%;
    display: block;
    height: $coin-diameter / 1.5;
    width: $coin-diameter * 2;
    background: #fff;
    opacity: 0.3;
    animation: shine linear $turn-time infinite;
  }
}

.coin__front {
  background-size: cover;
  width: 100%;
  height: 100%;
  transform: translateZ($coin-thickness / 2);
}

.coin__edge {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;

  > view {
    position: absolute;
    top: 50%;
    left: 50%;
    width: $coin-thickness;
    height: $edge-face-length;
    margin-top: -$edge-face-length / 2;
    margin-left: -$coin-thickness / 2;
    background: linear-gradient(90deg, rgba(0, 0, 0, 0.32) 0%, rgba(0, 0, 0, 0) 48%, rgba(255, 255, 255, 0.28) 100%), var(--coin-color, rgb(255, 223, 95));
    transform-origin: center;
  }

  @for $i from 1 through $edge-faces {
    view:nth-child(#{$i}) {
      transform: rotateZ((360deg / $edge-faces) * ($i - 1)) rotateY(90deg) translateZ($coin-diameter / 2);
    }
  }
}

// 阴影 css
.coin__shadow {
  position: absolute;
  width: $coin-diameter;
  height: $coin-thickness;
  border-radius: 50%;
  background: #000;
  box-shadow: 0 0 $coin-thickness * 5 $coin-thickness * 5 #000;
  opacity: 0.125;
  transform: rotateX(90deg) translateZ(-$coin-diameter * 1.1) scale(0.5);
}

@keyframes rotate3d {
  0% {
    transform: perspective(1000px) rotateY(0deg);
  }
  100% {
    transform: perspective(1000px) rotateY(360deg);
  }
}

@keyframes shine {
  0%,
  15% {
    transform: translateY($coin-diameter * 2) rotate(-40deg);
  }
  50% {
    transform: translateY(-$coin-diameter) rotate(-40deg);
  }
}
</style>
