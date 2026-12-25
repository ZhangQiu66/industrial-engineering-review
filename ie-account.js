/*!
 * ie-account.js — 工业工程复习站 · 统一账户适配器
 *
 * 依赖：./auth-ui.css 与 ./account-sdk.js
 * 数据隔离：site_id = 'industrial_engineering'
 * 离线友好：allowGuestMode = true（可下载离线单机复习，也可在线自动登录同步）
 */
(function () {
  'use strict';

  if (!window.ReviewAccountKit) {
    console.error('[ie-account.js] 缺少 account-sdk.js');
    return;
  }

  window.IE_AUTH_KIT = window.ReviewAccountKit.init({
    siteId: 'industrial_engineering',
    siteName: '工业工程',
    siteSubtitle: '基础工业工程 · 期末复习站',
    legacyStorageKey: 'ie_review_hub_v2',
    legacyCompat: false,
    allowGuestMode: false,
    autoMountUI: true,
    buttonSelector: '#account',
    getStats: function (data) {
      if (!data || typeof data !== 'object') return undefined;
      const ansObj = data.answers && typeof data.answers === 'object' ? data.answers : {};
      const keys = Object.keys(ansObj);
      const answered = keys.length;
      const correct = keys.filter(k => ansObj[k] && ansObj[k].isCorrect).length;
      const wrongIds = Array.isArray(data.wrongIds) ? data.wrongIds.map(String).slice(0, 100) : [];
      const totalQ = 189;
      const saTotal = 12;
      const saObj = data.saRatings && typeof data.saRatings === 'object' ? data.saRatings : {};
      const saMaster = Object.values(saObj).filter(v => v === 'mastered').length;
      const pct = Math.round(((answered / totalQ) * 0.65 + (saMaster / saTotal) * 0.35) * 1000) / 10;
      return {
        answered,
        correct,
        wrong: Math.max(0, answered - correct),
        progress_pct: Math.min(100, Math.max(0, pct)),
        wrong_ids: wrongIds
      };
    }
  });
})();
