"use strict";
const common_vendor = require("../../common/vendor.js");
const request$1 = require("../../request.js");
const pages_themeConfig = require("../themeConfig.js");
const common_assets = require("../../common/assets.js");
const LUNAR_INFO = [
  19416,
  19168,
  42352,
  21717,
  53856,
  55632,
  91476,
  22176,
  39632,
  21970,
  19168,
  42422,
  42192,
  53840,
  119381,
  46400,
  54944,
  44450,
  38320,
  84343,
  18800,
  42160,
  46261,
  27216,
  27968,
  109396,
  11104,
  38256,
  21234,
  18800,
  25958,
  54432,
  59984,
  28309,
  23248,
  11104,
  100067,
  37600,
  116951,
  51536,
  54432,
  120998,
  46416,
  22176,
  107956,
  9680,
  37584,
  53938,
  43344,
  46423,
  27808,
  46416,
  86869,
  19872,
  42448,
  83315,
  21200,
  43432,
  59728,
  27296,
  44710,
  43856,
  19296,
  43748,
  42352,
  21088,
  62051,
  55632,
  23383,
  22176,
  38608,
  19925,
  19152,
  42192,
  54484,
  53840,
  54616,
  46400,
  46496,
  103846,
  38320,
  18864,
  43380,
  42160,
  45690,
  27216,
  27968,
  44870,
  43872,
  38256,
  19189,
  18800,
  25776,
  29859,
  59984,
  27480,
  23232,
  43872,
  38613,
  37600,
  51552,
  55636,
  54432,
  55888,
  30034,
  22176,
  43959,
  9680,
  37584,
  51893,
  43344,
  46240,
  47780,
  44368,
  21977,
  19360,
  42416,
  86390,
  21168,
  43312,
  31060,
  27296,
  44368,
  23378,
  19296,
  42726,
  42208,
  53856,
  60005,
  54576,
  23200,
  30371,
  38608,
  19415,
  19152,
  42192,
  118966,
  53840,
  54560,
  56645,
  46496,
  22224,
  21938,
  18864,
  42359,
  42160,
  43600,
  111189,
  27936,
  44448,
  84835,
  37744,
  18936,
  18800,
  25776,
  92326,
  59984,
  27424,
  108228,
  43744,
  41696,
  53987,
  51552,
  54615,
  54432,
  55888,
  23893,
  22176,
  42704,
  21972,
  21200,
  43448,
  43344,
  46240,
  46758,
  44368,
  21920,
  43940,
  42416,
  21168,
  45683,
  26928,
  29495,
  27296,
  44368,
  84821,
  19296,
  42352,
  21732,
  53600,
  59752,
  54560,
  55968,
  92838,
  22224,
  19168,
  43476,
  41680,
  53584,
  62034,
  54560
];
const MIN_LUNAR_YEAR = 1900;
const MAX_LUNAR_YEAR = 2100;
const LUNAR_BASE_UTC = Date.UTC(1900, 0, 31);
const LUNAR_MONTH_TEXT = ["正月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "冬月", "腊月"];
const LUNAR_DAY_STRINGS = [
  "初一",
  "初二",
  "初三",
  "初四",
  "初五",
  "初六",
  "初七",
  "初八",
  "初九",
  "初十",
  "十一",
  "十二",
  "十三",
  "十四",
  "十五",
  "十六",
  "十七",
  "十八",
  "十九",
  "二十",
  "廿一",
  "廿二",
  "廿三",
  "廿四",
  "廿五",
  "廿六",
  "廿七",
  "廿八",
  "廿九",
  "三十"
];
const request = new request$1.Request().http;
const _sfc_main = {
  name: "ActivationPage",
  data() {
    return {
      logo: "",
      logotop: "",
      currentStep: 1,
      loading: true,
      totalSteps: 2,
      currentTheme: pages_themeConfig.defaultTheme,
      themeConfig: pages_themeConfig.themeConfig,
      stepItems: [
        { value: 1, title: "验证正品码", subtitle: "确认真身" },
        { value: 2, title: "填写生日", subtitle: "守护灵兽降临" }
      ],
      verificationCode: "",
      verificationTime: "",
      eggId: "",
      eggName: "",
      brand: "",
      eggPersonality: "",
      guardianName: "",
      guardianDescription: "",
      guardianImage: "/static/zodiac/shengxiao.png",
      activationResult: null,
      userBirthday: "",
      solarBirthday: "",
      calendarType: "solar",
      calendarOptions: [
        { value: "solar", label: "公历" },
        { value: "lunar", label: "农历" }
      ],
      lunarDisplayText: "",
      lunarPickerRange: [[], [], []],
      lunarPickerValue: [0, 0, 0],
      lunarYears: [],
      lunarMonths: [],
      lunarDays: [],
      selectedLunarMeta: null,
      isActivating: false,
      itemUid: ""
    };
  },
  computed: {
    themeStyleVars() {
      const theme = this.themeConfig[this.currentTheme] || this.themeConfig[pages_themeConfig.defaultTheme];
      return {
        "--bg-start": theme.bgStart,
        "--coin-color": theme.textPrimary,
        "--bg-mid": theme.bgMid,
        "--bg-end": theme.bgEnd,
        "--bg-tail": theme.bgTail,
        "--panel-bg": theme.panelBg,
        "--panel-border": theme.panelBorder,
        "--panel-shadow": theme.panelShadow,
        "--panel-shadow-soft": theme.panelShadowSoft,
        "--button-gradient-start": theme.buttonGradientStart,
        "--button-gradient-mid": theme.buttonGradientMid,
        "--button-gradient-end": theme.buttonGradientEnd,
        "--button-text": theme.buttonText,
        "--button-shadow": theme.buttonShadow,
        "--text-primary": theme.textPrimary,
        "--text-secondary": theme.textSecondary,
        "--text-tertiary": theme.textTertiary,
        "--badge-gradient-start": theme.badgeGradientStart,
        "--badge-gradient-end": theme.badgeGradientEnd,
        "--badge-text": theme.badgeText,
        "--tag-good-bg": theme.tagGoodBg,
        "--tag-good-border": theme.tagGoodBorder,
        "--tag-good-text": theme.tagGoodText,
        "--tag-caution-bg": theme.tagCautionBg,
        "--tag-caution-border": theme.tagCautionBorder,
        "--tag-caution-text": theme.tagCautionText,
        "--overlay-bg": theme.overlayBg,
        "--card-border": theme.cardBorder,
        "--card-shadow": theme.cardShadow,
        "--modal-border": theme.modalBorder,
        "--modal-button-start": theme.modalButtonStart,
        "--modal-button-end": theme.modalButtonEnd,
        "--modal-button-text": theme.modalButtonText
      };
    },
    verificationCodeDisplay() {
      if (!this.verificationCode) {
        return "";
      }
      return this.verificationCode.replace(/\s+/g, "").replace(/(.{4})/g, "$1 ").trim();
    },
    formattedBirthday() {
      if (this.calendarType === "lunar") {
        return this.lunarDisplayText || "尚未选择";
      }
      return this.solarBirthday ? this.formatBirthday(this.solarBirthday) : "尚未选择";
    }
  },
  created() {
    this.setupLunarPicker();
  },
  onLoad(options) {
    this.loadItemverse(options == null ? void 0 : options.uid);
    const platform = common_vendor.index.getSystemInfoSync().platform;
    if (platform == "ios") {
      this.isIOS = true;
    }
    if (this.isIOS) {
      common_vendor.index.loadFontFace({
        family: "LingShouCalligraphy",
        source: 'url("https://vibe01.com/font.woff2")',
        success: console.log
      });
    } else {
      common_vendor.index.loadFontFace({
        family: "LingShouCalligraphy",
        source: 'url("https://vibe01.com/font.ttf")',
        success: console.log
      });
    }
  },
  methods: {
    async loadItemverse(uid) {
      if (!uid) {
        common_vendor.index.showToast({ title: "缺少灵器编号", icon: "none" });
        common_vendor.index.redirectTo({ url: "/pages/index/index" });
        return;
      }
      this.itemUid = uid;
      const response = await request({
        url: "/api/items/find-by-uid",
        method: "POST",
        data: { uid },
        hideLoading: true
      });
      this.loading = false;
      if (response == null ? void 0 : response.uid) {
        if (response == null ? void 0 : response.active) {
          common_vendor.index.redirectTo({ url: "/pages/homepage/homepage?uid=" + uid });
          return;
        }
        this.eggId = response.id || "";
        this.eggName = response.name || response.nickname || "灵兽花钱";
        this.brand = response.brand || "";
        this.logo = response.logo || "";
        this.logotop = response.logotop || "";
        this.eggPersonality = response.theme || "fire";
        this.verificationCode = response.genuineCode || response.authCode || response.code || response.uid || "";
        this.verificationTime = this.formatDateTime(/* @__PURE__ */ new Date());
        if (response.theme && this.themeConfig[response.theme]) {
          this.currentTheme = response.theme;
        }
        if (response.guardianName || response.zodiac) {
          this.guardianName = response.guardianName || response.zodiac;
          this.guardianImage = this.resolveGuardianAsset(this.guardianName);
        }
        if (response.guardianDesc || response.description) {
          this.guardianDescription = response.guardianDesc || response.description;
        }
      } else {
        common_vendor.index.redirectTo({ url: "/pages/index/index" });
      }
    },
    getStepStatus(stepValue) {
      if (this.currentStep === stepValue) {
        return "active";
      }
      if (this.currentStep > stepValue) {
        return "completed";
      }
      return "";
    },
    handleStepOneNext() {
      if (this.currentStep < 2) {
        this.currentStep = 2;
      }
    },
    onBirthdayChange(event) {
      var _a;
      const value = ((_a = event == null ? void 0 : event.detail) == null ? void 0 : _a.value) || "";
      this.solarBirthday = value;
      this.userBirthday = value;
      if (!value) {
        this.selectedLunarMeta = null;
        this.lunarDisplayText = "";
        return;
      }
      const lunarMeta = this.convertSolarToLunarMeta(value);
      if (lunarMeta) {
        this.selectedLunarMeta = lunarMeta;
        this.lunarDisplayText = this.formatLunarDisplay(lunarMeta);
        if (this.calendarType === "lunar") {
          this.syncLunarPickerValue(lunarMeta);
        }
      }
      this.updateGuardianByDate("solar", lunarMeta);
    },
    switchCalendarType(type) {
      if (this.calendarType === type) {
        return;
      }
      this.calendarType = type;
      if (type === "lunar") {
        if (this.userBirthday) {
          const meta = this.convertSolarToLunarMeta(this.userBirthday);
          if (meta) {
            this.selectedLunarMeta = meta;
            this.lunarDisplayText = this.formatLunarDisplay(meta);
            this.syncLunarPickerValue(meta);
          }
        }
      } else if (type === "solar") {
        this.solarBirthday = this.userBirthday;
      }
    },
    setupLunarPicker() {
      this.lunarYears = this.generateLunarYearOptions();
      const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
      const yearIndex = this.lunarYears.findIndex((item) => item.value === currentYear);
      const safeYearIndex = yearIndex >= 0 ? yearIndex : this.lunarYears.length - 1;
      const targetYear = this.lunarYears[safeYearIndex].value;
      this.lunarMonths = this.generateLunarMonthOptions(targetYear);
      this.lunarDays = this.generateLunarDayOptions(targetYear, this.lunarMonths[0]);
      this.lunarPickerValue = [safeYearIndex, 0, 0];
      this.updateLunarPickerRange();
    },
    generateLunarYearOptions() {
      const years = [];
      for (let year = MIN_LUNAR_YEAR; year <= MAX_LUNAR_YEAR; year += 1) {
        years.push({ label: `${year}年`, value: year });
      }
      return years;
    },
    generateLunarMonthOptions(year) {
      const months = [];
      const leap = this.leapMonth(year);
      for (let month = 1; month <= 12; month += 1) {
        months.push({ label: LUNAR_MONTH_TEXT[month - 1], month, isLeap: false, days: this.monthDays(year, month) });
        if (leap === month) {
          months.push({ label: `闰${LUNAR_MONTH_TEXT[month - 1]}`, month, isLeap: true, days: this.leapDays(year) });
        }
      }
      return months;
    },
    generateLunarDayOptions(year, monthInfo) {
      const days = [];
      const totalDays = monthInfo ? monthInfo.days : 29;
      for (let day = 1; day <= totalDays; day += 1) {
        days.push({ label: this.toLunarDayText(day), value: day });
      }
      return days;
    },
    updateLunarPickerRange() {
      this.lunarPickerRange = [
        this.lunarYears.map((item) => item.label),
        this.lunarMonths.map((item) => item.label),
        this.lunarDays.map((item) => item.label)
      ];
    },
    onLunarPickerConfirm(event) {
      var _a;
      const [yearIndex, monthIndex, dayIndex] = ((_a = event == null ? void 0 : event.detail) == null ? void 0 : _a.value) || [0, 0, 0];
      const yearInfo = this.lunarYears[yearIndex];
      const monthInfo = this.lunarMonths[monthIndex];
      const dayInfo = this.lunarDays[dayIndex];
      if (!yearInfo || !monthInfo || !dayInfo) {
        return;
      }
      const solarDate = this.convertLunarToSolarDate(yearInfo.value, monthInfo.month, dayInfo.value, !!monthInfo.isLeap);
      if (!solarDate) {
        common_vendor.index.showToast({ title: "暂不支持该日期", icon: "none" });
        return;
      }
      this.userBirthday = this.formatDate(solarDate);
      this.solarBirthday = this.userBirthday;
      this.selectedLunarMeta = {
        year: yearInfo.value,
        month: monthInfo.month,
        day: dayInfo.value,
        isLeap: !!monthInfo.isLeap
      };
      this.lunarDisplayText = this.formatLunarDisplay(this.selectedLunarMeta);
      this.lunarPickerValue = [yearIndex, monthIndex, dayIndex];
      this.updateGuardianByDate("lunar", this.selectedLunarMeta);
    },
    onLunarPickerColumnChange(event) {
      const { column, value } = (event == null ? void 0 : event.detail) || {};
      const pickerValue = [...this.lunarPickerValue];
      pickerValue[column] = value;
      if (column === 0) {
        const yearInfo = this.lunarYears[value];
        if (yearInfo) {
          this.lunarMonths = this.generateLunarMonthOptions(yearInfo.value);
          pickerValue[1] = 0;
          this.lunarDays = this.generateLunarDayOptions(yearInfo.value, this.lunarMonths[0]);
          pickerValue[2] = 0;
        }
      } else if (column === 1) {
        const yearInfo = this.lunarYears[pickerValue[0]];
        const monthInfo = this.lunarMonths[value];
        if (yearInfo && monthInfo) {
          this.lunarDays = this.generateLunarDayOptions(yearInfo.value, monthInfo);
          pickerValue[2] = Math.min(pickerValue[2], this.lunarDays.length - 1);
        }
      }
      this.lunarPickerValue = pickerValue;
      this.updateLunarPickerRange();
    },
    syncLunarPickerValue(meta) {
      if (!meta) {
        return;
      }
      const yearIndex = this.lunarYears.findIndex((item) => item.value === meta.year);
      if (yearIndex < 0) {
        return;
      }
      this.lunarMonths = this.generateLunarMonthOptions(meta.year);
      const monthIndex = this.lunarMonths.findIndex((item) => item.month === meta.month && !!item.isLeap === !!meta.isLeap);
      if (monthIndex < 0) {
        return;
      }
      this.lunarDays = this.generateLunarDayOptions(meta.year, this.lunarMonths[monthIndex]);
      const dayIndex = this.lunarDays.findIndex((item) => item.value === meta.day);
      this.lunarPickerValue = [Math.max(0, yearIndex), Math.max(0, monthIndex), Math.max(0, dayIndex)];
      this.updateLunarPickerRange();
    },
    formatLunarDisplay(meta) {
      if (!meta) {
        return "";
      }
      const monthText = LUNAR_MONTH_TEXT[meta.month - 1] || `${meta.month}月`;
      const dayText = this.toLunarDayText(meta.day);
      return `农历 ${meta.year}年${meta.isLeap ? "闰" : ""}${monthText}${dayText}`;
    },
    toLunarDayText(day) {
      return LUNAR_DAY_STRINGS[day - 1] || `初${day}`;
    },
    convertSolarToLunarMeta(dateStr) {
      if (!dateStr) {
        return null;
      }
      const date = new Date(dateStr.replace(/-/g, "/"));
      if (Number.isNaN(date.getTime())) {
        return null;
      }
      const result = this.solarToLunar(date);
      return result ? { year: result.year, month: result.month, day: result.day, isLeap: result.isLeap } : null;
    },
    convertLunarToSolarDate(year, month, day, isLeap) {
      const result = this.lunarToSolar(year, month, day, isLeap);
      return result;
    },
    updateGuardianByDate(sourceType, lunarMeta) {
      if (!this.userBirthday) {
        return;
      }
      const zodiacInfo = this.resolveZodiacByBirthday(this.userBirthday, sourceType, lunarMeta);
      if (zodiacInfo) {
        this.guardianName = zodiacInfo.name;
        this.guardianDescription = zodiacInfo.name;
        this.guardianImage = this.resolveGuardianAsset(zodiacInfo.name);
      }
    },
    confirmCompleteSetup() {
      if (this.isActivating || !this.userBirthday) {
        if (!this.userBirthday) {
          common_vendor.index.showToast({ title: "请选择生日", icon: "none" });
        }
        return;
      }
      common_vendor.index.showModal({
        title: "确认激活",
        content: "灵兽将与您的生日绑定，确认后短时间内无法修改，是否继续？",
        confirmText: "确认激活",
        cancelText: "再想想",
        success: (res) => {
          if (res.confirm) {
            this.completeSetup();
          }
        }
      });
    },
    async completeSetup() {
      var _a, _b;
      this.isActivating = true;
      try {
        const result = await request({
          url: "/api/items/bind",
          method: "POST",
          data: {
            bindID: `${((_a = common_vendor.index.getDeviceInfo()) == null ? void 0 : _a.platform) || "unknown"}-${((_b = common_vendor.index.getDeviceInfo()) == null ? void 0 : _b.deviceId) || "device"}`,
            uid: this.itemUid,
            name: this.eggName,
            ownerBirthday: this.userBirthday,
            ownerBirthdayType: this.calendarType,
            birthdayCalendarType: this.calendarType,
            birthday: this.formatDate(/* @__PURE__ */ new Date())
          },
          hideLoading: true
        });
        if (result) {
          this.activationResult = result;
          const guardianName = result.guardianName || result.zodiacName || result.zodiac || this.guardianName || "守护灵兽";
          this.guardianName = guardianName;
          this.guardianImage = this.resolveGuardianAsset(guardianName);
          common_vendor.index.showToast({ title: "激活成功", icon: "success" });
          setTimeout(() => {
            this.goHome();
          }, 800);
        } else {
          common_vendor.index.showToast({ title: "激活失败，请稍后重试", icon: "none" });
        }
      } catch (error) {
        common_vendor.index.showToast({ title: "网络异常，请稍后再试", icon: "none" });
      } finally {
        this.isActivating = false;
      }
    },
    resetFlow() {
      this.currentStep = 1;
    },
    goHome() {
      common_vendor.index.redirectTo({ url: "/pages/homepage/homepage?uid=" + this.itemUid });
    },
    formatDate(input) {
      const date = input instanceof Date ? input : new Date(input);
      const year = date.getFullYear();
      const month = `${date.getMonth() + 1}`.padStart(2, "0");
      const day = `${date.getDate()}`.padStart(2, "0");
      return `${year}-${month}-${day}`;
    },
    formatBirthday(dateStr) {
      const date = new Date(dateStr.replace(/-/g, "/"));
      const year = date.getFullYear();
      const month = `${date.getMonth() + 1}`.padStart(2, "0");
      const day = `${date.getDate()}`.padStart(2, "0");
      return `${year}年${month}月${day}日`;
    },
    formatDateTime(date) {
      const target = date instanceof Date ? date : new Date(date);
      const y = target.getFullYear();
      const m = `${target.getMonth() + 1}`.padStart(2, "0");
      const d = `${target.getDate()}`.padStart(2, "0");
      const hh = `${target.getHours()}`.padStart(2, "0");
      const mm = `${target.getMinutes()}`.padStart(2, "0");
      return `${y}-${m}-${d} ${hh}:${mm}`;
    },
    resolveGuardianAsset(identifier) {
      if (!identifier) {
        return "/static/zodiac/shengxiao.png";
      }
      const raw = identifier.toString().replace(/生肖|守护|灵兽|属|座/g, "").trim();
      const lower = raw.toLowerCase();
      const chineseMap = {
        鼠: "shengxiao",
        牛: "niuxiao",
        虎: "hushengxiao",
        兔: "tuxiao",
        龙: "shengxiao_1",
        蛇: "sheshengxiao",
        马: "mashengxiao",
        羊: "yangshengxiao",
        猴: "houshengxiao",
        鸡: "jishengxiao",
        狗: "gou",
        猪: "zhushengxiao"
      };
      const englishMap = {
        rat: "shengxiao",
        mouse: "shengxiao",
        ox: "niuxiao",
        cow: "niuxiao",
        tiger: "hushengxiao",
        rabbit: "tuxiao",
        hare: "tuxiao",
        dragon: "shengxiao_1",
        snake: "sheshengxiao",
        horse: "mashengxiao",
        goat: "yangshengxiao",
        sheep: "yangshengxiao",
        ram: "yangshengxiao",
        monkey: "houshengxiao",
        rooster: "jishengxiao",
        chicken: "jishengxiao",
        dog: "gou",
        pig: "zhushengxiao",
        boar: "zhushengxiao"
      };
      if (chineseMap[raw]) {
        return `/static/zodiac/${chineseMap[raw]}.png`;
      }
      if (englishMap[lower]) {
        return `/static/zodiac/${englishMap[lower]}.png`;
      }
      return "/static/zodiac/shengxiao.png";
    },
    resolveZodiacByBirthday(dateStr, calendarType = "solar", lunarMeta = null) {
      var _a;
      if (!dateStr) {
        return null;
      }
      let zodiacYear = null;
      if (calendarType === "lunar") {
        zodiacYear = (lunarMeta == null ? void 0 : lunarMeta.year) || ((_a = this.selectedLunarMeta) == null ? void 0 : _a.year);
      } else {
        const lunar = this.convertSolarToLunarMeta(dateStr);
        zodiacYear = lunar == null ? void 0 : lunar.year;
      }
      if (!zodiacYear) {
        return null;
      }
      const zodiacList = [
        { name: "属鼠", description: "机敏如鼠，灵韵牵引财运流动。" },
        { name: "属牛", description: "沉稳如牛，厚积薄发守护家业。" },
        { name: "属虎", description: "勇猛如虎，胆识开道气势如虹。" },
        { name: "属兔", description: "温润如兔，柔和心境凝聚福泽。" },
        { name: "属龙", description: "腾云之龙，掌握风云聚拢灵气。" },
        { name: "属蛇", description: "智慧如蛇，洞察机缘财路自来。" },
        { name: "属马", description: "奔腾如马，疾速迈向锦绣前程。" },
        { name: "属羊", description: "温雅如羊，祥瑞之气润泽万物。" },
        { name: "属猴", description: "机巧如猴，灵慧反应掌控财运。" },
        { name: "属鸡", description: "昂扬如鸡，报晓鸿运迎来新生。" },
        { name: "属狗", description: "忠诚如狗，守护财富稳如磐石。" },
        { name: "属猪", description: "福厚如猪，安享富足运势盈门。" }
      ];
      const baseYear = 1900;
      const index = (zodiacYear - baseYear) % 12;
      const zodiac = zodiacList[index >= 0 ? index : (index + 12) % 12];
      return zodiac || null;
    },
    lYearDays(year) {
      let sum = 348;
      const info = LUNAR_INFO[year - MIN_LUNAR_YEAR];
      for (let mask = 32768; mask > 8; mask >>= 1) {
        sum += info & mask ? 1 : 0;
      }
      return sum + this.leapDays(year);
    },
    leapMonth(year) {
      return LUNAR_INFO[year - MIN_LUNAR_YEAR] & 15;
    },
    leapDays(year) {
      const lm = this.leapMonth(year);
      if (!lm) {
        return 0;
      }
      return LUNAR_INFO[year - MIN_LUNAR_YEAR] & 65536 ? 30 : 29;
    },
    monthDays(year, month) {
      return LUNAR_INFO[year - MIN_LUNAR_YEAR] & 65536 >> month ? 30 : 29;
    },
    solarToLunar(date) {
      const time = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
      let offset = Math.floor((time - LUNAR_BASE_UTC) / 864e5);
      if (offset < 0) {
        return null;
      }
      let lunarYear = MIN_LUNAR_YEAR;
      let daysInYear = this.lYearDays(lunarYear);
      while (lunarYear < MAX_LUNAR_YEAR && offset >= daysInYear) {
        offset -= daysInYear;
        lunarYear += 1;
        daysInYear = this.lYearDays(lunarYear);
      }
      let leap = this.leapMonth(lunarYear);
      let lunarMonth = 1;
      let isLeap = false;
      while (lunarMonth <= 12) {
        let daysInMonth;
        if (leap > 0 && lunarMonth === leap + 1 && !isLeap) {
          lunarMonth -= 1;
          isLeap = true;
          daysInMonth = this.leapDays(lunarYear);
        } else {
          daysInMonth = this.monthDays(lunarYear, lunarMonth);
        }
        if (offset < daysInMonth) {
          break;
        }
        offset -= daysInMonth;
        if (isLeap && lunarMonth === leap) {
          isLeap = false;
        }
        lunarMonth += 1;
      }
      const lunarDay = offset + 1;
      return { year: lunarYear, month: lunarMonth, day: lunarDay, isLeap };
    },
    lunarToSolar(year, month, day, isLeapMonth = false) {
      if (year < MIN_LUNAR_YEAR || year > MAX_LUNAR_YEAR) {
        return null;
      }
      let offset = 0;
      for (let y = MIN_LUNAR_YEAR; y < year; y += 1) {
        offset += this.lYearDays(y);
      }
      const leap = this.leapMonth(year);
      for (let m = 1; m < month; m += 1) {
        offset += this.monthDays(year, m);
        if (leap === m) {
          offset += this.leapDays(year);
        }
      }
      if (isLeapMonth) {
        if (leap !== month) {
          return null;
        }
        offset += this.monthDays(year, month);
      }
      offset += day - 1;
      const utcTime = LUNAR_BASE_UTC + offset * 864e5;
      const date = new Date(utcTime);
      return new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.loading
  }, $data.loading ? {} : {}, {
    b: $data.logotop
  }, $data.logotop ? {
    c: $data.logotop
  } : {}, {
    d: $data.logo
  }, $data.logo ? {
    e: $data.logo
  } : {
    f: common_assets._imports_0$1
  }, {
    g: $data.currentStep === 1
  }, $data.currentStep === 1 ? common_vendor.e({
    h: $data.eggPersonality
  }, $data.eggPersonality ? {
    i: common_vendor.s(`background-image: url('https://itemverse-1302328644.cos.ap-guangzhou.myqcloud.com/${$data.eggPersonality}coin.png');`),
    j: common_vendor.f(100, (a, i, i0) => {
      return {
        a: i
      };
    })
  } : {}, {
    k: $data.eggPersonality == "metal"
  }, $data.eggPersonality == "metal" ? {} : {}, {
    l: $data.eggPersonality == "water"
  }, $data.eggPersonality == "water" ? {} : {}, {
    m: $data.eggPersonality == "fire"
  }, $data.eggPersonality == "fire" ? {} : {}, {
    n: $data.eggPersonality == "earth"
  }, $data.eggPersonality == "earth" ? {} : {}, {
    o: $data.eggPersonality == "wood"
  }, $data.eggPersonality == "wood" ? {} : {}, {
    p: $data.eggPersonality == "myth"
  }, $data.eggPersonality == "myth" ? {} : {}, {
    q: common_vendor.f($data.calendarOptions, (option, k0, i0) => {
      return {
        a: common_vendor.t(option.label),
        b: option.value,
        c: $data.calendarType === option.value ? 1 : "",
        d: common_vendor.o(($event) => $options.switchCalendarType(option.value), option.value)
      };
    }),
    r: $data.calendarType === "solar"
  }, $data.calendarType === "solar" ? common_vendor.e({
    s: $data.solarBirthday
  }, $data.solarBirthday ? {
    t: common_vendor.t($options.formattedBirthday)
  } : {}, {
    v: $data.solarBirthday,
    w: common_vendor.o((...args) => $options.onBirthdayChange && $options.onBirthdayChange(...args))
  }) : common_vendor.e({
    x: $data.lunarDisplayText
  }, $data.lunarDisplayText ? {
    y: common_vendor.t($options.formattedBirthday)
  } : {}, {
    z: $data.lunarPickerRange,
    A: $data.lunarPickerValue,
    B: common_vendor.o((...args) => $options.onLunarPickerConfirm && $options.onLunarPickerConfirm(...args)),
    C: common_vendor.o((...args) => $options.onLunarPickerColumnChange && $options.onLunarPickerColumnChange(...args))
  }), {
    D: $data.calendarType === "lunar" && $data.lunarDisplayText
  }, $data.calendarType === "lunar" && $data.lunarDisplayText ? {
    E: common_vendor.t($data.lunarDisplayText)
  } : {}, {
    F: $data.guardianName
  }, $data.guardianName ? {
    G: $data.guardianImage,
    H: common_vendor.t($data.guardianDescription)
  } : {}) : {}, {
    I: common_vendor.t($data.isActivating ? "激活中..." : "确认激活"),
    J: !$data.userBirthday || $data.isActivating ? 1 : "",
    K: common_vendor.o((...args) => $options.confirmCompleteSetup && $options.confirmCompleteSetup(...args)),
    L: common_vendor.s($options.themeStyleVars)
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-ff540189"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/birth/birthpage.js.map
