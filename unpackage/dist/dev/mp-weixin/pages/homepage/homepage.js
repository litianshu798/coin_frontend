"use strict";
const common_vendor = require("../../common/vendor.js");
const request$1 = require("../../request.js");
const common_assets = require("../../common/assets.js");
const request = new request$1.Request().http;
const _sfc_main = {
  name: "FortuneDrawingPage",
  data() {
    return {
      drawState: "idle",
      loading: true,
      todayDate: "",
      itemdata: "",
      id: "",
      zodiac: "/static/zodiac/shengxiao.png",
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
      interpretationDisplayText: "",
      typewriterTimer: null,
      typewriterSpeed: 45,
      currentTheme: "fire",
      themeOptions: [
        { value: "metal", label: "金", preview: "linear-gradient(135deg, #f4d38a 0%, #c7853b 100%)" },
        { value: "wood", label: "木", preview: "linear-gradient(135deg, #9bd893 0%, #3f9963 100%)" },
        { value: "water", label: "水", preview: "linear-gradient(135deg, #88c7ff 0%, #2a6bdc 100%)" },
        { value: "fire", label: "火", preview: "linear-gradient(135deg, #ff9c7a 0%, #d7463f 100%)" },
        { value: "earth", label: "土", preview: "linear-gradient(135deg, #d4b68f 0%, #8c6838 100%)" }
      ],
      themeTaglineMap: {
        metal: "日进斗金",
        water: "水到渠成",
        fire: "红红火火",
        earth: "安居乐业",
        wood: "步步生花",
        myth: "时来运转"
      },
      themeConfig: {
        metal: {
          bgStart: "#4b3307",
          bgMid: "#7d5110",
          bgEnd: "#c4881a",
          bgTail: "#f9d96e",
          panelBg: "rgba(255, 244, 217, 0.82)",
          panelBorder: "rgba(255, 220, 150, 0.6)",
          panelShadow: "rgba(244, 198, 110, 0.55)",
          panelShadowSoft: "rgba(121, 82, 24, 0.32)",
          cardBg: "rgb(255, 252, 246)",
          titleGradientStart: "#fff6cf",
          titleGradientMid: "#f3c241",
          titleGradientEnd: "#fffbe6",
          buttonGradientStart: "#ffeaa6",
          buttonGradientMid: "#f0c240",
          buttonGradientEnd: "#fff6d9",
          buttonText: "#5c3608",
          buttonShadow: "rgba(240, 178, 64, 0.6)",
          tipText: "rgba(255, 242, 218, 0.9)",
          cardBgStart: "rgba(255, 252, 244, 0.96)",
          cardBgEnd: "rgba(255, 247, 232, 0.96)",
          cardBorder: "rgba(255, 224, 170, 0.6)",
          cardShadow: "rgba(73, 47, 13, 0.22)",
          badgeGradientStart: "rgba(255, 244, 204, 0.95)",
          badgeGradientEnd: "rgba(237, 186, 76, 0.85)",
          badgeText: "#432402",
          textPrimary: "rgba(226, 170, 40, 0.95)",
          textSecondary: "rgba(226, 170, 40, 0.78)",
          textTertiary: "rgba(255, 238, 204, 0.85)",
          tagGoodBg: "rgba(243, 198, 96, 0.45)",
          tagGoodBorder: "rgba(255, 224, 170, 0.5)",
          tagGoodText: "#fff8e4",
          tagCautionBg: "rgba(181, 110, 40, 0.4)",
          tagCautionBorder: "rgba(221, 160, 92, 0.45)",
          tagCautionText: "#ffe8d2",
          overlayBg: "rgba(30, 18, 6, 0.7)",
          modalBg: "rgba(255, 249, 232, 0.96)",
          modalBorder: "rgba(236, 188, 110, 0.5)",
          modalButtonStart: "#ffe6b0",
          modalButtonEnd: "#f0bd45",
          modalButtonText: "#4a2906",
          historyChipBg: "rgba(255, 241, 210, 0.72)",
          historyChipBorder: "rgba(239, 196, 126, 0.5)",
          historyChipActiveBg: "rgba(247, 212, 137, 0.85)",
          historyChipActiveBorder: "rgba(230, 180, 98, 0.6)",
          historyChipText: "rgba(84, 48, 10, 0.92)",
          historyChipSubtext: "rgba(110, 70, 20, 0.75)"
        },
        wood: {
          bgStart: "#0f2418",
          bgMid: "#1a3a26",
          bgEnd: "#245238",
          bgTail: "#2f3c2a",
          panelBg: "rgba(22, 48, 34, 0.6)",
          cardBg: "rgb(247, 255, 244)",
          panelBorder: "rgba(166, 210, 168, 0.22)",
          panelShadow: "rgba(120, 190, 125, 0.45)",
          panelShadowSoft: "rgba(10, 28, 18, 0.45)",
          titleGradientStart: "#e1f6d9",
          titleGradientMid: "#7ec683",
          titleGradientEnd: "#f0ffe6",
          buttonGradientStart: "#d9f2c7",
          buttonGradientMid: "#7fc47b",
          buttonGradientEnd: "#f1ffdd",
          buttonText: "#1f4b2d",
          buttonShadow: "rgba(108, 178, 114, 0.45)",
          tipText: "rgba(207, 236, 214, 0.78)",
          cardBgStart: "rgba(26, 56, 39, 0.92)",
          cardBgEnd: "rgba(16, 36, 27, 0.92)",
          cardBorder: "rgba(172, 214, 174, 0.2)",
          cardShadow: "rgba(6, 18, 12, 0.45)",
          badgeGradientStart: "rgba(216, 247, 205, 0.85)",
          badgeGradientEnd: "rgba(123, 196, 119, 0.7)",
          badgeText: "#1f412b",
          textPrimary: "rgba(13, 119, 41, 0.72)",
          textSecondary: "rgba(13, 119, 41, 0.72)",
          textTertiary: "rgba(198, 228, 206, 0.62)",
          tagGoodBg: "rgba(123, 196, 119, 0.38)",
          tagGoodBorder: "rgba(173, 222, 178, 0.32)",
          tagGoodText: "#e6f7e0",
          tagCautionBg: "rgba(87, 132, 98, 0.4)",
          tagCautionBorder: "rgba(133, 181, 143, 0.36)",
          tagCautionText: "#d6f1de",
          overlayBg: "rgba(7, 20, 12, 0.72)",
          modalBg: "rgba(18, 38, 28, 0.94)",
          modalBorder: "rgba(142, 185, 150, 0.3)",
          modalButtonStart: "#d6f2c8",
          modalButtonEnd: "#78c186",
          modalButtonText: "#173c28",
          historyChipBg: "rgba(31, 60, 41, 0.56)",
          historyChipBorder: "rgba(158, 206, 168, 0.16)",
          historyChipActiveBg: "rgba(71, 111, 77, 0.76)",
          historyChipActiveBorder: "rgba(158, 206, 168, 0.4)",
          historyChipText: "rgba(226, 246, 229, 0.92)",
          historyChipSubtext: "rgba(215, 242, 221, 0.7)"
        },
        water: {
          bgStart: "#0d1c32",
          bgMid: "#133458",
          bgEnd: "#1f4f7a",
          bgTail: "#1b3f63",
          panelBg: "rgba(18, 46, 72, 0.62)",
          cardBg: "rgb(244, 249, 254)",
          panelBorder: "rgba(150, 195, 255, 0.22)",
          panelShadow: "rgba(86, 150, 221, 0.45)",
          panelShadowSoft: "rgba(10, 20, 36, 0.45)",
          titleGradientStart: "#d2e8ff",
          titleGradientMid: "#5c9be6",
          titleGradientEnd: "#eaf4ff",
          buttonGradientStart: "#b8e0ff",
          buttonGradientMid: "#4b8fe1",
          buttonGradientEnd: "#e2f2ff",
          buttonText: "#113a64",
          buttonShadow: "rgba(82, 146, 215, 0.45)",
          tipText: "rgba(198, 226, 255, 0.8)",
          cardBgStart: "rgba(24, 54, 82, 0.94)",
          cardBgEnd: "rgba(17, 38, 62, 0.94)",
          cardBorder: "rgba(132, 180, 232, 0.24)",
          cardShadow: "rgba(4, 14, 24, 0.48)",
          badgeGradientStart: "rgba(184, 224, 255, 0.88)",
          badgeGradientEnd: "rgba(86, 150, 221, 0.72)",
          badgeText: "#0f2f50",
          textPrimary: "rgba(16, 120, 231, 0.78)",
          textSecondary: "rgba(16, 120, 231, 0.78)",
          textTertiary: "rgba(185, 210, 240, 0.68)",
          tagGoodBg: "rgba(104, 170, 232, 0.38)",
          tagGoodBorder: "rgba(158, 202, 255, 0.36)",
          tagGoodText: "#e4f1ff",
          tagCautionBg: "rgba(80, 120, 166, 0.46)",
          tagCautionBorder: "rgba(126, 167, 210, 0.38)",
          tagCautionText: "#d8ecff",
          overlayBg: "rgba(6, 16, 30, 0.76)",
          modalBg: "rgba(15, 34, 56, 0.95)",
          modalBorder: "rgba(108, 162, 218, 0.32)",
          modalButtonStart: "#bde3ff",
          modalButtonEnd: "#4c8fe3",
          modalButtonText: "#0d2c4e",
          historyChipBg: "rgba(27, 56, 82, 0.58)",
          historyChipBorder: "rgba(144, 189, 242, 0.2)",
          historyChipActiveBg: "rgba(53, 96, 138, 0.78)",
          historyChipActiveBorder: "rgba(144, 189, 242, 0.45)",
          historyChipText: "rgba(220, 239, 255, 0.95)",
          historyChipSubtext: "rgba(198, 226, 255, 0.8)"
        },
        fire: {
          bgStart: "#2a0f14",
          bgMid: "#3f1a1e",
          bgEnd: "#61251d",
          bgTail: "#7c2f21",
          panelBg: "rgba(66, 24, 21, 0.62)",
          cardBg: "rgb(255, 245, 244)",
          panelBorder: "rgba(255, 173, 150, 0.24)",
          panelShadow: "rgba(220, 102, 78, 0.48)",
          panelShadowSoft: "rgba(32, 10, 8, 0.5)",
          titleGradientStart: "#ffd9c1",
          titleGradientMid: "#f16b4f",
          titleGradientEnd: "#ffe8d9",
          buttonGradientStart: "#ffc6a3",
          buttonGradientMid: "#f36b4d",
          buttonGradientEnd: "#ffe2ce",
          buttonText: "#601f16",
          buttonShadow: "rgba(230, 104, 80, 0.48)",
          tipText: "rgba(255, 219, 206, 0.76)",
          cardBgStart: "rgba(83, 30, 27, 0.94)",
          cardBgEnd: "rgba(52, 18, 16, 0.94)",
          cardBorder: "rgba(255, 187, 168, 0.26)",
          cardShadow: "rgba(28, 8, 6, 0.55)",
          badgeGradientStart: "rgba(255, 199, 168, 0.88)",
          badgeGradientEnd: "rgba(240, 110, 82, 0.78)",
          badgeText: "#4a120d",
          textPrimary: "rgba(195, 57, 15, 0.76)",
          textSecondary: "rgba(195, 57, 15, 0.76)",
          textTertiary: "rgba(255, 204, 186, 0.66)",
          tagGoodBg: "rgba(240, 130, 90, 0.42)",
          tagGoodBorder: "rgba(255, 188, 162, 0.35)",
          tagGoodText: "#ffe1d5",
          tagCautionBg: "rgba(160, 68, 52, 0.5)",
          tagCautionBorder: "rgba(210, 100, 80, 0.38)",
          tagCautionText: "#ffd8cf",
          overlayBg: "rgba(32, 8, 6, 0.75)",
          modalBg: "rgba(58, 20, 17, 0.95)",
          modalBorder: "rgba(236, 132, 102, 0.36)",
          modalButtonStart: "#ffc7a6",
          modalButtonEnd: "#f06744",
          modalButtonText: "#4a140d",
          historyChipBg: "rgba(78, 28, 24, 0.62)",
          historyChipBorder: "rgba(245, 166, 142, 0.22)",
          historyChipActiveBg: "rgba(120, 46, 34, 0.78)",
          historyChipActiveBorder: "rgba(239, 148, 120, 0.48)",
          historyChipText: "rgba(255, 224, 214, 0.94)",
          historyChipSubtext: "rgba(255, 208, 192, 0.74)"
        },
        myth: {
          bgStart: "#2a0f14",
          bgMid: "#3f1a1e",
          bgEnd: "#61251d",
          bgTail: "#7c2f21",
          panelBg: "rgba(66, 24, 21, 0.62)",
          cardBg: "rgb(255, 245, 244)",
          panelBorder: "rgba(255, 173, 150, 0.24)",
          panelShadow: "rgba(220, 102, 78, 0.48)",
          panelShadowSoft: "rgba(32, 10, 8, 0.5)",
          titleGradientStart: "#ffd9c1",
          titleGradientMid: "#f16b4f",
          titleGradientEnd: "#ffe8d9",
          buttonGradientStart: "#ffc6a3",
          buttonGradientMid: "#f36b4d",
          buttonGradientEnd: "#ffe2ce",
          buttonText: "#601f16",
          buttonShadow: "rgba(230, 104, 80, 0.48)",
          tipText: "rgba(255, 219, 206, 0.76)",
          cardBgStart: "rgba(83, 30, 27, 0.94)",
          cardBgEnd: "rgba(52, 18, 16, 0.94)",
          cardBorder: "rgba(255, 187, 168, 0.26)",
          cardShadow: "rgba(28, 8, 6, 0.55)",
          badgeGradientStart: "rgba(255, 199, 168, 0.88)",
          badgeGradientEnd: "rgba(240, 110, 82, 0.78)",
          badgeText: "#4a120d",
          textPrimary: "rgba(195, 57, 15, 0.76)",
          textSecondary: "rgba(195, 57, 15, 0.76)",
          textTertiary: "rgba(255, 204, 186, 0.66)",
          tagGoodBg: "rgba(240, 130, 90, 0.42)",
          tagGoodBorder: "rgba(255, 188, 162, 0.35)",
          tagGoodText: "#ffe1d5",
          tagCautionBg: "rgba(160, 68, 52, 0.5)",
          tagCautionBorder: "rgba(210, 100, 80, 0.38)",
          tagCautionText: "#ffd8cf",
          overlayBg: "rgba(32, 8, 6, 0.75)",
          modalBg: "rgba(58, 20, 17, 0.95)",
          modalBorder: "rgba(236, 132, 102, 0.36)",
          modalButtonStart: "#ffc7a6",
          modalButtonEnd: "#f06744",
          modalButtonText: "#4a140d",
          historyChipBg: "rgba(78, 28, 24, 0.62)",
          historyChipBorder: "rgba(245, 166, 142, 0.22)",
          historyChipActiveBg: "rgba(120, 46, 34, 0.78)",
          historyChipActiveBorder: "rgba(239, 148, 120, 0.48)",
          historyChipText: "rgba(255, 224, 214, 0.94)",
          historyChipSubtext: "rgba(255, 208, 192, 0.74)"
        },
        earth: {
          bgStart: "#1d150d",
          bgMid: "#2c2316",
          bgEnd: "#3b2d1a",
          bgTail: "#4a3620",
          panelBg: "rgba(53, 42, 28, 0.62)",
          cardBg: "rgb(255, 249, 244)",
          panelBorder: "rgba(224, 198, 158, 0.22)",
          panelShadow: "rgba(190, 146, 86, 0.45)",
          panelShadowSoft: "rgba(24, 16, 8, 0.48)",
          titleGradientStart: "#f3e0c4",
          titleGradientMid: "#c48a45",
          titleGradientEnd: "#f8ebd3",
          buttonGradientStart: "#f1d4a8",
          buttonGradientMid: "#c99752",
          buttonGradientEnd: "#f8e6c8",
          buttonText: "#503210",
          buttonShadow: "rgba(197, 151, 82, 0.45)",
          tipText: "rgba(237, 220, 196, 0.78)",
          cardBgStart: "rgba(64, 48, 30, 0.94)",
          cardBgEnd: "rgba(43, 30, 20, 0.94)",
          cardBorder: "rgba(217, 188, 140, 0.24)",
          cardShadow: "rgba(22, 14, 6, 0.5)",
          badgeGradientStart: "rgba(242, 214, 170, 0.88)",
          badgeGradientEnd: "rgba(196, 147, 82, 0.72)",
          badgeText: "#4c3414",
          textPrimary: "rgba(170, 131, 11, 0.78)",
          textSecondary: "rgba(170, 131, 11, 0.78)",
          textTertiary: "rgba(219, 198, 166, 0.66)",
          tagGoodBg: "rgba(201, 155, 90, 0.4)",
          tagGoodBorder: "rgba(236, 205, 157, 0.36)",
          tagGoodText: "#f6e6ce",
          tagCautionBg: "rgba(141, 98, 52, 0.46)",
          tagCautionBorder: "rgba(188, 146, 102, 0.4)",
          tagCautionText: "#f1dfc8",
          overlayBg: "rgba(28, 20, 12, 0.74)",
          modalBg: "rgba(52, 40, 26, 0.95)",
          modalBorder: "rgba(208, 173, 126, 0.34)",
          modalButtonStart: "#f3dab3",
          modalButtonEnd: "#c79552",
          modalButtonText: "#4a2f12",
          historyChipBg: "rgba(70, 52, 30, 0.6)",
          historyChipBorder: "rgba(224, 190, 140, 0.22)",
          historyChipActiveBg: "rgba(108, 78, 42, 0.78)",
          historyChipActiveBorder: "rgba(217, 181, 128, 0.42)",
          historyChipText: "rgba(244, 224, 196, 0.9)",
          historyChipSubtext: "rgba(229, 204, 168, 0.72)"
        }
      },
      flag: 0,
      shake: 1800,
      last_update: 0,
      x: 0,
      y: 0,
      z: 0,
      last_x: 0,
      last_y: 0,
      last_z: 0,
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
    };
  },
  computed: {
    activeRecord() {
      return this.displayedRecord;
    },
    todayDisplay() {
      return this.todayDate ? this.formatDisplayDate(this.todayDate) : "";
    },
    titleGradientStyle() {
      const theme = this.themeConfig[this.currentTheme] || this.themeConfig.fire;
      return {
        background: `linear-gradient(135deg, ${theme.titleGradientStart}, ${theme.titleGradientMid} 45%, ${theme.titleGradientEnd})`,
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        color: "transparent",
        WebkitTextFillColor: "transparent"
      };
    },
    themeStyleVars() {
      const theme = this.themeConfig[this.currentTheme] || this.themeConfig.fire || {};
      return {
        "--bg-start": theme.bgStart,
        "--bg-mid": theme.bgMid,
        "--card-bg": theme.cardBg,
        "--bg-end": theme.bgEnd,
        "--bg-tail": theme.bgTail,
        "--panel-bg": theme.panelBg,
        "--panel-border": theme.panelBorder,
        "--panel-shadow": theme.panelShadow,
        "--panel-shadow-soft": theme.panelShadowSoft,
        "--title-gradient-start": theme.titleGradientStart,
        "--title-gradient-mid": theme.titleGradientMid,
        "--title-gradient-end": theme.titleGradientEnd,
        "--button-gradient-start": theme.buttonGradientStart,
        "--button-gradient-mid": theme.buttonGradientMid,
        "--button-gradient-end": theme.buttonGradientEnd,
        "--button-text": theme.buttonText,
        "--button-shadow": theme.buttonShadow,
        "--tip-text": theme.tipText,
        "--card-bg-start": theme.cardBgStart,
        "--card-bg-end": theme.cardBgEnd,
        "--card-border": theme.cardBorder,
        "--card-shadow": theme.cardShadow,
        "--badge-gradient-start": theme.badgeGradientStart,
        "--badge-gradient-end": theme.badgeGradientEnd,
        "--badge-text": theme.badgeText,
        "--text-primary": theme.textPrimary,
        "--text-secondary": theme.textSecondary,
        "--text-tertiary": theme.textTertiary,
        "--tag-good-bg": theme.tagGoodBg,
        "--tag-good-border": theme.tagGoodBorder,
        "--tag-good-text": theme.tagGoodText,
        "--tag-caution-bg": theme.tagCautionBg,
        "--tag-caution-border": theme.tagCautionBorder,
        "--tag-caution-text": theme.tagCautionText,
        "--overlay-bg": theme.overlayBg,
        "--modal-bg": theme.modalBg,
        "--modal-border": theme.modalBorder,
        "--modal-button-start": theme.modalButtonStart,
        "--modal-button-end": theme.modalButtonEnd,
        "--modal-button-text": theme.modalButtonText,
        "--history-chip-bg": theme.historyChipBg,
        "--history-chip-border": theme.historyChipBorder,
        "--history-chip-active-bg": theme.historyChipActiveBg,
        "--history-chip-active-border": theme.historyChipActiveBorder,
        "--history-chip-text": theme.historyChipText,
        "--history-chip-subtext": theme.historyChipSubtext
      };
    },
    shareCanvasInlineStyle() {
      return `width:${this.shareCanvasWidth}rpx;height:${this.shareCanvasHeight}rpx;`;
    },
    brandDisplayName() {
      var _a, _b, _c;
      return ((_a = this.itemdata) == null ? void 0 : _a.brandName) || ((_b = this.itemdata) == null ? void 0 : _b.storeName) || ((_c = this.itemdata) == null ? void 0 : _c.ownerName) || "有围生肖花钱";
    }
  },
  onLoad(options) {
    if (options.view) {
      this.view = true;
    }
    this.initializeBaseData(options.uid);
    this.armSplashFailsafe();
    this.uid = options.uid;
    const platform = common_vendor.index.getSystemInfoSync().platform;
    if (platform == "ios") {
      this.isIOS = true;
    }
    if (this.isIOS) {
      common_vendor.index.loadFontFace({
        family: "LingShouCalligraphy",
        source: 'url("https://vibe01.com/font.woff2")'
      });
    } else {
      common_vendor.index.loadFontFace({
        family: "LingShouCalligraphy",
        source: 'url("https://vibe01.com/font.ttf")'
      });
    }
  },
  onUnload() {
    this.clearTimers();
    this.teardownShakeListener();
    this.clearSplashTimers();
  },
  methods: {
    shareApplication() {
    },
    formatChineseOrdinal(value) {
      const safeValue = value === void 0 || value === null ? "" : String(value);
      const trimmedValue = safeValue.trim();
      if (!trimmedValue) {
        return "";
      }
      if (trimmedValue.startsWith("第")) {
        return trimmedValue;
      }
      const numericValue = Number(trimmedValue);
      if (!Number.isFinite(numericValue)) {
        return `第${trimmedValue}`;
      }
      if (numericValue === 0) {
        return "第零";
      }
      if (numericValue < 0) {
        return `第${numericValue}`;
      }
      const integerValue = Math.floor(numericValue);
      const cnNums = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
      const cnUnits = ["", "十", "百", "千"];
      const cnSectionUnits = ["", "万", "亿", "兆"];
      const convertSection = (section) => {
        const originalSection = section;
        let sectionStr = "";
        let zeroPending = false;
        for (let i = 3; i >= 0; i--) {
          const unitBase = Math.pow(10, i);
          const digit = Math.floor(section / unitBase);
          section %= unitBase;
          if (digit === 0) {
            if (sectionStr && !zeroPending) {
              zeroPending = true;
            }
          } else {
            if (zeroPending) {
              sectionStr += cnNums[0];
              zeroPending = false;
            }
            sectionStr += cnNums[digit] + cnUnits[i];
          }
        }
        if (originalSection >= 10 && originalSection < 20) {
          sectionStr = sectionStr.replace(/^一十/, "十");
        }
        return sectionStr || cnNums[0];
      };
      let remaining = integerValue;
      let sectionIndex = 0;
      let result = "";
      let zeroGap = false;
      while (remaining > 0) {
        const section = remaining % 1e4;
        const hasMoreSections = Math.floor(remaining / 1e4) > 0;
        if (section !== 0) {
          const sectionStr = convertSection(section);
          const suffix = result ? zeroGap ? `${cnNums[0]}${result}` : result : "";
          result = `${sectionStr}${cnSectionUnits[sectionIndex]}${suffix}`;
          zeroGap = hasMoreSections && (section < 1e3 || section % 1e3 === 0);
        } else {
          if (result) {
            zeroGap = true;
          }
        }
        remaining = Math.floor(remaining / 1e4);
        sectionIndex += 1;
      }
      result = result.replace(/零+/g, "零").replace(/零(万|亿|兆)/g, "$1").replace(/零$/g, "").replace(/^零/, "");
      if (result.startsWith("一十")) {
        result = result.slice(1);
      }
      return `第${result || cnNums[0]}`;
    },
    armSplashFailsafe() {
      if (this.splashFailsafeTimer) {
        clearTimeout(this.splashFailsafeTimer);
      }
      this.splashFailsafeTimer = setTimeout(() => {
        this.scheduleSplashDismiss(0);
      }, 4800);
    },
    scheduleSplashDismiss(delay = 600) {
      if (!this.showSplash || this.splashLeaving) {
        return;
      }
      if (this.splashTimer) {
        clearTimeout(this.splashTimer);
        this.splashTimer = null;
      }
      this.splashTimer = setTimeout(() => {
        this.splashLeaving = true;
        if (this.splashCleanupTimer) {
          clearTimeout(this.splashCleanupTimer);
        }
        this.splashCleanupTimer = setTimeout(() => {
        }, 1020);
      }, Math.max(delay, 0));
    },
    clearSplashTimers() {
      if (this.splashTimer) {
        clearTimeout(this.splashTimer);
        this.splashTimer = null;
      }
      if (this.splashCleanupTimer) {
        clearTimeout(this.splashCleanupTimer);
        this.splashCleanupTimer = null;
      }
      if (this.splashFailsafeTimer) {
        clearTimeout(this.splashFailsafeTimer);
        this.splashFailsafeTimer = null;
      }
    },
    setupShakeDetection() {
      this.attachDeviceMotionListener();
    },
    deviceMotionHandler(eventData) {
      if (this.flag == 0) {
        var acceleration = eventData.accelerationIncludingGravity, currTime = (/* @__PURE__ */ new Date()).valueOf(), diffTime = currTime - this.last_update;
        if (diffTime > 100) {
          this.last_update = currTime;
          this.x = acceleration.x;
          this.y = acceleration.y;
          this.z = acceleration.z;
          var speed = Math.abs(this.x + this.y + this.z - this.last_x - this.last_y - this.last_z) / diffTime * 1e4;
          if (speed > this.shake) {
            this.startDrawing();
          }
          this.last_x = this.x;
          this.last_y = this.y;
          this.last_z = this.z;
        }
      }
    },
    iosGrantedTips() {
      this.startDrawing();
    },
    ios13granted() {
      DeviceMotionEvent.requestPermission().then((permissionState) => {
        if (permissionState === "granted") {
          window.addEventListener("devicemotion", this.deviceMotionHandler, true);
        }
      }).catch((error) => {
        alert(error);
      });
    },
    attachDeviceMotionListener() {
      common_vendor.index.startAccelerometer();
      common_vendor.index.onAccelerometerChange((res) => {
        if (res.x > 2 || res.y > 2 || res.z > 2) {
          if (!this.loading) {
            this.startDrawing();
          }
        }
      });
    },
    teardownShakeListener() {
      common_vendor.index.stopAccelerometer();
    },
    resolveZodiacByBirthday(dateStr) {
      if (!dateStr) {
        return null;
      }
      const date = new Date(dateStr.replace(/-/g, "/"));
      if (Number.isNaN(date.getTime())) {
        return null;
      }
      const year = date.getFullYear();
      const zodiacList = ["鼠", "牛", "虎", "兔", "龙", "蛇", "马", "羊", "猴", "鸡", "狗", "猪"];
      const baseYear = 1900;
      const index = (year - baseYear) % 12;
      const zodiac = zodiacList[index >= 0 ? index : (index + 12) % 12];
      this.resolveGuardianAsset(zodiac);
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
        this.zodiac = `/static/zodiac/${chineseMap[raw]}.png`;
      } else if (englishMap[lower]) {
        this.zodiac = `/static/zodiac/${englishMap[lower]}.png`;
      } else {
        this.zodiac = "/static/zodiac/shengxiao.png";
      }
    },
    async initializeBaseData(uid) {
      if (!uid) {
        const stored_uid = common_vendor.index.getStorageSync("uid");
        if (!stored_uid) {
          this.scheduleSplashDismiss(0);
          common_vendor.index.redirectTo({
            url: "/pages/index/index"
          });
          return;
        }
        uid = stored_uid;
      }
      let res_data = await request({
        url: "/api/items/find-by-uid",
        method: "POST",
        data: {
          uid
        },
        hideLoading: true
      });
      this.loading = false;
      if (res_data == null ? void 0 : res_data.uid) {
        this.uid = uid;
        if (!this.view) {
          common_vendor.index.setStorageSync("uid", uid);
        }
        if (!res_data.active) {
          this.scheduleSplashDismiss(0);
          common_vendor.index.redirectTo({
            url: "/pages/index/index?uid=" + (res_data == null ? void 0 : res_data.uid)
          });
        }
        this.itemdata = res_data;
        this.id = res_data == null ? void 0 : res_data.id;
        this.currentTheme = (res_data == null ? void 0 : res_data.theme) || "fire";
        common_vendor.index.setBackgroundColor({
          backgroundColor: this.themeConfig[this.currentTheme].bgStart,
          backgroundColorTop: this.themeConfig[this.currentTheme].bgStart,
          backgroundColorBottom: this.themeConfig[this.currentTheme].bgEnd
        });
        this.resolveZodiacByBirthday(res_data.ownerBirthday);
      } else {
        this.scheduleSplashDismiss(0);
        common_vendor.index.redirectTo({
          url: "/pages/index/index"
        });
      }
      const lunar = await request({
        url: "/api/fortune/lunar",
        method: "POST",
        data: {
          itemId: this.id
        },
        hideLoading: true
      });
      common_vendor.index.__f__("log", "at pages/homepage/homepage.vue:1003", lunar);
      this.lunarData = lunar || null;
      this.todayDate = this.formatDate(/* @__PURE__ */ new Date());
      this.decorativeSticks = Array.from({ length: 18 }, (_, index) => index);
      this.queryHistory(true);
    },
    restoreTheme() {
      try {
        if (common_vendor.index.getStorageSync) {
          const storedTheme = common_vendor.index.getStorageSync("fortune_theme");
          if (storedTheme && this.themeConfig[storedTheme]) {
            this.currentTheme = storedTheme;
          }
        }
      } catch (error) {
      }
    },
    async queryHistory(firsttime = false) {
      var _a, _b;
      let res_data = await request({
        url: "/api/fortune/history",
        method: "POST",
        data: {
          itemId: this.id
        },
        hideLoading: true
      });
      this.selectedHistoryIndex = -1;
      const list = (res_data == null ? void 0 : res_data.records) || [];
      this.hasToday = false;
      if (Array.isArray(list)) {
        for (let i = 0; i < list.length; i++) {
          if (!((_a = list[i]) == null ? void 0 : _a.slip))
            continue;
          list[i].poemLines = list[i].slip.originalText.replace("。", "").split("；").reverse();
          const rawOrder = (_b = list[i].slip) == null ? void 0 : _b.id;
          list[i].drawNum = this.formatChineseOrdinal(rawOrder);
          if ((/* @__PURE__ */ new Date()).toLocaleDateString() == new Date(list[i].drawDate).toLocaleDateString()) {
            this.hasToday = true;
            setTimeout(() => {
              this.setActiveHistory(i);
            });
          }
        }
      }
      this.historyRecords.push(...list);
      this.displayedRecord = null;
      this.showInterpretation = false;
      if (!this.hasToday) {
        this.setupShakeDetection();
      } else {
        this.teardownShakeListener();
      }
    },
    startDrawing() {
      if (this.drawState === "drawing") {
        return;
      }
      this.showInterpretation = false;
      this.teardownShakeListener();
      this.drawState = "drawing";
      this.drawAnimationActive = true;
      this.displayedRecord = null;
      this.selectedHistoryIndex = -1;
      this.clearTimers();
      this.drawTimer = setTimeout(async () => {
        const signature = await this.generateSignature();
        if (!signature) {
          this.drawState = "idle";
          this.drawAnimationActive = false;
          if (!this.hasToday && typeof window !== "undefined" && "DeviceMotionEvent" in window) {
            this.setupShakeDetection();
          }
          return;
        }
        this.upsertHistory(signature);
        this.displayedRecord = signature;
        this.selectedHistoryIndex = this.historyRecords.findIndex(
          (item) => item.drawDate === signature.drawDate
        );
        this.drawState = "done";
        this.drawAnimationActive = false;
        this.hasToday = true;
      }, 5600);
    },
    async generateSignature() {
      const res_data = await request({
        url: "/api/fortune/draw",
        method: "POST",
        data: {
          itemId: this.id
        },
        hideLoading: true
      });
      if (res_data == null ? void 0 : res_data.message) {
        common_vendor.index.showToast({
          title: res_data.message,
          icon: "error"
        });
        return;
      }
      res_data.poemLines = res_data == null ? void 0 : res_data.slip.originalText.replace("。", "").split("；").reverse();
      const signatureOrder = (res_data == null ? void 0 : res_data.slip.id) || 0;
      res_data.drawNum = this.formatChineseOrdinal(signatureOrder);
      this.share = {
        title: "今日零花签：" + (res_data == null ? void 0 : res_data.slip.title),
        path: `/pages/homepage/homepage?uid=${this.uid}&view=true`,
        imageUrl: `https://itemverse-1302328644.cos.ap-guangzhou.myqcloud.com/cards/${this.currentTheme}.jpg`
      };
      this.historyRecords.unshift(res_data);
      return res_data;
    },
    upsertHistory(record) {
      const existingIndex = this.historyRecords.findIndex((item) => item.drawDate === record.drawDate);
      if (existingIndex > -1) {
        this.historyRecords.splice(existingIndex, 1, record);
      } else {
        this.historyRecords.unshift(record);
      }
      this.historyRecords = [...this.historyRecords];
    },
    handleHistoryTap(index) {
      this.setActiveHistory(index);
    },
    openHistoryModal() {
      if (!this.historyRecords.length) {
        return;
      }
      this.showHistoryModal = true;
    },
    openDraw() {
      const myUID = common_vendor.index.getStorageSync("uid");
      if (myUID && false) {
        common_vendor.index.redirectTo({ url: `/pages/homepage/homepage?uid=${this.uid}` });
        return;
      }
      common_vendor.index.navigateTo({
        url: "/pages/homepage/draw"
      });
    },
    closeHistoryModal() {
      this.showHistoryModal = false;
    },
    setActiveHistory(index) {
      var _a, _b;
      if (Number.isNaN(index) || index < 0 || index >= this.historyRecords.length) {
        return;
      }
      this.selectedHistoryIndex = index;
      this.displayedRecord = this.historyRecords[index];
      this.todayDate = (_a = this.displayedRecord) == null ? void 0 : _a.drawDate;
      this.share = {
        title: "今日零花签：" + ((_b = this.displayedRecord) == null ? void 0 : _b.slip.title),
        path: `/pages/homepage/homepage?uid=${this.uid}&view=true`,
        imageUrl: `https://itemverse-1302328644.cos.ap-guangzhou.myqcloud.com/cards/${this.currentTheme}.jpg`
      };
      this.showInterpretation = false;
      this.interpretationLoading = false;
      this.isTyping = false;
      this.interpretationDisplayText = "";
      this.clearInterpretTimer();
      this.clearTypewriter();
      if (this.drawState !== "done") {
        this.drawState = "done";
      }
    },
    openInterpretation() {
      if (this.showInterpretation) {
        this.closeInterpretation();
        return;
      }
      this.showInterpretation = true;
      this.interpretationLoading = true;
      this.isTyping = false;
      this.interpretationDisplayText = "";
      this.clearInterpretTimer();
      this.clearTypewriter();
      const todayKey = this.todayDate;
      const cacheKey = `${this.id}_interpretation_${todayKey}`;
      let cached = "";
      try {
        cached = common_vendor.index.getStorageSync(cacheKey);
      } catch (error) {
        cached = "";
      }
      if (cached) {
        this.interpretationDisplayText = cached;
        this.interpretationLoading = false;
        this.isTyping = false;
      } else {
        this.interpretTimer = setTimeout(() => {
          this.interpretationLoading = false;
          this.startTypewriter();
        }, 2300);
      }
    },
    startTypewriter() {
      var _a, _b;
      const fullText = ((_b = (_a = this.activeRecord) == null ? void 0 : _a.slip) == null ? void 0 : _b.interpretationText) || "";
      if (!fullText) {
        this.interpretationDisplayText = "";
        this.isTyping = false;
        return;
      }
      const todayKey = this.todayDate;
      const cacheKey = `${this.id}_interpretation_${todayKey}`;
      this.isTyping = true;
      this.interpretationDisplayText = "";
      let currentIndex = 0;
      this.typewriterTimer = setInterval(() => {
        if (currentIndex >= fullText.length) {
          this.clearTypewriter();
          this.isTyping = false;
          try {
            common_vendor.index.setStorageSync(cacheKey, fullText);
          } catch (error) {
          }
          return;
        }
        const nextSlice = fullText.slice(currentIndex, currentIndex + 2);
        this.interpretationDisplayText += nextSlice;
        currentIndex += nextSlice.length;
      }, this.typewriterSpeed);
    },
    closeInterpretation() {
      this.showInterpretation = false;
      this.interpretationLoading = false;
      this.isTyping = false;
      this.clearInterpretTimer();
      this.clearTypewriter();
    },
    computeHistoryScrollOffset() {
      const chipWidth = 180;
      const gap = 20;
      const totalChips = this.historyRecords.length;
      if (totalChips <= 0) {
        return 0;
      }
      const trackWidth = totalChips * chipWidth + Math.max(totalChips - 1, 0) * gap;
      const visibleWidth = 750 - 2 * 48;
      return Math.max(trackWidth - visibleWidth, 0);
    },
    clearTimers() {
      if (this.drawTimer) {
        clearTimeout(this.drawTimer);
        this.drawTimer = null;
      }
      this.clearInterpretTimer();
      this.clearTypewriter();
    },
    clearInterpretTimer() {
      if (this.interpretTimer) {
        clearTimeout(this.interpretTimer);
        this.interpretTimer = null;
      }
    },
    clearTypewriter() {
      if (this.typewriterTimer) {
        clearInterval(this.typewriterTimer);
        this.typewriterTimer = null;
      }
    },
    startTypewriter() {
      var _a, _b;
      const fullText = ((_b = (_a = this.activeRecord) == null ? void 0 : _a.slip) == null ? void 0 : _b.interpretationText) || "";
      if (!fullText) {
        this.interpretationDisplayText = "";
        this.isTyping = false;
        return;
      }
      const todayKey = this.todayDate;
      const cacheKey = `${this.id}_interpretation_${todayKey}`;
      this.isTyping = true;
      this.interpretationDisplayText = "";
      let currentIndex = 0;
      this.typewriterTimer = setInterval(() => {
        if (currentIndex >= fullText.length) {
          this.clearTypewriter();
          this.isTyping = false;
          try {
            common_vendor.index.setStorageSync(cacheKey, fullText);
          } catch (error) {
          }
          return;
        }
        this.interpretationDisplayText += fullText[currentIndex];
        currentIndex += 1;
      }, this.typewriterSpeed);
    },
    formatDate(input) {
      const date = input instanceof Date ? input : new Date(input);
      const year = date.getFullYear();
      const month = `${date.getMonth() + 1}`.padStart(2, "0");
      const day = `${date.getDate()}`.padStart(2, "0");
      return `${year}-${month}-${day}`;
    },
    formatDisplayDate(dateStr) {
      const date = new Date(dateStr.replace(/-/g, "/"));
      const month = date.getMonth() + 1;
      const day = date.getDate();
      return `${month}月${day}日`;
    },
    offsetDate(offset) {
      const date = /* @__PURE__ */ new Date();
      date.setDate(date.getDate() + offset);
      return this.formatDate(date);
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r;
  return common_vendor.e({
    a: $data.loading
  }, $data.loading ? {} : {}, {
    b: $data.showSplash
  }, $data.showSplash ? common_vendor.e({
    c: $data.zodiac,
    d: (_a = $data.itemdata) == null ? void 0 : _a.logo
  }, ((_b = $data.itemdata) == null ? void 0 : _b.logo) ? {
    e: (_c = $data.itemdata) == null ? void 0 : _c.logo
  } : {}, {
    f: (_d = $data.itemdata) == null ? void 0 : _d.logo
  }, ((_e = $data.itemdata) == null ? void 0 : _e.logo) ? {} : {}, {
    g: $data.currentTheme == "metal"
  }, $data.currentTheme == "metal" ? {} : {}, {
    h: $data.currentTheme == "water"
  }, $data.currentTheme == "water" ? {} : {}, {
    i: $data.currentTheme == "fire"
  }, $data.currentTheme == "fire" ? {} : {}, {
    j: $data.currentTheme == "earth"
  }, $data.currentTheme == "earth" ? {} : {}, {
    k: $data.currentTheme == "wood"
  }, $data.currentTheme == "wood" ? {} : {}, {
    l: $data.currentTheme == "myth"
  }, $data.currentTheme == "myth" ? {} : {}, {
    m: _ctx.lunarData
  }, _ctx.lunarData ? common_vendor.e({
    n: _ctx.lunarData.cs
  }, _ctx.lunarData.cs ? {
    o: common_vendor.t(_ctx.lunarData.cs)
  } : {}, {
    p: _ctx.lunarData.yi && _ctx.lunarData.yi.length
  }, _ctx.lunarData.yi && _ctx.lunarData.yi.length ? {
    q: common_vendor.f(_ctx.lunarData.yi, (item, idx, i0) => {
      return {
        a: common_vendor.t(item),
        b: idx
      };
    })
  } : {}, {
    r: _ctx.lunarData.ji && _ctx.lunarData.ji.length
  }, _ctx.lunarData.ji && _ctx.lunarData.ji.length ? {
    s: common_vendor.f(_ctx.lunarData.ji, (item, idx, i0) => {
      return {
        a: common_vendor.t(item),
        b: idx
      };
    })
  } : {}, {
    t: _ctx.lunarData.js
  }, _ctx.lunarData.js ? common_vendor.e({
    v: _ctx.lunarData.js.xi
  }, _ctx.lunarData.js.xi ? {
    w: common_vendor.t(_ctx.lunarData.js.xi)
  } : {}, {
    x: _ctx.lunarData.js.fu
  }, _ctx.lunarData.js.fu ? {
    y: common_vendor.t(_ctx.lunarData.js.fu)
  } : {}, {
    z: _ctx.lunarData.js.cai
  }, _ctx.lunarData.js.cai ? {
    A: common_vendor.t(_ctx.lunarData.js.cai)
  } : {}) : {}) : {}, {
    B: !$data.splashLeaving ? 1 : "",
    C: common_vendor.s($options.themeStyleVars),
    D: $data.splashLeaving ? 1 : "",
    E: common_vendor.o((...args) => _ctx.handleSplashTap && _ctx.handleSplashTap(...args))
  }) : {}, {
    F: (_f = $data.itemdata) == null ? void 0 : _f.logotop
  }, ((_g = $data.itemdata) == null ? void 0 : _g.logotop) ? {
    G: (_h = $data.itemdata) == null ? void 0 : _h.logotop
  } : {}, {
    H: (_i = $data.itemdata) == null ? void 0 : _i.logo
  }, ((_j = $data.itemdata) == null ? void 0 : _j.logo) ? {
    I: (_k = $data.itemdata) == null ? void 0 : _k.logo
  } : {}, {
    J: (_l = $data.itemdata) == null ? void 0 : _l.logo
  }, ((_m = $data.itemdata) == null ? void 0 : _m.logo) ? {} : {}, {
    K: $data.currentTheme == "metal"
  }, $data.currentTheme == "metal" ? {} : {}, {
    L: $data.currentTheme == "water"
  }, $data.currentTheme == "water" ? {} : {}, {
    M: $data.currentTheme == "fire"
  }, $data.currentTheme == "fire" ? {} : {}, {
    N: $data.currentTheme == "earth"
  }, $data.currentTheme == "earth" ? {} : {}, {
    O: $data.currentTheme == "wood"
  }, $data.currentTheme == "wood" ? {} : {}, {
    P: $data.currentTheme == "myth"
  }, $data.currentTheme == "myth" ? {} : {}, {
    Q: !$options.activeRecord
  }, !$options.activeRecord ? common_vendor.e({
    R: common_vendor.f($data.decorativeSticks, (stick, k0, i0) => {
      return {
        a: stick,
        b: stick * 80 + "ms"
      };
    }),
    S: $data.drawAnimationActive ? 1 : "",
    T: $data.drawState === "drawing"
  }, $data.drawState === "drawing" ? {} : {}, {
    U: $data.drawState === "drawing" ? 1 : "",
    V: $data.drawState === "done" ? 1 : "",
    W: common_vendor.o((...args) => $options.iosGrantedTips && $options.iosGrantedTips(...args))
  }) : {}, {
    X: $options.activeRecord
  }, $options.activeRecord ? common_vendor.e({
    Y: common_vendor.f($options.activeRecord.poemLines, (line, index, i0) => {
      return {
        a: common_vendor.f(line, (text, index2, i1) => {
          return {
            a: common_vendor.t(text),
            b: index2
          };
        }),
        b: index
      };
    }),
    Z: common_assets._imports_0,
    aa: common_vendor.f(((_n = $options.activeRecord) == null ? void 0 : _n.drawNum) || $options.formatChineseOrdinal((_o = $options.activeRecord) == null ? void 0 : _o.drawId) || [], (text, index, i0) => {
      return {
        a: common_vendor.t(text)
      };
    }),
    ab: common_vendor.f(((_p = $options.activeRecord) == null ? void 0 : _p.slip.title) || [], (text, index, i0) => {
      return {
        a: common_vendor.t(text),
        b: index
      };
    }),
    ac: $data.isIOS ? 1 : "",
    ad: $data.interpretationLoading
  }, $data.interpretationLoading ? {} : {
    ae: common_vendor.t($data.interpretationDisplayText),
    af: $data.isTyping ? 1 : ""
  }, {
    ag: $data.zodiac,
    ah: $data.showInterpretation ? 1 : ""
  }) : {}, {
    ai: $options.activeRecord
  }, $options.activeRecord ? common_vendor.e({
    aj: $data.zodiac,
    ak: common_vendor.o((...args) => $options.openInterpretation && $options.openInterpretation(...args)),
    al: common_assets._imports_1,
    am: common_vendor.o(($event) => $options.shareApplication()),
    an: !$data.view
  }, !$data.view ? {
    ao: common_assets._imports_2,
    ap: common_vendor.o((...args) => $options.openHistoryModal && $options.openHistoryModal(...args))
  } : !((_q = $data.itemdata) == null ? void 0 : _q.logo) ? {
    ar: common_assets._imports_3,
    as: common_vendor.o((...args) => $options.openDraw && $options.openDraw(...args))
  } : {}, {
    aq: !((_r = $data.itemdata) == null ? void 0 : _r.logo)
  }) : {}, {
    at: $data.showHistoryModal
  }, $data.showHistoryModal ? {
    av: common_vendor.o((...args) => $options.closeHistoryModal && $options.closeHistoryModal(...args)),
    aw: common_vendor.f($data.historyRecords, (item, index, i0) => {
      return {
        a: common_vendor.t(item == null ? void 0 : item.slip.title),
        b: common_vendor.t(item.drawDate),
        c: common_vendor.t($options.formatChineseOrdinal(item == null ? void 0 : item.slip.id)),
        d: item.id,
        e: index === $data.selectedHistoryIndex ? 1 : "",
        f: common_vendor.o(($event) => {
          $options.handleHistoryTap(index);
          $options.closeHistoryModal();
        }, item.id)
      };
    }),
    ax: common_vendor.o(() => {
    }),
    ay: common_vendor.o((...args) => $options.closeHistoryModal && $options.closeHistoryModal(...args))
  } : {}, {
    az: common_vendor.s($options.themeStyleVars)
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-602faf90"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/homepage/homepage.js.map
