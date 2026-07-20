chrome.tabs.onCreated.addListener((tab) => {
  if (tab.id === undefined) {
    return
  }

  chrome.tabs.update(tab.id, { active: true }).catch(() => {
    // タブがすでに閉じられている場合は何もしない
  })
})
