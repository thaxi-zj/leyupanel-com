// public/site-helper.js
(function () {
  'use strict';

  var siteUrl = 'https://leyupanel.com';
  var focusTag = 'leyu';

  var hintCards = [
    {
      title: '快速导航',
      content: '访问 ' + siteUrl + ' 获取最新资讯。输入关键词 "' + focusTag + '" 搜索相关内容。'
    },
    {
      title: '功能提示',
      content: '你可以将页面添加到收藏夹，以便随时查看更新。使用标签筛选快速定位内容。'
    },
    {
      title: '访问说明',
      content: '本页面无需登录即可浏览，所有数据仅供展示。建议使用现代浏览器获得最佳体验。'
    }
  ];

  var badgeList = [
    { label: 'leyu', color: '#3498db' },
    { label: 'leyu面板', color: '#2ecc71' },
    { label: 'leyu助手', color: '#e67e22' },
    { label: 'leyu指南', color: '#9b59b6' },
    { label: 'leyu新闻', color: '#e74c3c' }
  ];

  function createCard(title, content) {
    var card = document.createElement('div');
    card.className = 'helper-card';
    var titleEl = document.createElement('h3');
    titleEl.textContent = title;
    var contentEl = document.createElement('p');
    contentEl.textContent = content;
    card.appendChild(titleEl);
    card.appendChild(contentEl);
    return card;
  }

  function createBadge(text, color) {
    var span = document.createElement('span');
    span.className = 'keyword-badge';
    span.textContent = text;
    span.style.backgroundColor = color;
    span.style.color = '#fff';
    span.style.display = 'inline-block';
    span.style.padding = '4px 12px';
    span.style.margin = '4px';
    span.style.borderRadius = '16px';
    span.style.fontSize = '14px';
    span.style.cursor = 'pointer';
    span.addEventListener('click', function () {
      alert('你点击了关键词: ' + text);
    });
    return span;
  }

  function renderCards(container) {
    for (var i = 0; i < hintCards.length; i++) {
      var card = createCard(hintCards[i].title, hintCards[i].content);
      container.appendChild(card);
    }
  }

  function renderBadges(container) {
    for (var i = 0; i < badgeList.length; i++) {
      var badge = createBadge(badgeList[i].label, badgeList[i].color);
      container.appendChild(badge);
    }
  }

  function renderAccessNotice(container) {
    var notice = document.createElement('div');
    notice.className = 'access-notice';
    notice.textContent = '欢迎使用本页面。所有内容仅供参考，请通过 ' + siteUrl + ' 获取官方信息。';
    container.appendChild(notice);
  }

  function initHelper() {
    var wrapper = document.createElement('div');
    wrapper.id = 'site-helper-wrapper';
    wrapper.style.cssText = 'font-family: Arial, sans-serif; max-width: 800px; margin: 20px auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px; background: #fafafa;';

    var heading = document.createElement('h2');
    heading.textContent = '站点助手';
    heading.style.cssText = 'margin-top: 0; color: #333;';
    wrapper.appendChild(heading);

    var cardContainer = document.createElement('div');
    cardContainer.className = 'card-container';
    renderCards(cardContainer);
    wrapper.appendChild(cardContainer);

    var badgeContainer = document.createElement('div');
    badgeContainer.className = 'badge-container';
    badgeContainer.style.cssText = 'margin: 20px 0;';
    var badgeTitle = document.createElement('p');
    badgeTitle.textContent = '关键词徽章:';
    badgeTitle.style.cssText = 'font-weight: bold; margin-bottom: 8px;';
    badgeContainer.appendChild(badgeTitle);
    renderBadges(badgeContainer);
    wrapper.appendChild(badgeContainer);

    renderAccessNotice(wrapper);

    var footer = document.createElement('div');
    footer.style.cssText = 'margin-top: 20px; font-size: 12px; color: #999; text-align: center;';
    footer.textContent = '生成于 ' + new Date().toISOString().slice(0, 10) + ' | 仅供参考';
    wrapper.appendChild(footer);

    document.body.appendChild(wrapper);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHelper);
  } else {
    initHelper();
  }
})();