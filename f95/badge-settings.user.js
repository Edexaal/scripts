// ==UserScript==
// @name        F95 Badge Settings
// @namespace   1330126-edexal
// @match       https://f95zone.to/members/*
// @grant       none
// @icon        https://external-content.duckduckgo.com/ip3/f95zone.to.ico
// @license     Unlicense
// @version     1.0.1
// @author      Edexal
// @description Show/Hide earned/unearned trophies on the badges page.
// @homepageURL https://sleazyfork.org/en/scripts/611307-f95-trophy-page-badge-toggle
// @supportURL  https://github.com/Edexaal/scripts/issues
// @require     https://cdn.jsdelivr.net/gh/Edexaal/scripts@2f4f36215375a30485901a0374cb58a78412ddf3/_lib/utility.js
// ==/UserScript==
(() =>{
  
  Edexal.addCSS(`
  .f95tp-trophyToggle {
    color: yellow;
  }`);
  
  const selectedBtnCSS = 'button--primary';
  const TROPHY_BTN_IDS = {'earned': 'earned', 'notYet': 'notYet', 'all': 'all'};
  const CSS_SELECT = {earned: '.is-earned', notYet: '.is-notYet'};
  
  function updateCounters(selector) {
    const allSects = Edexal.$$('section.f95tp-card.f95tp-section');
    for (const sect of allSects) {
      const total = sect.querySelectorAll('.f95tp-item').length;
      const amount = sect.querySelectorAll(selector).length;
      sect.querySelector('span').textContent = `${amount} of ${total}`;
    }
  }
  
  function changeButtonColor(e) {
    const lastSelectedBtn = e.currentTarget.querySelector(`.${selectedBtnCSS}`);
    lastSelectedBtn.classList.remove(selectedBtnCSS);
    e.target.classList.add(selectedBtnCSS);
  }
  
  function showTrophyBadge(cssSelector,showBadges) {
    Edexal.$$(cssSelector).forEach(el => el.style.display =  showBadges ? 'flex' : 'none');
  }
  
  function toggleTrophyBadge(e) {
    if (e.target.tagName !== 'BUTTON' || e.target.classList.contains(selectedBtnCSS)) return;
    switch(e.target.id.slice(3)) {
      case TROPHY_BTN_IDS.earned:
        showTrophyBadge(CSS_SELECT.earned, true);
        showTrophyBadge(CSS_SELECT.notYet);
        updateCounters(CSS_SELECT.earned);
        break;
      case TROPHY_BTN_IDS.notYet:
        showTrophyBadge(CSS_SELECT.earned);
        showTrophyBadge(CSS_SELECT.notYet, true);
        updateCounters(CSS_SELECT.notYet);
        break;
      default:
        showTrophyBadge(CSS_SELECT.earned, true);
        showTrophyBadge(CSS_SELECT.notYet, true);
        updateCounters(CSS_SELECT.earned);
        break;
    }
    changeButtonColor(e);
  }
  
  function createBtnSection() {
    const div = Edexal.newEl({'element': 'div', class: ['blockMessage', 'blockMessage--small', 'f95tp-trophyToggle'], text: "Trophy status: "});
    const earnedBtn = Edexal.newEl({"element": 'button', id: `ed-${TROPHY_BTN_IDS.earned}`, class: ['button', 'button--small'], text: "Earned"});
    const notYetBtn = Edexal.newEl({"element": 'button', id: `ed-${TROPHY_BTN_IDS.notYet}`, class: ['button', 'button--small'], text: "Not yet"});
    const allBtn = Edexal.newEl({"element": 'button', id: `ed-${TROPHY_BTN_IDS.all}`, class: ['button', 'button--small', selectedBtnCSS], text: "All"});
    Edexal.on(div, "click", toggleTrophyBadge);
    div.append(earnedBtn,notYetBtn,allBtn);
    return div;
  }
  
  function applyButtons() {
    const btnSect = createBtnSection();
    const formSect = Edexal.$('.f95tp-unlockChoice');
    formSect.after(btnSect);
  }
  
  function observeBadgesTab(records, obs) {
    if (records[0].target.ariaExpanded !== "true") return;
    setTimeout(applyButtons, 2000);
    obs.disconnect();
  }
  
  function run() {
    if(!Edexal.$('#f95pf-badges')) return;
    const obs = new MutationObserver(observeBadgesTab);
    obs.observe(Edexal.$('[aria-labelledby="f95pf-badges"]'), {attributeFilter: ['aria-expanded']});
  }
  
  setTimeout(run,1000);
})();