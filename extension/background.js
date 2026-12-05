// アイコンを押したらサイドパネルで開く
chrome.runtime.onInstalled.addListener(function(){
  chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch(function(){});
});
chrome.runtime.onStartup.addListener(function(){
  chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch(function(){});
});
