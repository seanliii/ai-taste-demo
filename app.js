// Demo data fallback when no API key provided
const DEMO_RESPONSES = {
  slop: {
    "给我写一段关于AI未来的介绍": "人工智能正在以前所未有的速度改变着我们的世界。作为一种革命性的技术，AI在各个领域都展现出了巨大的潜力和价值。随着技术的不断进步，我们可以期待AI在未来带来更多令人振奋的变化，为人类社会的发展做出重要贡献。总的来说，AI的未来前景十分广阔，值得我们共同期待。",
    "帮我写一篇推荐这家咖啡店的小红书文案": "☕今天给大家推荐一家超级棒的咖啡店！这里的咖啡味道非常好，环境也很舒适温馨，服务人员态度友好，价格也很实惠。不管是和朋友聚会还是一个人来看书，都是绝佳的选择！强烈推荐大家来体验一下，相信你一定不会失望的！#咖啡 #探店 #推荐",
    "写一个AI Agent项目的产品描述": "这是一款功能强大的AI Agent产品，能够帮助用户完成各种复杂任务。它集成了先进的人工智能技术，支持自然语言交互，操作简单直观。无论是工作还是学习，都能为您提供有力支持，大幅提升您的工作效率。",
    "写一封求职信自我介绍段落": "您好！我是一名热情上进的求职者，对贵公司一直深感兴趣。我具备扎实的专业知识和丰富的实践经验，拥有良好的沟通能力和团队合作精神。我相信自己能够胜任该职位，并为公司做出积极贡献。期待您的回复！",
    "给一款新的健身App写启动页文案": "欢迎使用我们的健身App！专业的健身计划，科学的训练方案，帮助您实现健康目标。无论您是初学者还是健身达人，我们都能为您提供个性化的健身体验。立即开始您的健康之旅！",
    "写一段关于团队协作的演讲开头": "大家好，今天我想和大家分享关于团队协作的重要性。在当今竞争激烈的商业环境中，良好的团队合作已经成为企业成功的关键因素之一。"
  },
  taste: {
    "给我写一段关于AI未来的介绍": "2026年，全球有 1.4 亿人每天把 AI 当成第一个说话对象——不是因为寂寞，而是因为它比任何人类同事都更快回复、更少评判。接下来五年，AI 不会「改变世界」——那个词太大了，没人能感受到。它只会改变你的下午 3 点：原本用来发呆的那 40 分钟，变成你真正能做想做的事的时间。",
    "帮我写一篇推荐这家咖啡店的小红书文案": "这里的拿铁会等你。下午两点半，阳光从玻璃窗斜进来，那个靠窗的位置永远有空——不是因为没人想要，是因为大家都默默遵守了一个不成文的规矩：那里是留给带电脑来假装工作、其实只想喘口气的人的。咖啡 42 块，但换来了一个不需要解释自己为什么坐这么久的下午。",
    "写一个AI Agent项目的产品描述": "你上一次因为一个工具「惊喜」是什么时候？不是「还不错」，不是「凑合能用」——是那种打开来愣了两秒钟、然后立刻转发给朋友的感觉。我们在造那种东西。它不帮你「提升效率」——它帮你在本来需要三个来回确认的事情上，直接跳到第四步。",
    "写一封求职信自我介绍段落": "我在上家公司的最后一个季度，把用户投诉响应时间从 48 小时压到了 6 小时。不是靠加班，是靠重写了一个烂到没人想碰的内部系统。这件事没人叫我做，我就是看不惯。如果贵司有类似这种「明明有更好的做法但大家已经习惯了将就」的问题，我可能就是那个会主动去找麻烦的人。",
    "给一款新的健身App写启动页文案": "大多数健身 App 假装你有意志力。我们不。你不需要每天打卡才算成功，你不需要在第 3 天就爱上深蹲。你只需要今天比昨天多动 12 分钟——哪怕是去拿外卖的时候绕了远路。",
    "写一段关于团队协作的演讲开头": "我见过一个五个人的团队，用四个月干掉了一个四十人团队花了两年还没干完的项目。不是因为他们更聪明，是因为他们在开会之前，先约定了一件事：谁都可以说「我不知道」，但没人可以假装知道。"
  },
  scores: {
    specificity: { bad: 18, good: 88 },
    emotion: { bad: 22, good: 82 },
    originality: { bad: 12, good: 91 },
    filler: { bad: 78, good: 8 }
  }
};

function setScores(scores) {
  function set(id, val) {
    const el = document.getElementById(id);
    if (el) el.style.width = val + '%';
    const nl = document.getElementById(id + '-n');
    if (nl) nl.textContent = val;
  }
  set('spec-bad', scores.specificity.bad);
  set('spec-good', scores.specificity.good);
  set('emo-bad', scores.emotion.bad);
  set('emo-good', scores.emotion.good);
  set('orig-bad', scores.originality.bad);
  set('orig-good', scores.originality.good);
  set('filler-bad', scores.filler.bad);
  set('filler-good', scores.filler.good);
  document.getElementById('analysisRow').style.opacity = '1';
}

const TASTE_SYSTEM = `你是一个有"品味"的写作助手。你遵循以下原则：
1. 具体胜于抽象：用真实数字、场景、人物代替"显著提升"等空话
2. 有态度：有立场、有判断，不是永远"一方面另一方面"
3. 切口小，深度够：不写"AI改变一切"，写"AI让这个岗位的下午3点不再无聊"
4. 第一句就钩住人：用冲突、反常识、强烈场景开头，禁止从定义和背景开头
5. 零废话：删掉所有"值得关注的是"、"不得不说"、"大家好今天分享"等
6. 读完有收获：让读者记住至少一个具体的东西

请用150字以内回答，直接给出内容，不要解释你在做什么。`;

const SLOP_SYSTEM = `你是一个普通的AI助手，按照标准模板回答，语言中规中矩，使用以下风格：
- 开头用"非常"、"显著"、"各种"等模糊词
- 中间加入"不断进步"、"巨大潜力"、"各个领域"等套话
- 结尾用"不会失望"、"期待"、"值得关注"等收尾
- 不要有具体数字，不要有真实场景
请用150字以内回答。`;

async function callAPI(prompt, systemPrompt, apiKey) {
  const resp = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + apiKey
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: prompt }
      ],
      max_tokens: 300,
      temperature: 0.8
    })
  });
  const data = await resp.json();
  if (data.error) throw new Error(data.error.message);
  return data.choices[0].message.content;
}

async function runTest() {
  const prompt = document.getElementById('customPrompt').value.trim();
  if (!prompt) return;
  
  const apiKey = document.getElementById('apiKey').value.trim();
  const btn = document.getElementById('runBtn');
  
  btn.disabled = true;
  btn.innerHTML = '⏳ 生成中<span class="loading-dots"></span>';
  
  const slopBody = document.getElementById('slopBody');
  const tasteBody = document.getElementById('tasteBody');
  
  slopBody.innerHTML = '<div style="color:var(--muted)">生成中<span class="loading-dots"></span></div>';
  tasteBody.innerHTML = '<div style="color:var(--muted)">生成中<span class="loading-dots"></span></div>';
  document.getElementById('analysisRow').style.opacity = '0';
  
  try {
    let slopText, tasteText;
    
    if (apiKey) {
      // Real API calls
      [slopText, tasteText] = await Promise.all([
        callAPI(prompt, SLOP_SYSTEM, apiKey),
        callAPI(prompt, TASTE_SYSTEM, apiKey)
      ]);
    } else {
      // Demo data
      await new Promise(r => setTimeout(r, 1200));
      slopText = DEMO_RESPONSES.slop[prompt] || 
        "这是一个很有意思的话题。在当今快速发展的时代，我们需要认真思考这个问题。通过深入分析，可以发现其中蕴含着巨大的价值和意义。无论是在工作还是生活中，都能为我们带来积极的影响和重要的启示。";
      tasteText = DEMO_RESPONSES.taste[prompt] || 
        "没有人告诉你这件事可以用另一种方式做，所以你一直在用旧方法——直到有一天，你看到别人只用了三步。这不是天才，这是他们更早问了一个没人觉得值得问的问题。";
    }
    
    slopBody.innerHTML = slopText.replace(/\n/g, '<br>');
    tasteBody.innerHTML = tasteText.replace(/\n/g, '<br>');
    
    // Scores: fixed demo scores, or randomized with taste winning
    const scores = apiKey ? {
      specificity: { bad: Math.floor(Math.random()*25+10), good: Math.floor(Math.random()*15+80) },
      emotion: { bad: Math.floor(Math.random()*25+15), good: Math.floor(Math.random()*15+78) },
      originality: { bad: Math.floor(Math.random()*20+8), good: Math.floor(Math.random()*15+82) },
      filler: { bad: Math.floor(Math.random()*20+65), good: Math.floor(Math.random()*12+3) }
    } : DEMO_RESPONSES.scores;
    
    setTimeout(() => setScores(scores), 300);
    
  } catch(e) {
    slopBody.innerHTML = '<span style="color:var(--bad)">API 调用失败：' + e.message + '<br>请检查 API Key 是否正确，或清空 Key 使用演示数据</span>';
    tasteBody.innerHTML = '<span style="color:var(--muted)">-</span>';
  }
  
  btn.disabled = false;
  btn.innerHTML = '⚡ 跑一下';
}

// Auto-run on load with first example
window.addEventListener('load', () => {
  setTimeout(runTest, 500);
});
