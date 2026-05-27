const destinationUrls = {
  kokuyo: "https://agent.tigereye.ai/dnJtP2NoYXJhY3Rlcj1pbnZpc2libGUgYXZhdGFyJmlkPTdhYWJiMTcwLWJkYjUtNDQ5ZS1iYTBhLWFkY2FkNTk2ZTRmNSZ0b2tlbj0zbnNrcTJ5amdubWMzZDU=",
  ingcloud: "https://agent.tigereye.ai/dnJtP2NoYXJhY3Rlcj1pbnZpc2libGUgYXZhdGFyJmlkPWU3YWEzZTM0LWU2MmYtNDMyMS1iMDhiLTFiZmIxMTgzYWFkYyZ0b2tlbj0zbnNrcTJ5amdubWMzZDU=",
};

document.querySelectorAll("[data-choice]").forEach((button) => {
  button.addEventListener("click", (event) => {
    const choice = button.dataset.choice;
    const url = destinationUrls[choice];

    if (!url) {
      event.preventDefault();
      window.alert("このボタンの遷移先URLはまだ設定されていません。");
      return;
    }

    button.setAttribute("href", url);
  });
});
