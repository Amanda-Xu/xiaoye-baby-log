(() => {
  'use strict';

  const STORAGE_KEY = 'xiaonuanya_baby_log_v1';
  const SUPABASE_URL = 'https://kwyqsprwgqqwipmlrdso.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_vTspGUnYioEYTlvBeoVMCg_V2PzxHnq';

  const POOP_COLORS = [
    { id: 'golden', label: '金黄', hex: '#E4B429', warn: false },
    { id: 'yellow_green', label: '黄绿', hex: '#9BA832', warn: false },
    { id: 'light_yellow', label: '浅黄', hex: '#EFE08B', warn: false },
    { id: 'meconium', label: '胎便墨绿', hex: '#2F3E2E', warn: false },
    { id: 'brown', label: '褐色', hex: '#7D5234', warn: false },
    { id: 'green', label: '深绿', hex: '#4B6B3B', warn: false },
    { id: 'clay', label: '灰白陶土', hex: '#DAD7CE', warn: true },
    { id: 'bloody', label: '带血/暗红', hex: '#C93B3B', warn: true }
  ];

  const POOP_TEXTURES = ['糊状', '稀水', '带奶瓣', '成形', '干硬'];
  const PEE_VOLUMES = ['轻', '中', '重'];
  const WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

  const BABY_AVATARS = [
    {
      id: 'mole',
      label: '小鼹鼠',
      svg: `<svg viewBox="0 0 64 64" width="44" height="44" fill="none">
        <rect width="64" height="64" rx="18" fill="#FFF4E4"/>
        <circle cx="52" cy="14" r="6" fill="#FFE4B5" opacity="0.55"/>
        <!-- Iconic 3 little hair tufts -->
        <path d="M27 14c-1.5-5-4-6.5-5.5-5.5 1 2.2 2 4.5 2.4 6.5" fill="#2A2B30" stroke="#222327" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M31.5 13c0-5.8 1.5-8 3-7.2-.2 2.4-.5 4.8-.6 7" fill="#2A2B30" stroke="#222327" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M36 14.2c2.2-4.5 5-5.5 6-4.2-1.5 1.8-2.8 3.6-3.6 5.2" fill="#2A2B30" stroke="#222327" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Body & head -->
        <path d="M13 58c1.5-11 5.5-17 19-17s17.5 6 19 17H13Z" fill="#2B2C32"/>
        <ellipse cx="32" cy="54" rx="10" ry="8" fill="#464852" opacity="0.55"/>
        <path d="M14 35c0-12.5 7.5-21.5 18-21.5S50 22.5 50 35c0 10.5-7.8 16.5-18 16.5S14 45.5 14 35Z" fill="#2D2E34"/>
        <!-- Cream muzzle / face mask -->
        <ellipse cx="32" cy="39.5" rx="14.5" ry="10.2" fill="#FDECE0"/>
        <!-- Big expressive storybook eyes -->
        <ellipse cx="24.5" cy="29.5" rx="5.2" ry="6.2" fill="#FFFFFF" stroke="#222327" stroke-width="1.2"/>
        <ellipse cx="39.5" cy="29.5" rx="5.2" ry="6.2" fill="#FFFFFF" stroke="#222327" stroke-width="1.2"/>
        <ellipse cx="25.6" cy="30.2" rx="2.8" ry="3.6" fill="#1E1F24"/>
        <ellipse cx="38.4" cy="30.2" rx="2.8" ry="3.6" fill="#1E1F24"/>
        <circle cx="26.7" cy="28.6" r="1.2" fill="#FFFFFF"/>
        <circle cx="39.5" cy="28.6" r="1.2" fill="#FFFFFF"/>
        <!-- Rosy cheeks -->
        <ellipse cx="19.5" cy="39" rx="3.4" ry="2.2" fill="#F79A9A" opacity="0.65"/>
        <ellipse cx="44.5" cy="39" rx="3.4" ry="2.2" fill="#F79A9A" opacity="0.65"/>
        <!-- Iconic big cute red nose -->
        <ellipse cx="32" cy="36.5" rx="4.4" ry="3.4" fill="#E6524E" stroke="#B83834" stroke-width="1.1"/>
        <ellipse cx="30.6" cy="35.3" rx="1.4" ry="0.9" fill="#FFACA8" opacity="0.85"/>
        <!-- Sweet cheerful smile -->
        <path d="M25.5 42.2c2.2 3.4 10.8 3.4 13 0" stroke="#3A2824" stroke-width="1.8" stroke-linecap="round"/>
        <!-- Little pink paws peeking -->
        <ellipse cx="17" cy="54" rx="4.5" ry="3.2" fill="#F5B8B4" stroke="#C98A86" stroke-width="1"/>
        <ellipse cx="47" cy="54" rx="4.5" ry="3.2" fill="#F5B8B4" stroke="#C98A86" stroke-width="1"/>
      </svg>`
    },
    {
      id: 'bunny',
      label: '小兔子',
      svg: `<svg viewBox="0 0 64 64" width="44" height="44" fill="none">
        <rect width="64" height="64" rx="18" fill="#FFF3F0"/>
        <!-- Floppy storybook ears -->
        <ellipse cx="22" cy="18" rx="5.5" ry="13" transform="rotate(-10 22 18)" fill="#FFFDF9" stroke="#C7A696" stroke-width="1.6"/>
        <ellipse cx="42" cy="18" rx="5.5" ry="13" transform="rotate(10 42 18)" fill="#FFFDF9" stroke="#C7A696" stroke-width="1.6"/>
        <ellipse cx="22.3" cy="18.5" rx="2.6" ry="8.5" transform="rotate(-10 22.3 18.5)" fill="#FBCAD1"/>
        <ellipse cx="41.7" cy="18.5" rx="2.6" ry="8.5" transform="rotate(10 41.7 18.5)" fill="#FBCAD1"/>
        <!-- Head -->
        <ellipse cx="32" cy="39" rx="18" ry="16" fill="#FFFDF9" stroke="#C7A696" stroke-width="1.6"/>
        <!-- Big glossy eyes -->
        <ellipse cx="24.5" cy="36" rx="3.4" ry="4.4" fill="#3B2B27"/>
        <ellipse cx="39.5" cy="36" rx="3.4" ry="4.4" fill="#3B2B27"/>
        <circle cx="25.6" cy="34.4" r="1.4" fill="#FFFFFF"/>
        <circle cx="40.6" cy="34.4" r="1.4" fill="#FFFFFF"/>
        <!-- Cheeks & pink nose -->
        <ellipse cx="18.5" cy="41.5" rx="3.8" ry="2.4" fill="#F9AEBA" opacity="0.7"/>
        <ellipse cx="45.5" cy="41.5" rx="3.8" ry="2.4" fill="#F9AEBA" opacity="0.7"/>
        <ellipse cx="32" cy="41.2" rx="2.8" ry="2" fill="#EE8391"/>
        <path d="M27.5 45.2c1.8 2 7.2 2 9 0" stroke="#5C423B" stroke-width="1.6" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'hedgehog',
      label: '小刺猬',
      svg: `<svg viewBox="0 0 64 64" width="44" height="44" fill="none">
        <rect width="64" height="64" rx="18" fill="#F4F8EC"/>
        <!-- Cozy storybook spiky hair silhouette -->
        <path d="M12 42c-2-8 1-17 6-22l3 3 5-8 5 4 6-6 4 6 6-3 2 8 5 2c2 6 2 12 0 16H12Z" fill="#7C563B" stroke="#5A3C26" stroke-width="1.5" stroke-linejoin="round"/>
        <!-- Round cream face -->
        <ellipse cx="32" cy="41" rx="16.5" ry="14" fill="#FBE8D3" stroke="#9B7052" stroke-width="1.5"/>
        <!-- Tiny round ears -->
        <circle cx="17" cy="33" r="4.2" fill="#E8C3A0" stroke="#9B7052" stroke-width="1.4"/>
        <circle cx="47" cy="33" r="4.2" fill="#E8C3A0" stroke="#9B7052" stroke-width="1.4"/>
        <!-- Big sparkling eyes -->
        <ellipse cx="25" cy="38.5" rx="3.2" ry="4" fill="#2E221A"/>
        <ellipse cx="39" cy="38.5" rx="3.2" ry="4" fill="#2E221A"/>
        <circle cx="26" cy="37" r="1.3" fill="#FFFFFF"/>
        <circle cx="40" cy="37" r="1.3" fill="#FFFFFF"/>
        <!-- Rosy cheeks & button nose -->
        <ellipse cx="19.5" cy="43.5" rx="3.5" ry="2.2" fill="#F59B9B" opacity="0.65"/>
        <ellipse cx="44.5" cy="43.5" rx="3.5" ry="2.2" fill="#F59B9B" opacity="0.65"/>
        <ellipse cx="32" cy="43" rx="3.2" ry="2.4" fill="#462F22"/>
        <circle cx="31" cy="42.1" r="0.9" fill="#FFFFFF" opacity="0.7"/>
        <path d="M27.5 47.4c2 2.2 7 2.2 9 0" stroke="#462F22" stroke-width="1.6" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'bear',
      label: '小熊',
      svg: `<svg viewBox="0 0 64 64" width="44" height="44" fill="none">
        <rect width="64" height="64" rx="18" fill="#FFF6E8"/>
        <circle cx="17" cy="21" r="7.5" fill="#C98D59" stroke="#8C5932" stroke-width="1.5"/>
        <circle cx="47" cy="21" r="7.5" fill="#C98D59" stroke="#8C5932" stroke-width="1.5"/>
        <circle cx="17" cy="21" r="4" fill="#F7D3B2"/>
        <circle cx="47" cy="21" r="4" fill="#F7D3B2"/>
        <ellipse cx="32" cy="37" rx="18.5" ry="17" fill="#D99F6B" stroke="#8C5932" stroke-width="1.5"/>
        <ellipse cx="32" cy="43" rx="8.5" ry="6.5" fill="#FFF1DF"/>
        <ellipse cx="24.5" cy="34" rx="3.2" ry="4" fill="#352318"/>
        <ellipse cx="39.5" cy="34" rx="3.2" ry="4" fill="#352318"/>
        <circle cx="25.6" cy="32.5" r="1.3" fill="#FFFFFF"/>
        <circle cx="40.6" cy="32.5" r="1.3" fill="#FFFFFF"/>
        <ellipse cx="18.5" cy="39.5" rx="3.5" ry="2.2" fill="#F49A9A" opacity="0.65"/>
        <ellipse cx="45.5" cy="39.5" rx="3.5" ry="2.2" fill="#F49A9A" opacity="0.65"/>
        <ellipse cx="32" cy="40.2" rx="3.2" ry="2.3" fill="#462C1E"/>
        <path d="M27.5 45.2c2 2.2 7 2.2 9 0" stroke="#462C1E" stroke-width="1.6" stroke-linecap="round"/>
      </svg>`
    }
  ];

  const WEEKLY_GUIDES = [
    {
      id: 'w1',
      shortLabel: '第1周',
      title: '第 1 周（出生 1–7 天）',
      subtitle: '适应宫外世界 · 奶量逐日爬坡、胎便排出与黄疸监测',
      minDay: 0,
      maxDay: 7,
      dailyMilestones: [
        {
          day: '第 1 天（出生 24h 内）',
          desc: '胃只有樱桃大，单顿 5–10ml；尿布 ≥1 片；排出墨绿粘稠胎便。重点：尽早吸吮开奶（初乳最珍贵）、完成出生首两针疫苗。'
        },
        {
          day: '第 2 天',
          desc: '胃约核桃仁大，单顿 15–20ml；尿布 ≥2 片；仍为墨绿胎便。宝宝可能比第1天更爱醒着找奶，属正常“第二夜效应”，耐心安抚勤吸吮。'
        },
        {
          day: '第 3 天',
          desc: '胃约核桃大，单顿 25–35ml；尿布 ≥3 片；大便开始转黄绿“过渡便”。妈妈常开始生理性涨奶；宝宝生理性黄疸多在今天初现。'
        },
        {
          day: '第 4–5 天',
          desc: '胃约杏子大，单顿 40–60ml；尿布 ≥4–5 片；大便渐呈金黄糊状。生理性黄疸进入高峰期，按医生要求复测经皮胆红素；生理性体重下降一般在第4–5天触底（降幅 ≤7%–10%）。'
        },
        {
          day: '第 6–7 天',
          desc: '胃约鸡蛋大，单顿 60–80ml；尿布稳定 ≥6 片沉甸甸湿尿布；大便呈金黄软糊状。体重开始止跌回升；足月儿可遵医嘱开始补充维生素 D3（400 IU/天）。'
        }
      ],
      feed: {
        perFeed: '10–70 ml（逐日递增）',
        dailyTotal: '第1天约 60ml → 第7天 450–550ml',
        frequency: '8–12 次/天（每 2–3 小时）',
        tips: [
          '前 7 天胃容量变化极快，按需喂养即可；如果新生儿连续睡超 3–4 小时未吃奶，前两周建议轻柔唤醒喂奶防低血糖。',
          '生理性体重下降（≤7%–10%）属正常现象，判断吃没吃饱优先看湿尿布是否按“出生天数”逐日增加。',
          '喂完轻轻竖抱拍嗝 5–10 分钟，少量溢奶属正常，放下后头微偏向一侧防呛奶。'
        ]
      },
      diaper: {
        pee: '第1天≥1片 → 逐日递增 → 第6天起 ≥6 片重尿布',
        poop: '第1–2天墨绿胎便 → 第3–4天黄绿过渡便 → 第5天起金黄糊状',
        tips: [
          '前3天尿布上偶尔出现淡淡橘红色“砖红尿酸盐结晶”多属正常，随奶量增加会迅速消失；若第4天后仍有，提示入量偏少。',
          '每次大便后温水冲洗晾干，薄涂含氧化锌护臀膏预防红屁屁。'
        ]
      },
      sleep: {
        total: '16–20 小时/天',
        awake: '单次清醒约 30–45 分钟',
        tips: [
          '昼夜尚未分化，基本是“吃—拉—睡”循环，大人尽量跟着宝宝同步休息。',
          '坚持仰睡、独立婴儿床、床面清空（不放枕头/毛绒玩具/松散厚被），确保睡眠安全。'
        ]
      },
      vaccines: [
        '💉 出生 24 小时内（产科完成）：乙肝疫苗第 1 针 + 卡介苗（BCG）。卡介苗 2–4 周后局部会红肿化脓结痂，切勿挤压或涂药膏。',
        '🩺 出生 48–72 小时：新生儿足底血遗传代谢病筛查 + 新生儿听力筛查。',
        '🩺 出院前及出院后 3–5 天：按医嘱复测黄疸值（经皮胆红素）。',
        '📋 事务提醒：办好《出生医学证明》，尽早到社区卫生服务中心为宝宝建档领预防接种本。'
      ],
      focus: [
        '脐带护理：保持干燥清洁，尿不湿边缘反折避开脐部，每天洗澡后用棉签蘸干。',
        '自然光下观察皮肤和眼白黄染范围（面部→躯干→四肢手脚心），有加重及时复测。',
        '室内温度维持在 22–24℃、湿度 50%–60%，穿衣摸后颈温热无汗即可，切忌捂热。'
      ],
      alerts: [
        '腋温 ≥ 37.5℃（尤其 ≥ 38℃）或体温偏低（< 36℃）',
        '精神萎靡、嗜睡叫不醒、明显拒奶或吸吮无力',
        '黄疸24小时内出现、蔓延到手脚心或持续加深',
        '大便呈灰白陶土色、带血，或脐部红肿流脓有臭味'
      ]
    },
    {
      id: 'w2',
      shortLabel: '第2周',
      title: '第 2 周（出生 8–14 天）',
      subtitle: '体重追回出生体重 · 首次猛长期与脐带脱落',
      minDay: 8,
      maxDay: 14,
      dailyMilestones: [
        {
          day: '第 8–9 天（首次小猛长期）',
          desc: '很多宝宝会突然变得“吃不饱”、每隔 1–1.5 小时就要奶、傍晚爱哼唧，这是正常的第 7–10 天猛长期！坚持按需喂养，2–3 天后奶量上台阶就会平稳。'
        },
        {
          day: '第 10–11 天（脐带脱落高峰）',
          desc: '脐带残端多在此时干枯脱落，脱落后 1–2 天脐窝有极少量渗血/淡黄分泌物属正常，用碘伏或生理盐水由内向外轻拭晾干即可。单顿奶量稳步增至 60–90ml。'
        },
        {
          day: '第 12–14 天（体重回升达标）',
          desc: '绝大多数足月宝宝应在满 14 天前追回出生体重，之后平均每天增重 20–30g。生理性黄疸应明显消退；准备满 15 天起按医嘱补充维生素 AD。'
        }
      ],
      feed: {
        perFeed: '60–90 ml/顿',
        dailyTotal: '约 550–680 ml/天',
        frequency: '8–10 次/天（每 2.5–3 小时）',
        tips: [
          '猛长期别怀疑自己母乳不够而贸然大量加奶粉，亲喂多吸吮能有效刺激泌乳量匹配宝宝需求。',
          '继续每天补充维生素 D3（400 IU），准备满 15 天时与儿保医生确认是否切换/交替吃 AD。'
        ]
      },
      diaper: {
        pee: '每天 ≥ 6–8 片有重量的湿尿布，尿液清亮淡黄',
        poop: '母乳宝宝每天 2–6 次金黄糊状；配方奶 1–3 次偏稠淡黄',
        tips: [
          '大便里偶尔带少量白色奶瓣（未完全消化的脂肪/蛋白），只要宝宝精神好、体重涨，通常不用担心。',
          '大便次数和性状比第1周更稳定，如突然变成纯稀水样、次数骤增，需警惕腹泻。'
        ]
      },
      sleep: {
        total: '16–18 小时/天',
        awake: '单次清醒约 45–60 分钟',
        tips: [
          '白天房间保持正常自然光线和日常声响，晚上关灯保持安静、夜奶不逗玩，开始帮宝宝建立昼夜感知。',
          '惊跳反射（莫罗反射）明显时，可用透气襁褓或投降睡袋增加安全感。'
        ]
      },
      vaccines: [
        '🩺 社区产后上门访视（通常在出院后 3–7 天及 14 天左右）：社区医生上门测黄疸、称体重、检查脐带和妈妈恢复情况。',
        '🩺 满 14 天黄疸复查：如果第 14 天皮肤或眼白仍发黄，建议去医院儿科/儿保复测胆红素，排除病理性黄疸。',
        '📋 预约提醒：提前在社区卫生服务中心/本地小程序预约「满月体检 + 1 月龄乙肝疫苗第 2 针」。'
      ],
      focus: [
        '脐带脱落后 2–3 天创面完全干燥前，洗澡仍尽量避免长时间浸泡脐窝。',
        '每天清醒、情绪好时可尝试 1–2 次短时间俯卧抬头练习（Tummy Time，每次 1–2 分钟），大人全程看护。',
        '宝宝视力约 20–30cm，喂奶和清醒时多近距离对视说话，ta 会逐渐锁定你的脸。'
      ],
      alerts: [
        '满 14 天体重仍明显低于出生体重',
        '持续喷射状呕吐（非普通溢奶）或呕吐物带黄绿色胆汁',
        '24 小时湿尿布少于 5 片、尿色深黄发红，或脐窝持续红肿渗脓'
      ]
    },
    {
      id: 'w3',
      shortLabel: '第3周',
      title: '第 3 周（出生 15–21 天）',
      subtitle: '开始补 AD · 肠胀气初现与新一轮猛长期',
      minDay: 15,
      maxDay: 21,
      feed: {
        perFeed: '70–100 ml/顿',
        dailyTotal: '约 600–750 ml/天',
        frequency: '7–9 次/天（每 3 小时左右）',
        tips: [
          '按国内儿保常规建议，出生第 15 天起可开始补充维生素 AD（或遵医嘱与 D3 交替，切勿同日重复叠加）。',
          '第 3 周前后常出现新一轮猛长期，奶量需求上升、傍晚可能更爱哼唧。'
        ]
      },
      diaper: {
        pee: '每天 ≥ 6 片沉甸甸的湿尿布',
        poop: '每天 1–5 次，性状软糊或微稀',
        tips: [
          '部分宝宝开始出现使劲憋红脸、放屁多、哼唧踢腿，多为新生儿肠胀气/排便协调练习。'
        ]
      },
      sleep: {
        total: '15–17 小时/天',
        awake: '单次清醒约 45–60 分钟',
        tips: [
          '注意观察早期困倦信号（眼神发直、打哈欠、揉眼），及时哄睡避免过度疲劳引起哭闹。',
          '使用襁褓/投降睡袋可减少惊跳反射（莫罗反射）导致的惊醒。'
        ]
      },
      vaccines: [
        '💉 观察卡介苗反应：出生打在左上臂的卡介苗，通常在 2–4 周开始出现小红点或小脓疱，属正常免疫反应，保持清洁干燥、切勿挑破或涂药膏。',
        '📋 确认下周「满月体检 + 乙肝疫苗第 2 针」的预约时间和所需证件（预防接种本、母子健康手册）。'
      ],
      focus: [
        '缓解肠胀气：喂奶后认真拍嗝、清醒期做轻柔排气操和顺时针揉腹、多飞机抱或趴卧。',
        '新生儿痤疮/热疹常在本周冒头：保持凉爽透气（室温 22–24℃）、温水洗脸、涂婴儿保湿霜，切勿挤压。',
        '多和宝宝近距离（20–30cm）面对面说话，ta 会开始短暂注视你的眼睛。'
      ],
      alerts: [
        '哭闹剧烈且完全无法安抚、伴随拒奶/发烧/腹胀如鼓',
        '大便带血丝、黏液明显增多或呈水样腹泻'
      ]
    },
    {
      id: 'w4',
      shortLabel: '第4周(满月)',
      title: '第 4 周（出生 22–30 天 · 满月）',
      subtitle: '满月体检与乙肝第2针 · 视觉与抬头进步',
      minDay: 22,
      maxDay: 30,
      feed: {
        perFeed: '80–120 ml/顿',
        dailyTotal: '约 650–850 ml/天',
        frequency: '7–8 次/天（每 3 小时左右）',
        tips: [
          '满月体重通常比出生体重增加 600–1000g 以上。',
          '吃奶效率明显提高，亲喂单次时长可能会比前两周缩短，不用误以为没吃饱。'
        ]
      },
      diaper: {
        pee: '每天 ≥ 6 片湿尿布',
        poop: '次数可能开始减少，母乳宝宝可开始出现 2–3 天一次“攒肚”',
        tips: [
          '只要拉出来的大便依然是软糊状、宝宝吃睡正常不哭闹，几天拉一次也属于正常攒肚，不必急着用开塞露。'
        ]
      },
      sleep: {
        total: '15–17 小时/天',
        awake: '单次清醒约 60 分钟',
        tips: [
          '部分宝宝夜间开始出现 3–4 小时的较长连续睡眠，大人可趁机同步补觉。'
        ]
      },
      vaccines: [
        '💉 1 月龄免疫规划疫苗（免费）：乙肝疫苗第 2 针。接种后现场留观 30 分钟，当天针眼避水。',
        '🏥 满月儿保体检：测身长/体重/头围、查黄疸退净情况、听心肺、评估神经反射（可把本应用「统计」页汇总直接给医生看）。',
        '💡 提前了解自费疫苗：五价轮状病毒口服疫苗首剂需在 6–12 周龄内完成，可在满月打针时顺便咨询社区接种门诊。'
      ],
      focus: [
        '黑白卡追视：在距眼睛 20–30cm 处缓慢移动黑白高对比卡片，锻炼追视能力。',
        '趴卧时可以短暂抬起下巴，每天累计可练 5–10 分钟（分多次）。'
      ],
      alerts: [
        '满月黄疸仍未退净（需医生评估母乳性黄疸或病理性黄疸）',
        '对较大声响完全无惊吓/眨眼反应'
      ]
    },
    {
      id: 'w5_6',
      shortLabel: '第5–6周',
      title: '第 5–6 周（31–42 天）',
      subtitle: '42天复查 · 社会性微笑与“二月闹”高峰',
      minDay: 31,
      maxDay: 42,
      feed: {
        perFeed: '90–130 ml/顿',
        dailyTotal: '约 700–900 ml/天',
        frequency: '6–8 次/天（每 3–3.5 小时）',
        tips: [
          '第 6 周是经典猛长期，宝宝可能突然食量变大、烦躁粘人，一般持续 2–4 天。',
          '坚持每天补维生素 AD / D3。'
        ]
      },
      diaper: {
        pee: '每天 ≥ 6 片湿尿布',
        poop: '1 天数次至 3–5 天 1 次均可见（看性状是否软糊）',
        tips: [
          '本应用看板会在满 3 天未拉时标红提醒，方便你重点观察宝宝肚子软不软、放屁臭不臭。'
        ]
      },
      sleep: {
        total: '14–16 小时/天',
        awake: '单次清醒约 60–75 分钟',
        tips: [
          '黄昏哭闹（“二月闹”/肠绞痛高发期，常在 6 周左右达峰）：傍晚可尝试白噪音、飞机抱、竖抱轻晃或外出散步安抚。'
        ]
      },
      vaccines: [
        '🏥 产后 42 天母婴复查：宝宝查体格生长、髋关节（皮纹对称/超声）、神经发育；妈妈查盆底肌、腹直肌分离与子宫恢复。',
        '💉 自费疫苗窗口开启（6 周龄起）：五价轮状病毒疫苗（口服，首剂必须在 6–12 周龄内服下）、13 价肺炎疫苗（部分地区 6 周或 2 月龄起打）。'
      ],
      focus: [
        '社会性微笑：逗ta时开始真正对你展露笑容，还会发出“哦、啊”的喉音。',
        '白天小睡可能变短（30–45 分钟一觉），属正常睡眠发育阶段。'
      ],
      alerts: [
        '体温 ≥ 38℃（3个月以下发烧务必及时就医）',
        '持续剧烈哭闹伴呕吐、果酱样血便或腹股沟鼓包'
      ]
    },
    {
      id: 'w7_8',
      shortLabel: '第7–8周(2月)',
      title: '第 7–8 周（43–60 天 · 2 月龄）',
      subtitle: '2月龄疫苗 · 抬头更稳与吃手萌芽',
      minDay: 43,
      maxDay: 60,
      feed: {
        perFeed: '100–140 ml/顿',
        dailyTotal: '约 750–950 ml/天',
        frequency: '6–7 次/天（每 3–4 小时）',
        tips: [
          '白天喂养间隔逐渐拉长到 3–4 小时，夜间奶次数开始减少。',
          '部分宝宝开始吃手，不一定等于没吃饱，往往是探索世界的口欲期表现。'
        ]
      },
      diaper: {
        pee: '每天 ≥ 6 片湿尿布',
        poop: '规律逐渐稳定，攒肚现象较常见',
        tips: [
          '若超过 4–5 天未排便且明显腹胀哭闹、大便干硬如羊粪，建议咨询医生。'
        ]
      },
      sleep: {
        total: '14–16 小时/天',
        awake: '单次清醒约 60–90 分钟',
        tips: [
          '夜间第一觉往往能连续睡 4–6 小时，逐步形成较稳定的“吃—玩—睡”节律。'
        ]
      },
      vaccines: [
        '💉 2 月龄免疫规划疫苗（免费）：脊灰灭活疫苗（IPV）第 1 针。',
        '💉 常见自费疫苗可选：13 价肺炎第 1 针、五联疫苗第 1 针（可替代脊灰+百白破+Hib，减少扎针次数）、五价轮状病毒口服疫苗。',
        '📝 接种注意：打针后留观 30 分钟，48 小时内留意低热、食欲略减或针眼微红。'
      ],
      focus: [
        '趴卧抬头可达 45°，眼神能随彩色玩具水平追视 180°。',
        '多和宝宝对话回应ta的咿呀发声，促进语言和社交发育。'
      ],
      alerts: [
        '接种疫苗后持续高热、精神差或抽搐',
        '2 个月仍完全无法短暂抬头或无眼神交流'
      ]
    },
    {
      id: 'w9_12',
      shortLabel: '第9–12周(3月)',
      title: '第 9–12 周（61–90 天 · 3 月龄）',
      subtitle: '百天过渡 · 二月闹退潮与翻身萌芽',
      minDay: 61,
      maxDay: 120,
      feed: {
        perFeed: '120–160 ml/顿',
        dailyTotal: '约 800–1000 ml/天（一般不超 1000ml）',
        frequency: '5–6 次/天（每 3.5–4 小时）',
        tips: [
          '3 个月前后可能出现轻微“厌奶期”（吃奶容易东张西望），可在安静昏暗环境喂奶，不强迫灌奶。',
          '此时吃睡已比较规律，记录本可以按需简化，不必再事无巨细。'
        ]
      },
      diaper: {
        pee: '每天 ≥ 6 片湿尿布',
        poop: '形成宝宝自己的排便节奏',
        tips: [
          '尿不湿尺码注意随大腿围和体重及时升级，防漏尿勒腿。'
        ]
      },
      sleep: {
        total: '14–15 小时/天',
        awake: '单次清醒约 75–105 分钟',
        tips: [
          '肠胀气和黄昏哭闹大多在满 3 个月后明显减轻。',
          '一旦出现尝试翻身迹象，应停止紧裹襁褓，换成分腿或露手睡袋。'
        ]
      },
      vaccines: [
        '💉 3 月龄免疫规划疫苗（免费）：脊灰灭活疫苗（IPV）第 2 针 + 百白破疫苗第 1 针（若选五联则接种五联第 2 针）。',
        '💉 自费疫苗衔接：13 价肺炎第 2 针、轮状病毒第 2 剂（按首剂间隔 4–10 周）。',
        '🏥 3 月龄儿保体检：评估生长曲线、俯卧抬头 90°、追视抓握及卡介苗卡疤情况。'
      ],
      focus: [
        '俯卧可用前臂支撑把头抬至 90°，双手会在胸前互握、抓握摇铃。',
        '注意防跌落安全：即使还没学会翻身，也不要把宝宝独自留在无护栏的大床或尿布台上。'
      ],
      alerts: [
        '3 个月竖抱时头部仍完全后仰无力',
        '体重连续多周不增反降或明显精神差'
      ]
    }
  ];

  // ---------- Date & Format Helpers ----------
  function toDateKey(date) {
    const d = new Date(date);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function parseDateKey(key) {
    const [y, m, d] = key.split('-').map(Number);
    return new Date(y, m - 1, d, 0, 0, 0, 0);
  }

  function shiftDateKey(key, deltaDays) {
    const d = parseDateKey(key);
    d.setDate(d.getDate() + deltaDays);
    return toDateKey(d);
  }

  function formatTimeHM(ts) {
    const d = new Date(ts);
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function combineDateKeyAndTime(dateKey, hhmm) {
    const d = parseDateKey(dateKey);
    if (!hhmm || !hhmm.includes(':')) {
      const now = new Date();
      d.setHours(now.getHours(), now.getMinutes(), 0, 0);
      return d.getTime();
    }
    const [hh, mm] = hhmm.split(':').map(Number);
    d.setHours(hh || 0, mm || 0, 0, 0);
    return d.getTime();
  }

  function formatDurationSec(totalSec) {
    const sec = Math.max(0, Math.floor(totalSec));
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    if (h > 0) {
      return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function formatDurationShort(totalMin) {
    const mins = Math.max(0, Math.round(totalMin));
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h > 0 && m > 0) return `${h}h ${m}m`;
    if (h > 0) return `${h}h 0m`;
    return `${m}m`;
  }

  function formatDurationCN(totalMin) {
    const mins = Math.max(0, Math.round(totalMin));
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h > 0 && m > 0) return `${h}小时${m}分`;
    if (h > 0) return `${h}小时`;
    return `${m}分钟`;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function uid() {
    return `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  // ---------- Default & Persistent State ----------
  function defaultState() {
    return {
      familyCode: '',
      profile: {
        name: '小野',
        avatar: 'mole',
        customAvatar: '',
        birthDate: '',
        feedIntervalHours: 3
      },
      theme: 'light',
      photos: [],
      activePhotoIndex: 0,
      supplements: [
        { id: 'vd3', name: '维生素 D3', enabled: true },
        { id: 'ad', name: '维生素 AD', enabled: true }
      ],
      records: [],
      timers: {
        nursing: null,
        sleep: null
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const profile = { ...defaultState().profile, ...(parsed.profile || {}) };
      let migrated = false;
      if (profile.name === '小暖芽') {
        profile.name = '小野';
        migrated = true;
      }
      if (!profile.avatar || profile.avatar === 'bear') {
        profile.avatar = 'mole';
        migrated = true;
      }
      const next = {
        ...defaultState(),
        ...parsed,
        profile,
        timers: { ...defaultState().timers, ...(parsed.timers || {}) },
        photos: Array.isArray(parsed.photos) ? parsed.photos : [],
        supplements: Array.isArray(parsed.supplements) && parsed.supplements.length
          ? parsed.supplements
          : defaultState().supplements,
        records: Array.isArray(parsed.records) ? parsed.records : []
      };
      if (migrated) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      }
      return next;
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  let selectedDateKey = toDateKey(new Date());
  let activeTab = 'today';
  let activeFilter = 'all';
  let selectedGuideId = null;
  let currentSheetType = null;
  let toastTimer = null;
  let syncStatus = state.familyCode ? 'syncing' : 'local'; // 'local' | 'syncing' | 'connected' | 'error'
  let lastSyncAt = null;
  let syncInFlight = false;
  let pendingWriteCount = 0;

  // ---------- Supabase Cloud Family Sync ----------
  function normalizeFamilyCode(raw) {
    return String(raw || '').trim().toLowerCase().replace(/\s+/g, '');
  }

  function sbHeaders(code, extra = {}) {
    return {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      'x-family-code': code,
      'Content-Type': 'application/json',
      ...extra
    };
  }

  function renderSyncUI() {
    const pill = document.getElementById('btn-sync-status');
    const txt = document.getElementById('sync-status-text');
    if (pill && txt) {
      pill.classList.remove('connected', 'syncing', 'error');
      if (!state.familyCode) {
        txt.textContent = '单机';
      } else if (syncStatus === 'syncing') {
        pill.classList.add('syncing');
        txt.textContent = '同步中';
      } else if (syncStatus === 'error') {
        pill.classList.add('error');
        txt.textContent = '离线';
      } else {
        pill.classList.add('connected');
        txt.textContent = '已同步';
      }
    }

    const badge = document.getElementById('settings-sync-badge');
    const desc = document.getElementById('settings-sync-desc');
    const input = document.getElementById('input-family-code');
    const connectBtn = document.getElementById('btn-connect-family');
    const actions = document.getElementById('sync-connected-actions');

    if (badge && input && connectBtn && actions) {
      if (state.familyCode) {
        badge.textContent = syncStatus === 'error' ? '连接异常' : `已连接：${state.familyCode}`;
        badge.classList.toggle('alert', syncStatus === 'error');
        if (desc) {
          const timeHint = lastSyncAt ? `上次同步 ${formatTimeHM(lastSyncAt)}` : '正在连接云端…';
          desc.textContent = `当前已加入家庭「${state.familyCode}」（${timeHint}）。其他家人打开邀请链接或输入相同口令即可自动实时同步。`;
        }
        if (document.activeElement !== input) input.value = state.familyCode;
        connectBtn.textContent = '切换';
        actions.classList.remove('hidden');
      } else {
        badge.textContent = '未开启';
        badge.classList.remove('alert');
        if (desc) {
          desc.textContent = '设置一个家庭口令（4位以上字母或数字），爸妈、奶奶手机和 iPad 输入同一口令即可自动同步，无需注册账号。';
        }
        connectBtn.textContent = '连接';
        actions.classList.add('hidden');
      }
    }
  }

  function recordToRow(rec, code) {
    return {
      id: rec.id,
      family_code: code,
      type: rec.type,
      timestamp: rec.timestamp,
      payload: rec,
      updated_at: new Date().toISOString()
    };
  }

  async function syncProfileToCloud() {
    const code = state.familyCode;
    if (!code) return;
    pendingWriteCount += 1;
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/family_profiles?on_conflict=family_code`, {
        method: 'POST',
        headers: sbHeaders(code, { Prefer: 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify({
          family_code: code,
          profile: state.profile,
          supplements: state.supplements,
          timers: state.timers,
          updated_at: new Date().toISOString()
        })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      syncStatus = 'connected';
      lastSyncAt = Date.now();
    } catch {
      syncStatus = 'error';
    } finally {
      pendingWriteCount = Math.max(0, pendingWriteCount - 1);
      renderSyncUI();
    }
  }

  async function syncRecordUpsert(rec) {
    const code = state.familyCode;
    if (!code || !rec) return;
    pendingWriteCount += 1;
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/baby_records?on_conflict=id`, {
        method: 'POST',
        headers: sbHeaders(code, { Prefer: 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify(recordToRow(rec, code))
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      syncStatus = 'connected';
      lastSyncAt = Date.now();
    } catch {
      syncStatus = 'error';
    } finally {
      pendingWriteCount = Math.max(0, pendingWriteCount - 1);
      renderSyncUI();
    }
  }

  async function syncRecordDelete(recordId) {
    const code = state.familyCode;
    if (!code || !recordId) return;
    pendingWriteCount += 1;
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/baby_records?id=eq.${encodeURIComponent(recordId)}`, {
        method: 'DELETE',
        headers: sbHeaders(code, { Prefer: 'return=minimal' })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      syncStatus = 'connected';
      lastSyncAt = Date.now();
    } catch {
      syncStatus = 'error';
    } finally {
      pendingWriteCount = Math.max(0, pendingWriteCount - 1);
      renderSyncUI();
    }
  }

  async function syncClearCloudRecords() {
    const code = state.familyCode;
    if (!code) return;
    pendingWriteCount += 1;
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/baby_records?family_code=eq.${encodeURIComponent(code)}`, {
        method: 'DELETE',
        headers: sbHeaders(code, { Prefer: 'return=minimal' })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      syncStatus = 'connected';
      lastSyncAt = Date.now();
    } catch {
      syncStatus = 'error';
    } finally {
      pendingWriteCount = Math.max(0, pendingWriteCount - 1);
      renderSyncUI();
    }
  }

  async function syncAllLocalToCloud() {
    const code = state.familyCode;
    if (!code) return;
    await syncProfileToCloud();
    if (!state.records.length) return;
    pendingWriteCount += 1;
    try {
      const rows = state.records.map((r) => recordToRow(r, code));
      const res = await fetch(`${SUPABASE_URL}/rest/v1/baby_records?on_conflict=id`, {
        method: 'POST',
        headers: sbHeaders(code, { Prefer: 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify(rows)
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      syncStatus = 'connected';
      lastSyncAt = Date.now();
    } catch {
      syncStatus = 'error';
    } finally {
      pendingWriteCount = Math.max(0, pendingWriteCount - 1);
      renderSyncUI();
    }
  }

  async function pullFromCloud({ initialMerge = false, quiet = true } = {}) {
    const code = state.familyCode;
    if (!code || syncInFlight || pendingWriteCount > 0) return;
    syncInFlight = true;
    if (!quiet) {
      syncStatus = 'syncing';
      renderSyncUI();
    }
    try {
      const [profRes, recRes] = await Promise.all([
        fetch(`${SUPABASE_URL}/rest/v1/family_profiles?family_code=eq.${encodeURIComponent(code)}&select=*`, {
          headers: sbHeaders(code)
        }),
        fetch(`${SUPABASE_URL}/rest/v1/baby_records?family_code=eq.${encodeURIComponent(code)}&select=id,payload&order=timestamp.desc&limit=500`, {
          headers: sbHeaders(code)
        })
      ]);
      if (!profRes.ok || !recRes.ok) throw new Error('Sync fetch failed');
      const profiles = await profRes.json();
      const rows = await recRes.json();

      const cloudProfileRow = profiles[0] || null;
      const cloudRecords = rows.map((row) => row.payload).filter(Boolean);

      if (initialMerge) {
        if (!cloudProfileRow && cloudRecords.length === 0) {
          // Brand new family room: seed cloud with local data
          syncInFlight = false;
          await syncAllLocalToCloud();
          if (!quiet) showToast(`☁️ 已创建家庭「${code}」并上传数据`);
          return;
        }
        // Cloud already exists: adopt cloud profile & merge any local-only records up
        if (cloudProfileRow) {
          if (cloudProfileRow.profile && Object.keys(cloudProfileRow.profile).length) {
            state.profile = { ...state.profile, ...cloudProfileRow.profile };
          }
          if (Array.isArray(cloudProfileRow.supplements) && cloudProfileRow.supplements.length) {
            state.supplements = cloudProfileRow.supplements;
          }
          if (cloudProfileRow.timers) {
            state.timers = { ...defaultState().timers, ...cloudProfileRow.timers };
          }
        }
        const cloudIds = new Set(cloudRecords.map((r) => r.id));
        const localOnly = state.records.filter((r) => !cloudIds.has(r.id));
        state.records = [...cloudRecords, ...localOnly];
        saveState();
        syncStatus = 'connected';
        lastSyncAt = Date.now();
        renderAll();
        if (localOnly.length > 0) {
          fetch(`${SUPABASE_URL}/rest/v1/baby_records?on_conflict=id`, {
            method: 'POST',
            headers: sbHeaders(code, { Prefer: 'resolution=merge-duplicates,return=minimal' }),
            body: JSON.stringify(localOnly.map((r) => recordToRow(r, code)))
          }).catch(() => {});
        }
        if (!quiet) showToast(`☁️ 已同步家庭「${code}」（共 ${state.records.length} 条记录）`);
      } else {
        // Regular background refresh: cloud is source of truth
        let changed = false;
        if (cloudProfileRow) {
          const nextProfile = { ...state.profile, ...(cloudProfileRow.profile || {}) };
          const nextSupps = Array.isArray(cloudProfileRow.supplements) && cloudProfileRow.supplements.length
            ? cloudProfileRow.supplements
            : state.supplements;
          const nextTimers = { ...defaultState().timers, ...(cloudProfileRow.timers || {}) };

          if (
            JSON.stringify(nextProfile) !== JSON.stringify(state.profile) ||
            JSON.stringify(nextSupps) !== JSON.stringify(state.supplements) ||
            JSON.stringify(nextTimers) !== JSON.stringify(state.timers)
          ) {
            state.profile = nextProfile;
            state.supplements = nextSupps;
            state.timers = nextTimers;
            changed = true;
          }
        }
        if (JSON.stringify(cloudRecords) !== JSON.stringify(state.records)) {
          state.records = cloudRecords;
          changed = true;
        }
        syncStatus = 'connected';
        lastSyncAt = Date.now();
        if (changed) {
          saveState();
          renderAll();
        } else {
          renderSyncUI();
        }
        if (!quiet) showToast('☁️ 已同步最新家庭数据');
      }
    } catch {
      syncStatus = 'error';
      renderSyncUI();
      if (!quiet) showToast('同步失败，请检查网络连接');
    } finally {
      syncInFlight = false;
    }
  }

  async function connectFamily(rawCode, { quiet = false } = {}) {
    const code = normalizeFamilyCode(rawCode);
    if (code.length < 4) {
      showToast('家庭口令至少需要 4 位字母或数字');
      return;
    }
    state.familyCode = code;
    saveState();
    await pullFromCloud({ initialMerge: true, quiet });
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast('存储空间不足，请删除部分旧照片后重试');
    }
  }

  // ---------- Toast ----------
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2300);
  }

  // ---------- Theme ----------
  function applyTheme() {
    const isDark = state.theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    document.getElementById('theme-icon').textContent = isDark ? '☀️' : '🌙';
    document.getElementById('theme-label').textContent = isDark ? '亮色' : '暗色';
    document.getElementById('meta-theme-color').setAttribute('content', isDark ? '#13110F' : '#F6F4F0');
  }

  // ---------- Clock ----------
  function renderClock() {
    const now = new Date();
    const hm = formatTimeHM(now);
    const md = `${now.getMonth() + 1}月${now.getDate()}日 ${WEEKDAYS[now.getDay()]}`;
    const clockEl = document.getElementById('board-clock');
    const weekEl = document.getElementById('board-weekday');
    if (clockEl) clockEl.textContent = hm;
    if (weekEl) weekEl.textContent = md;
  }

  // ---------- Timer Calculations ----------
  function getNursingSeconds(nursing) {
    if (!nursing) return { left: 0, right: 0, total: 0 };
    let left = nursing.leftSec || 0;
    let right = nursing.rightSec || 0;
    if (nursing.activeSide && nursing.startedAt) {
      const delta = Math.max(0, Math.floor((Date.now() - nursing.startedAt) / 1000));
      if (nursing.activeSide === 'left') left += delta;
      if (nursing.activeSide === 'right') right += delta;
    }
    return { left, right, total: left + right };
  }

  function toggleNursingSide(side) {
    const now = Date.now();
    if (!state.timers.nursing) {
      state.timers.nursing = {
        sessionStart: now,
        activeSide: side,
        startedAt: now,
        leftSec: 0,
        rightSec: 0
      };
    } else {
      const n = state.timers.nursing;
      if (n.activeSide && n.startedAt) {
        const delta = Math.max(0, Math.floor((now - n.startedAt) / 1000));
        if (n.activeSide === 'left') n.leftSec += delta;
        if (n.activeSide === 'right') n.rightSec += delta;
      }
      if (n.activeSide === side) {
        n.activeSide = null;
        n.startedAt = null;
      } else {
        n.activeSide = side;
        n.startedAt = now;
      }
    }
    saveState();
    syncProfileToCloud();
    renderLiveBanner();
    if (currentSheetType === 'feed') updateNursingSheetUI();
  }

  function finishNursingTimer(note = '') {
    const n = state.timers.nursing;
    if (!n) return;
    const { left, right, total } = getNursingSeconds(n);
    if (total < 5) {
      state.timers.nursing = null;
      saveState();
      syncProfileToCloud();
      renderAll();
      closeSheet();
      showToast('计时不足 5 秒，已取消');
      return;
    }
    const lastSide = n.activeSide || (right >= left ? 'right' : 'left');
    const newRec = {
      id: uid(),
      type: 'feed',
      mode: 'nursing',
      timestamp: n.sessionStart,
      endTime: Date.now(),
      leftSec: left,
      rightSec: right,
      lastSide,
      note: note.trim()
    };
    state.records.push(newRec);
    state.timers.nursing = null;
    saveState();
    syncRecordUpsert(newRec);
    syncProfileToCloud();
    closeSheet();
    renderAll();
    showToast('亲喂已记录');
  }

  function cancelNursingTimer() {
    state.timers.nursing = null;
    saveState();
    syncProfileToCloud();
    renderLiveBanner();
    if (currentSheetType === 'feed') updateNursingSheetUI();
    showToast('已重置亲喂计时');
  }

  function startSleepTimer() {
    state.timers.sleep = { startTime: Date.now() };
    saveState();
    syncProfileToCloud();
    renderLiveBanner();
    renderToday();
    showToast('已开始睡眠计时');
  }

  function finishSleepTimer(note = '') {
    const s = state.timers.sleep;
    if (!s) return;
    const endTime = Date.now();
    const durationMin = Math.max(1, Math.round((endTime - s.startTime) / 60000));
    const newRec = {
      id: uid(),
      type: 'sleep',
      timestamp: s.startTime,
      endTime,
      durationMin,
      note: note.trim()
    };
    state.records.push(newRec);
    state.timers.sleep = null;
    saveState();
    syncRecordUpsert(newRec);
    syncProfileToCloud();
    closeSheet();
    renderAll();
    showToast(`已记录睡眠 ${formatDurationCN(durationMin)}`);
  }

  function cancelSleepTimer() {
    state.timers.sleep = null;
    saveState();
    syncProfileToCloud();
    closeSheet();
    renderAll();
    showToast('已取消睡眠计时');
  }

  // ---------- Day Computation ----------
  function getDayRecords(dateKey) {
    const dayStart = parseDateKey(dateKey).getTime();
    const dayEnd = dayStart + 86400000;
    return state.records
      .filter((r) => {
        if (r.type === 'sleep' && r.endTime) {
          return r.timestamp < dayEnd && r.endTime > dayStart;
        }
        return r.timestamp >= dayStart && r.timestamp < dayEnd;
      })
      .sort((a, b) => b.timestamp - a.timestamp);
  }

  function getDayStats(dateKey) {
    const dayStart = parseDateKey(dateKey).getTime();
    const dayEnd = dayStart + 86400000;
    const records = getDayRecords(dateKey);

    let milkMl = 0;
    let bottleCount = 0;
    let nursingCount = 0;
    let nursingMin = 0;
    let peeCount = 0;
    let poopCount = 0;
    let sleepMin = 0;
    let sleepCount = 0;
    const poopNotes = [];
    const suppDoneMap = new Map(); // suppId -> timestamp
    const feedRecordsAsc = [];

    for (const r of records) {
      if (r.type === 'feed') {
        feedRecordsAsc.push(r);
        if (r.mode === 'nursing') {
          nursingCount += 1;
          nursingMin += Math.round(((r.leftSec || 0) + (r.rightSec || 0)) / 60);
        } else {
          bottleCount += 1;
          milkMl += Number(r.amountMl || 0);
        }
      } else if (r.type === 'diaper') {
        if (r.diaperType === 'pee' || r.diaperType === 'both') peeCount += 1;
        if (r.diaperType === 'poop' || r.diaperType === 'both') {
          poopCount += 1;
          const colorObj = POOP_COLORS.find((c) => c.id === r.poopColor);
          const desc = [colorObj ? colorObj.label : '', r.poopTexture || ''].filter(Boolean).join('');
          if (desc) poopNotes.push(desc);
        }
      } else if (r.type === 'sleep') {
        const s = Math.max(dayStart, r.timestamp);
        const e = Math.min(dayEnd, r.endTime || r.timestamp + (r.durationMin || 0) * 60000);
        if (e > s) {
          sleepMin += (e - s) / 60000;
          sleepCount += 1;
        }
      } else if (r.type === 'supp') {
        if (!suppDoneMap.has(r.suppId)) suppDoneMap.set(r.suppId, r.timestamp);
      }
    }

    feedRecordsAsc.sort((a, b) => a.timestamp - b.timestamp);

    return {
      records,
      feedRecordsAsc,
      milkMl,
      bottleCount,
      nursingCount,
      nursingMin,
      feedCount: bottleCount + nursingCount,
      peeCount,
      poopCount,
      poopNotes,
      sleepMin: Math.round(sleepMin),
      sleepCount,
      suppDoneMap,
      suppDoneIds: new Set(suppDoneMap.keys())
    };
  }

  function getLastBottleAmount() {
    const latestBottle = state.records
      .filter((r) => r.type === 'feed' && r.mode === 'bottle' && r.amountMl > 0)
      .sort((a, b) => b.timestamp - a.timestamp)[0];
    return latestBottle ? latestBottle.amountMl : 90;
  }

  function getBabyAgeText() {
    if (!state.profile.birthDate) return '点击设置出生日期';
    const birth = parseDateKey(state.profile.birthDate);
    const today = parseDateKey(toDateKey(new Date()));
    const diffDays = Math.floor((today - birth) / 86400000);
    if (diffDays < 0) return `♥ 距预产期 ${Math.abs(diffDays)} 天`;
    if (diffDays === 0) return '♥ 今天出生 · 第 1 天';
    const weeks = Math.floor(diffDays / 7);
    const rem = diffDays % 7;
    return weeks > 0
      ? `♥ 第 ${diffDays + 1} 天 · ${weeks}周${rem > 0 ? rem + '天' : ''}`
      : `♥ 出生第 ${diffDays + 1} 天`;
  }

  // ---------- Render Header, Photo Card & Live Banner ----------
  function renderHeader() {
    const name = state.profile.name || '小野';
    const ageText = getBabyAgeText();
    const avatarEl = document.getElementById('header-baby-avatar');
    if (avatarEl) {
      if (state.profile.avatar === 'custom' && state.profile.customAvatar) {
        avatarEl.innerHTML = `<img src="${state.profile.customAvatar}" alt="宝宝头像" class="avatar-custom-img" />`;
      } else {
        const avatarObj = BABY_AVATARS.find((a) => a.id === state.profile.avatar) || BABY_AVATARS[0];
        avatarEl.innerHTML = avatarObj.svg;
      }
    }
    document.getElementById('header-baby-name').textContent = name;
    document.getElementById('header-baby-age').textContent = ageText;
    document.getElementById('photo-baby-name').textContent = `✨ ${name}`;
    document.getElementById('photo-baby-age').textContent = ageText;
  }

  function renderPhotoCard() {
    const card = document.getElementById('baby-photo-card');
    const img = document.getElementById('baby-photo-img');
    const ph = document.getElementById('baby-photo-placeholder');
    const dots = document.getElementById('photo-dots');

    const count = state.photos.length;
    if (count > 0) {
      if (state.activePhotoIndex >= count) state.activePhotoIndex = 0;
      card.classList.add('has-photo');
      img.src = state.photos[state.activePhotoIndex];
      img.classList.remove('hidden');
      ph.classList.add('hidden');
      dots.innerHTML = count > 1
        ? state.photos.map((_, idx) => `<span class="photo-dot ${idx === state.activePhotoIndex ? 'active' : ''}"></span>`).join('')
        : '';
    } else {
      card.classList.remove('has-photo');
      img.classList.add('hidden');
      ph.classList.remove('hidden');
      dots.innerHTML = '';
    }
  }

  function renderLiveBanner() {
    const banner = document.getElementById('live-banner');
    const titleEl = document.getElementById('live-banner-title');
    const timeEl = document.getElementById('live-banner-time');
    const actionsEl = document.getElementById('live-banner-actions');

    const nursing = state.timers.nursing;
    const sleep = state.timers.sleep;

    if (nursing) {
      banner.classList.remove('hidden');
      banner.classList.add('feed-mode');
      const { total } = getNursingSeconds(nursing);
      const sideText = nursing.activeSide === 'left'
        ? '左侧亲喂中'
        : nursing.activeSide === 'right'
          ? '右侧亲喂中'
          : '亲喂已暂停';
      titleEl.textContent = `🍼 ${sideText}`;
      timeEl.textContent = formatDurationSec(total);
      const otherSide = nursing.activeSide === 'left' ? 'right' : 'left';
      const otherLabel = otherSide === 'left' ? '切左侧' : '切右侧';
      actionsEl.innerHTML = `
        <button class="btn-secondary btn-sm" id="banner-switch-side" type="button">${otherLabel}</button>
        <button class="btn-primary btn-sm" id="banner-finish-feed" type="button">完成</button>
      `;
      document.getElementById('banner-switch-side').onclick = () => toggleNursingSide(otherSide);
      document.getElementById('banner-finish-feed').onclick = () => finishNursingTimer();
      return;
    }

    if (sleep) {
      banner.classList.remove('hidden');
      banner.classList.remove('feed-mode');
      const elapsedSec = Math.max(0, Math.floor((Date.now() - sleep.startTime) / 1000));
      titleEl.textContent = `🌙 宝宝睡眠中（${formatTimeHM(sleep.startTime)} 入睡）`;
      timeEl.textContent = formatDurationSec(elapsedSec);
      actionsEl.innerHTML = `
        <button class="btn-primary btn-sm" id="banner-finish-sleep" type="button">睡醒了</button>
      `;
      document.getElementById('banner-finish-sleep').onclick = () => finishSleepTimer();
      return;
    }

    banner.classList.add('hidden');
  }

  // ---------- Render Today / Dashboard Tab ----------
  function renderToday() {
    renderClock();
    renderPhotoCard();

    const todayKey = toDateKey(new Date());
    const d = parseDateKey(selectedDateKey);
    const labelEl = document.getElementById('current-date-label');
    const backBtn = document.getElementById('btn-back-today');
    const nextBtn = document.getElementById('btn-next-day');

    const md = `${d.getMonth() + 1}月${d.getDate()}日`;
    if (selectedDateKey === todayKey) {
      labelEl.textContent = `今天 · ${md}`;
      backBtn.classList.add('hidden');
      nextBtn.disabled = true;
      nextBtn.style.opacity = '0.35';
    } else if (selectedDateKey === shiftDateKey(todayKey, -1)) {
      labelEl.textContent = `昨天 · ${md}`;
      backBtn.classList.remove('hidden');
      nextBtn.disabled = false;
      nextBtn.style.opacity = '1';
    } else {
      labelEl.textContent = `${d.getFullYear()}年${md}`;
      backBtn.classList.remove('hidden');
      nextBtn.disabled = false;
      nextBtn.style.opacity = '1';
    }

    const stats = getDayStats(selectedDateKey);
    const intervalHrs = Number(state.profile.feedIntervalHours || 3);
    document.getElementById('feed-interval-badge').textContent = `间隔 ${intervalHrs} 小时`;

    // Hero feeding stats
    document.getElementById('hero-feed-count').textContent = stats.feedCount;
    document.getElementById('hero-feed-ml').textContent = `${stats.milkMl} ml`;
    const feedSubParts = [];
    if (stats.bottleCount > 0) feedSubParts.push(`瓶喂 ${stats.bottleCount} 次`);
    if (stats.nursingCount > 0) feedSubParts.push(`亲喂 ${stats.nursingCount} 次 (${stats.nursingMin}分)`);
    document.getElementById('hero-feed-sub').textContent = feedSubParts.length ? feedSubParts.join(' · ') : '今日暂无记录';

    // Elapsed time & progress bar (global latest feed)
    const latestFeed = state.records
      .filter((r) => r.type === 'feed')
      .sort((a, b) => b.timestamp - a.timestamp)[0];
    const elapsedLabelEl = document.getElementById('elapsed-label');
    const elapsedValEl = document.getElementById('elapsed-val');
    const progressFillEl = document.getElementById('feed-progress-fill');

    if (!latestFeed) {
      elapsedLabelEl.textContent = '距上次喂养';
      elapsedValEl.textContent = '暂无记录';
      elapsedValEl.classList.remove('overdue');
      progressFillEl.style.width = '0%';
      progressFillEl.classList.remove('overdue');
    } else {
      const refTime = latestFeed.endTime || latestFeed.timestamp;
      const diffMin = Math.max(0, Math.floor((Date.now() - refTime) / 60000));
      const pct = Math.min(100, Math.round((diffMin / (intervalHrs * 60)) * 100));
      const isOverdue = diffMin >= intervalHrs * 60;
      const hint = latestFeed.mode === 'nursing'
        ? (latestFeed.lastSide === 'left' ? '上次左侧' : '上次右侧')
        : `${latestFeed.amountMl}ml`;

      elapsedLabelEl.textContent = `距上次 (${formatTimeHM(latestFeed.timestamp)} · ${hint})`;
      elapsedValEl.textContent = diffMin < 1 ? '刚刚喂完' : `${formatDurationCN(diffMin)}${isOverdue ? ' · 该喂啦' : ''}`;
      elapsedValEl.classList.toggle('overdue', isOverdue);
      progressFillEl.style.width = `${Math.max(4, pct)}%`;
      progressFillEl.classList.toggle('overdue', isOverdue);
    }

    // Horizontal Feed Time Pills
    const pillsEl = document.getElementById('feed-pills-row');
    if (!stats.feedRecordsAsc.length) {
      pillsEl.innerHTML = `<span class="feed-pills-empty">今日还没有喂奶记录</span>`;
    } else {
      pillsEl.innerHTML = stats.feedRecordsAsc.map((r, idx) => {
        const isLatest = idx === stats.feedRecordsAsc.length - 1;
        const tag = r.mode === 'nursing'
          ? `${Math.max(1, Math.round(((r.leftSec || 0) + (r.rightSec || 0)) / 60))}分`
          : `${r.amountMl}ml`;
        return `
          <button class="feed-pill ${isLatest ? 'latest' : ''}" data-edit-id="${r.id}" type="button">
            <span>${formatTimeHM(r.timestamp)}</span>
            <small>${tag}</small>
          </button>
        `;
      }).join('');
      pillsEl.querySelectorAll('.feed-pill').forEach((btn) => {
        btn.onclick = () => openEditSheet(btn.dataset.editId);
      });
    }

    // One-tap instant button dynamic label
    const lastMl = getLastBottleAmount();
    document.getElementById('instant-feed-label').textContent = `+ 速记 ${lastMl}ml`;

    // Big Red/Green Supplement Cards
    const enabledSupps = state.supplements.filter((s) => s.enabled);
    const suppBoard = document.getElementById('supp-board');
    if (!enabledSupps.length) {
      suppBoard.innerHTML = '';
    } else {
      suppBoard.innerHTML = enabledSupps.map((s) => {
        const doneTs = stats.suppDoneMap.get(s.id);
        const done = Boolean(doneTs);
        return `
          <button class="supp-big-card ${done ? 'done' : ''}" data-supp-id="${escapeHtml(s.id)}" type="button">
            <div class="supp-big-top">
              <span class="supp-big-name">${escapeHtml(s.name)}</span>
              <span class="supp-big-pill">${done ? '✅ 已喂' : '未喂 · 点我'}</span>
            </div>
            <div class="supp-big-sub">${done ? `今日 ${formatTimeHM(doneTs)} 已完成打卡` : '今日尚未打卡，喂完点一下变绿'}</div>
          </button>
        `;
      }).join('');
      suppBoard.querySelectorAll('.supp-big-card').forEach((btn) => {
        btn.onclick = () => toggleSupplementCheckin(btn.dataset.suppId);
      });
    }

    // Poop 3-Day Alert Card
    document.getElementById('sum-diaper-main').textContent = `${stats.peeCount} 尿 / ${stats.poopCount} 便`;
    const latestPoop = state.records
      .filter((r) => r.type === 'diaper' && (r.diaperType === 'poop' || r.diaperType === 'both'))
      .sort((a, b) => b.timestamp - a.timestamp)[0];
    const poopCard = document.getElementById('poop-status-card');
    const poopBadge = document.getElementById('poop-days-badge');
    const poopSub = document.getElementById('poop-status-sub');

    if (!latestPoop) {
      poopCard.classList.remove('poop-alert');
      poopBadge.classList.remove('alert');
      poopBadge.textContent = '暂无大便';
      poopSub.textContent = '点此记尿量/便便颜色';
    } else {
      const lastPoopDay = parseDateKey(toDateKey(latestPoop.timestamp));
      const todayDay = parseDateKey(todayKey);
      const daysSince = Math.max(0, Math.floor((todayDay - lastPoopDay) / 86400000));
      if (daysSince === 0) {
        poopCard.classList.remove('poop-alert');
        poopBadge.classList.remove('alert');
        poopBadge.textContent = '今日已拉';
        poopSub.textContent = `上次大便 ${formatTimeHM(latestPoop.timestamp)}`;
      } else if (daysSince < 3) {
        poopCard.classList.remove('poop-alert');
        poopBadge.classList.remove('alert');
        poopBadge.textContent = `${daysSince}天前`;
        poopSub.textContent = `距上次大便 ${daysSince} 天`;
      } else {
        poopCard.classList.add('poop-alert');
        poopBadge.classList.add('alert');
        poopBadge.textContent = `⚠️ ${daysSince}天未拉`;
        poopSub.textContent = `已超过 3 天未拉，注意观察攒肚`;
      }
    }

    // Sleep Card (with live "已醒时长" inspired by 成长小记)
    document.getElementById('sum-sleep-main').textContent = formatDurationShort(stats.sleepMin);
    const sleepBadgeEl = document.getElementById('sleep-state-badge');
    const sleepSubEl = document.getElementById('sum-sleep-sub');
    if (state.timers.sleep) {
      const sleepingMin = Math.max(0, Math.floor((Date.now() - state.timers.sleep.startTime) / 60000));
      sleepBadgeEl.textContent = '睡眠中';
      sleepSubEl.textContent = `已睡 ${formatDurationCN(sleepingMin)} · 点此结束`;
    } else {
      const latestSleep = state.records
        .filter((r) => r.type === 'sleep')
        .sort((a, b) => (b.endTime || b.timestamp) - (a.endTime || a.timestamp))[0];
      if (latestSleep) {
        const wakeTs = latestSleep.endTime || latestSleep.timestamp;
        const awakeMin = Math.max(0, Math.floor((Date.now() - wakeTs) / 60000));
        sleepBadgeEl.textContent = awakeMin < 1 ? '刚醒' : `已醒 ${formatDurationShort(awakeMin)}`;
      } else {
        sleepBadgeEl.textContent = '清醒';
      }
      sleepSubEl.textContent = `${stats.sleepCount} 段睡眠 · 点此计时`;
    }

    // Timeline list
    const filtered = stats.records.filter((r) => activeFilter === 'all' || r.type === activeFilter);
    const listEl = document.getElementById('timeline-list');
    if (!filtered.length) {
      listEl.innerHTML = `
        <div class="empty-state">
          这一天还没有${activeFilter === 'all' ? '' : '这类'}记录<br />
          点击上方按钮即可一键记录
        </div>
      `;
      return;
    }

    listEl.innerHTML = filtered.map((r) => renderTimelineItem(r)).join('');
    listEl.querySelectorAll('.timeline-item').forEach((item) => {
      item.addEventListener('click', () => openEditSheet(item.dataset.id));
    });
  }

  function renderTimelineItem(r) {
    let icon = '📝';
    let title = '';
    let detail = '';
    let timeStr = formatTimeHM(r.timestamp);

    if (r.type === 'feed') {
      icon = '🍼';
      if (r.mode === 'nursing') {
        const lMin = Math.round((r.leftSec || 0) / 60);
        const rMin = Math.round((r.rightSec || 0) / 60);
        const totalMin = Math.max(1, Math.round(((r.leftSec || 0) + (r.rightSec || 0)) / 60));
        title = `母乳亲喂 · ${totalMin} 分钟`;
        const parts = [];
        if (r.leftSec > 0) parts.push(`左 ${lMin || '<1'}分`);
        if (r.rightSec > 0) parts.push(`右 ${rMin || '<1'}分`);
        if (r.lastSide) parts.push(`结束于${r.lastSide === 'left' ? '左侧' : '右侧'}`);
        detail = parts.join(' · ');
      } else {
        const label = r.milkType === 'breast_bottle' ? '母乳瓶喂' : '配方奶';
        title = `${label} · ${r.amountMl} ml`;
      }
    } else if (r.type === 'diaper') {
      icon = '🧷';
      const typeMap = { pee: '小便（嘘嘘）', poop: '大便（便便）', both: '小便 + 大便' };
      title = typeMap[r.diaperType] || '大小便';
      const parts = [];
      if (r.diaperType !== 'poop' && r.peeVolume) {
        parts.push(`尿量：${r.peeVolume}`);
      }
      if (r.diaperType !== 'pee') {
        const colorObj = POOP_COLORS.find((c) => c.id === r.poopColor);
        if (colorObj) {
          parts.push(`<span><i class="color-dot" style="background:${colorObj.hex}"></i> ${colorObj.label}</span>`);
        }
        if (r.poopTexture) parts.push(r.poopTexture);
      }
      detail = parts.join(' · ');
    } else if (r.type === 'sleep') {
      icon = '🌙';
      const mins = r.endTime
        ? Math.max(1, Math.round((r.endTime - r.timestamp) / 60000))
        : (r.durationMin || 0);
      title = `睡眠 · ${formatDurationCN(mins)}`;
      if (r.endTime) {
        timeStr = `${formatTimeHM(r.timestamp)} - ${formatTimeHM(r.endTime)}`;
      }
    } else if (r.type === 'supp') {
      icon = '☀️';
      title = `补剂打卡 · ${escapeHtml(r.suppName)}`;
      detail = '已完成';
    }

    if (r.note) {
      detail = detail ? `${detail} · 备注：${escapeHtml(r.note)}` : `备注：${escapeHtml(r.note)}`;
    }

    return `
      <div class="timeline-item" data-id="${r.id}">
        <div class="timeline-icon ${r.type}">${icon}</div>
        <div class="timeline-body">
          <div class="timeline-top">
            <div class="timeline-title">${title}</div>
            <div class="timeline-time">${timeStr}</div>
          </div>
          ${detail ? `<div class="timeline-detail">${detail}</div>` : ''}
        </div>
      </div>
    `;
  }

  function toggleSupplementCheckin(suppId) {
    const supp = state.supplements.find((s) => s.id === suppId);
    if (!supp) return;
    const dayStart = parseDateKey(selectedDateKey).getTime();
    const dayEnd = dayStart + 86400000;
    const existingIdx = state.records.findIndex(
      (r) => r.type === 'supp' && r.suppId === suppId && r.timestamp >= dayStart && r.timestamp < dayEnd
    );
    if (existingIdx >= 0) {
      const [removed] = state.records.splice(existingIdx, 1);
      saveState();
      syncRecordDelete(removed.id);
      renderAll();
      showToast(`已取消「${supp.name}」打卡`);
    } else {
      const now = new Date();
      let ts = now.getTime();
      if (selectedDateKey !== toDateKey(now)) {
        const d = parseDateKey(selectedDateKey);
        d.setHours(10, 0, 0, 0);
        ts = d.getTime();
      }
      const newRec = {
        id: uid(),
        type: 'supp',
        suppId: supp.id,
        suppName: supp.name,
        timestamp: ts
      };
      state.records.push(newRec);
      saveState();
      syncRecordUpsert(newRec);
      renderAll();
      showToast(`✅ 已打卡「${supp.name}」`);
    }
  }

  // ---------- Instant One-Tap Logging & Undo ----------
  function instantLogFeed() {
    const ml = getLastBottleAmount();
    const latestBottle = state.records
      .filter((r) => r.type === 'feed' && r.mode === 'bottle')
      .sort((a, b) => b.timestamp - a.timestamp)[0];
    const milkType = latestBottle ? latestBottle.milkType : 'formula';
    const now = Date.now();
    const newRec = {
      id: uid(),
      type: 'feed',
      mode: 'bottle',
      milkType,
      amountMl: ml,
      timestamp: now,
      note: ''
    };
    state.records.push(newRec);
    selectedDateKey = toDateKey(now);
    saveState();
    syncRecordUpsert(newRec);
    renderAll();
    showToast(`🍼 已速记 ${ml} ml（点错可撤销）`);
  }

  function instantLogPoop() {
    const now = Date.now();
    const newRec = {
      id: uid(),
      type: 'diaper',
      diaperType: 'poop',
      peeVolume: null,
      poopColor: 'golden',
      poopTexture: '糊状',
      timestamp: now,
      note: ''
    };
    state.records.push(newRec);
    selectedDateKey = toDateKey(now);
    saveState();
    syncRecordUpsert(newRec);
    renderAll();
    showToast('💩 已速记大便（点击明细可改颜色性状）');
  }

  function undoLastRecord() {
    if (!state.records.length) {
      showToast('没有可撤销的记录');
      return;
    }
    const removed = state.records.pop();
    saveState();
    syncRecordDelete(removed.id);
    renderAll();
    const typeName = { feed: '喂养', diaper: '大小便', sleep: '睡眠', supp: '补剂' }[removed.type] || '记录';
    showToast(`已撤销最近一条${typeName}记录`);
  }

  // ---------- Photo Upload & Compression ----------
  function handlePhotoFile(file) {
    if (!file) return;
    if (state.photos.length >= 5) {
      showToast('最多保存 5 张照片，可在设置中删除旧照片');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 640;
        let w = img.width;
        let h = img.height;
        if (w > maxSide || h > maxSide) {
          if (w >= h) {
            h = Math.round((h * maxSide) / w);
            w = maxSide;
          } else {
            w = Math.round((w * maxSide) / h);
            h = maxSide;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.78);
        state.photos.push(dataUrl);
        state.activePhotoIndex = state.photos.length - 1;
        saveState();
        renderPhotoCard();
        if (activeTab === 'settings') renderSettings();
        showToast('已添加宝宝照片');
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  // ---------- Render Stats Tab ----------
  function buildDoctorSummaryText(dateKey) {
    const stats = getDayStats(dateKey);
    const name = state.profile.name || '宝宝';
    let agePart = '';
    if (state.profile.birthDate) {
      const birth = parseDateKey(state.profile.birthDate);
      const target = parseDateKey(dateKey);
      const diff = Math.floor((target - birth) / 86400000);
      if (diff >= 0) agePart = `（出生第 ${diff + 1} 天）`;
    }

    const feedParts = [];
    if (stats.bottleCount > 0) feedParts.push(`瓶喂 ${stats.bottleCount} 次共 ${stats.milkMl} ml`);
    if (stats.nursingCount > 0) feedParts.push(`亲喂 ${stats.nursingCount} 次共 ${stats.nursingMin} 分钟`);
    const feedStr = feedParts.length ? feedParts.join('，') : '暂无记录';

    const poopDetail = stats.poopNotes.length ? `（${stats.poopNotes.slice(0, 4).join('、')}）` : '';
    const suppDoneNames = state.supplements
      .filter((s) => s.enabled && stats.suppDoneIds.has(s.id))
      .map((s) => s.name);

    return [
      `【${name}${agePart} · ${dateKey} 记录汇总】`,
      `• 喂养：共 ${stats.feedCount} 次（${feedStr}）`,
      `• 大小便：小便 ${stats.peeCount} 次，大便 ${stats.poopCount} 次${poopDetail}`,
      `• 睡眠：共 ${formatDurationCN(stats.sleepMin)}（${stats.sleepCount} 段）`,
      `• 补剂：${suppDoneNames.length ? suppDoneNames.join('、') + ' 已服' : '未打卡'}`
    ].join('\n');
  }

  function renderStats() {
    const targetKey = selectedDateKey;
    document.getElementById('doctor-summary-date').textContent = `${targetKey} 数据自动汇总`;
    document.getElementById('doctor-summary-box').textContent = buildDoctorSummaryText(targetKey);

    // 24h Rhythm Swimlanes
    const dayStart = parseDateKey(targetKey).getTime();
    const dayEnd = dayStart + 86400000;
    const dayRecords = getDayRecords(targetKey);
    const rhythmEl = document.getElementById('rhythm-bar');
    const rhythmDateLabel = document.getElementById('rhythm-date-label');
    if (rhythmDateLabel) {
      rhythmDateLabel.textContent = targetKey === toDateKey(new Date()) ? '今日（浅蓝底为夜间）' : targetKey;
    }

    const gridLines = [25, 50, 75]
      .map((p) => `<span class="rhythm-grid-line" style="left:${p}%"></span>`)
      .join('');

    const sleepBlocks = [];
    const feedPins = [];
    const diaperPins = [];
    let nightSleepMin = 0;
    let daySleepMin = 0;
    let nightFeedCount = 0;

    const dawnTs = dayStart + 6 * 3600000;
    const duskTs = dayStart + 20 * 3600000;

    const overlapMin = (s, e, ws, we) => {
      const a = Math.max(s, ws);
      const b = Math.min(e, we);
      return b > a ? (b - a) / 60000 : 0;
    };

    for (const r of dayRecords) {
      if (r.type === 'sleep') {
        const s = Math.max(dayStart, r.timestamp);
        const e = Math.min(dayEnd, r.endTime || r.timestamp + (r.durationMin || 0) * 60000);
        if (e > s) {
          const leftPct = ((s - dayStart) / 86400000) * 100;
          const widthPct = Math.max(1.2, ((e - s) / 86400000) * 100);
          const hrs = ((e - s) / 3600000).toFixed(1);
          const label = widthPct >= 9 ? `${hrs}h` : '';
          sleepBlocks.push(
            `<div class="rhythm-sleep-block" style="left:${leftPct.toFixed(2)}%;width:${widthPct.toFixed(2)}%" title="${formatTimeHM(s)}-${formatTimeHM(e)} (${hrs}h)">${label}</div>`
          );
          nightSleepMin += overlapMin(s, e, dayStart, dawnTs) + overlapMin(s, e, duskTs, dayEnd);
          daySleepMin += overlapMin(s, e, dawnTs, duskTs);
        }
      } else if (r.type === 'feed') {
        const pct = ((r.timestamp - dayStart) / 86400000) * 100;
        feedPins.push(`<div class="rhythm-feed-pin" style="left:${pct.toFixed(2)}%" title="${formatTimeHM(r.timestamp)} 喂养"></div>`);
        if (r.timestamp < dawnTs || r.timestamp >= duskTs) nightFeedCount += 1;
      } else if (r.type === 'diaper') {
        const pct = ((r.timestamp - dayStart) / 86400000) * 100;
        const cls = r.diaperType === 'poop' ? 'poop' : r.diaperType === 'both' ? 'both' : 'pee';
        diaperPins.push(`<div class="rhythm-diaper-pin ${cls}" style="left:${pct.toFixed(2)}%" title="${formatTimeHM(r.timestamp)} 大小便"></div>`);
      }
    }

    rhythmEl.innerHTML = `
      <div class="rhythm-row">
        <div class="rhythm-row-label">🌙 睡眠</div>
        <div class="rhythm-track">${gridLines}${sleepBlocks.join('')}</div>
      </div>
      <div class="rhythm-row">
        <div class="rhythm-row-label">🍼 喂养</div>
        <div class="rhythm-track">${gridLines}${feedPins.join('')}</div>
      </div>
      <div class="rhythm-row">
        <div class="rhythm-row-label">🧷 尿便</div>
        <div class="rhythm-track">${gridLines}${diaperPins.join('')}</div>
      </div>
      <div class="rhythm-axis-row">
        <div class="rhythm-row-label"></div>
        <div class="rhythm-axis">
          <span>00时</span>
          <span>06时</span>
          <span>12时</span>
          <span>18时</span>
          <span>24时</span>
        </div>
      </div>
    `;

    document.getElementById('rhythm-split-summary').innerHTML = `
      <span>夜间睡 <strong>${formatDurationShort(nightSleepMin)}</strong></span>
      <span>白天小睡 <strong>${formatDurationShort(daySleepMin)}</strong></span>
      <span>夜奶 <strong>${nightFeedCount} 次</strong></span>
    `;

    // 7-day data
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const k = shiftDateKey(targetKey, -i);
      const d = parseDateKey(k);
      const s = getDayStats(k);
      days.push({
        key: k,
        label: `${d.getMonth() + 1}/${d.getDate()}`,
        milkMl: s.milkMl,
        pee: s.peeCount,
        poop: s.poopCount,
        sleepHours: Number((s.sleepMin / 60).toFixed(1))
      });
    }

    const maxMilk = Math.max(100, ...days.map((d) => d.milkMl));
    const milkActiveDays = days.filter((d) => d.milkMl > 0);
    const avgMilk = milkActiveDays.length
      ? Math.round(milkActiveDays.reduce((a, b) => a + b.milkMl, 0) / milkActiveDays.length)
      : 0;
    document.getElementById('avg-milk-label').textContent = milkActiveDays.length
      ? `日均 ${avgMilk} ml（按 ${milkActiveDays.length} 天）`
      : '日均 0 ml';
    document.getElementById('chart-milk').innerHTML = days.map((d) => {
      const hPct = Math.round((d.milkMl / maxMilk) * 100);
      return `
        <div class="bar-col">
          <div class="bar-val">${d.milkMl || ''}</div>
          <div class="bar-track"><div class="bar-fill milk" style="height:${Math.max(4, hPct)}%"></div></div>
          <div class="bar-label">${d.label}</div>
        </div>
      `;
    }).join('');

    const maxDiaper = Math.max(6, ...days.map((d) => Math.max(d.pee, d.poop)));
    document.getElementById('chart-diaper').innerHTML = days.map((d) => {
      const peeH = Math.round((d.pee / maxDiaper) * 100);
      const poopH = Math.round((d.poop / maxDiaper) * 100);
      return `
        <div class="bar-col">
          <div class="bar-val">${d.pee}/${d.poop}</div>
          <div class="bar-track">
            <div class="bar-fill pee" style="height:${d.pee ? Math.max(8, peeH) : 3}%"></div>
            <div class="bar-fill poop" style="height:${d.poop ? Math.max(8, poopH) : 3}%"></div>
          </div>
          <div class="bar-label">${d.label}</div>
        </div>
      `;
    }).join('');

    const maxSleep = Math.max(12, ...days.map((d) => d.sleepHours));
    const sleepActiveDays = days.filter((d) => d.sleepHours > 0);
    const avgSleep = sleepActiveDays.length
      ? (sleepActiveDays.reduce((a, b) => a + b.sleepHours, 0) / sleepActiveDays.length).toFixed(1)
      : '0';
    document.getElementById('avg-sleep-label').textContent = sleepActiveDays.length
      ? `日均 ${avgSleep}h（按 ${sleepActiveDays.length} 天）`
      : '日均 0h';
    document.getElementById('chart-sleep').innerHTML = days.map((d) => {
      const hPct = Math.round((d.sleepHours / maxSleep) * 100);
      return `
        <div class="bar-col">
          <div class="bar-val">${d.sleepHours || ''}</div>
          <div class="bar-track"><div class="bar-fill sleep" style="height:${Math.max(4, hPct)}%"></div></div>
          <div class="bar-label">${d.label}</div>
        </div>
      `;
    }).join('');
  }

  // ---------- Render Weekly Growth Guide Tab ----------
  function getBabyCurrentStageId() {
    if (!state.profile.birthDate) return 'w1';
    const birth = parseDateKey(state.profile.birthDate);
    const today = parseDateKey(toDateKey(new Date()));
    const ageDays = Math.max(1, Math.floor((today - birth) / 86400000) + 1);
    const found = WEEKLY_GUIDES.find((g) => ageDays >= g.minDay && ageDays <= g.maxDay);
    if (found) return found.id;
    return ageDays > 120 ? WEEKLY_GUIDES[WEEKLY_GUIDES.length - 1].id : 'w1';
  }

  function renderGuide() {
    const currentId = getBabyCurrentStageId();
    if (!selectedGuideId) selectedGuideId = currentId;
    const stage = WEEKLY_GUIDES.find((g) => g.id === selectedGuideId) || WEEKLY_GUIDES[0];
    const isCurrent = stage.id === currentId;

    document.getElementById('guide-stage-title').textContent = stage.title;
    document.getElementById('guide-stage-subtitle').textContent = stage.subtitle;
    const badge = document.getElementById('guide-current-badge');
    if (state.profile.birthDate && isCurrent) {
      badge.textContent = `${state.profile.name || '小野'}当前周龄`;
      badge.classList.remove('hidden');
    } else if (!state.profile.birthDate && stage.id === 'w1') {
      badge.textContent = '设置生日自动匹配';
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }

    const selEl = document.getElementById('week-selector');
    selEl.innerHTML = WEEKLY_GUIDES.map((g) => {
      const activeCls = g.id === stage.id ? 'active' : '';
      const nowCls = state.profile.birthDate && g.id === currentId ? 'is-now' : '';
      return `<button class="week-pill ${activeCls} ${nowCls}" data-guide-id="${g.id}" type="button">${g.shortLabel}${nowCls ? ' · 当前' : ''}</button>`;
    }).join('');
    selEl.querySelectorAll('.week-pill').forEach((btn) => {
      btn.onclick = () => {
        selectedGuideId = btn.dataset.guideId;
        renderGuide();
      };
    });

    const todayStats = getDayStats(toDateKey(new Date()));
    const compareHtml = isCurrent && todayStats.records.length > 0
      ? `<div class="guide-compare-bar">📌 今日实测：喂养 ${todayStats.feedCount} 次（瓶喂 ${todayStats.milkMl} ml${todayStats.nursingMin ? ` + 亲喂 ${todayStats.nursingMin} 分` : ''}）· ${todayStats.peeCount} 尿 ${todayStats.poopCount} 便 · 睡 ${formatDurationShort(todayStats.sleepMin)}</div>`
      : '';

    const dailyHtml = stage.dailyMilestones && stage.dailyMilestones.length
      ? `
        <div class="card">
          <div class="guide-card-head">
            <h3 class="guide-card-title">📅 逐日变化速览</h3>
            <span class="muted-text">每天变化快</span>
          </div>
          <div class="guide-daily-list">
            ${stage.dailyMilestones.map((item) => `
              <div class="guide-daily-item">
                <div class="guide-daily-day">${item.day}</div>
                <div class="guide-daily-desc">${item.desc}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `
      : '';

    const vaccineHtml = stage.vaccines && stage.vaccines.length
      ? `
        <div class="card guide-vaccine-card">
          <div class="guide-card-head">
            <h3 class="guide-card-title">💉 疫苗接种与体检事项</h3>
          </div>
          <ul class="guide-list">
            ${stage.vaccines.map((t) => `<li>${t}</li>`).join('')}
          </ul>
        </div>
      `
      : '';

    document.getElementById('guide-content').innerHTML = `
      ${dailyHtml}
      ${vaccineHtml}
      <div class="card">
        <div class="guide-card-head">
          <h3 class="guide-card-title">🍼 喂养参考</h3>
          <span class="muted-text">${stage.feed.frequency}</span>
        </div>
        ${compareHtml}
        <div class="guide-metric-row">
          <div class="guide-metric-box">
            <div class="guide-metric-label">单顿参考奶量</div>
            <div class="guide-metric-val">${stage.feed.perFeed}</div>
          </div>
          <div class="guide-metric-box">
            <div class="guide-metric-label">全天总奶量参考</div>
            <div class="guide-metric-val">${stage.feed.dailyTotal}</div>
          </div>
        </div>
        <ul class="guide-list">
          ${stage.feed.tips.map((t) => `<li>${t}</li>`).join('')}
        </ul>
      </div>

      <div class="card">
        <div class="guide-card-head">
          <h3 class="guide-card-title">🧷 大小便规律</h3>
        </div>
        <div class="guide-metric-row">
          <div class="guide-metric-box">
            <div class="guide-metric-label">小便参考</div>
            <div class="guide-metric-val">${stage.diaper.pee}</div>
          </div>
          <div class="guide-metric-box">
            <div class="guide-metric-label">大便参考</div>
            <div class="guide-metric-val">${stage.diaper.poop}</div>
          </div>
        </div>
        <ul class="guide-list">
          ${stage.diaper.tips.map((t) => `<li>${t}</li>`).join('')}
        </ul>
      </div>

      <div class="card">
        <div class="guide-card-head">
          <h3 class="guide-card-title">🌙 睡眠与作息</h3>
        </div>
        <div class="guide-metric-row">
          <div class="guide-metric-box">
            <div class="guide-metric-label">每日总睡眠</div>
            <div class="guide-metric-val">${stage.sleep.total}</div>
          </div>
          <div class="guide-metric-box">
            <div class="guide-metric-label">单次清醒窗口</div>
            <div class="guide-metric-val">${stage.sleep.awake}</div>
          </div>
        </div>
        <ul class="guide-list">
          ${stage.sleep.tips.map((t) => `<li>${t}</li>`).join('')}
        </ul>
      </div>

      <div class="card">
        <div class="guide-card-head">
          <h3 class="guide-card-title">👀 本周重点关注与发育</h3>
        </div>
        <ul class="guide-list">
          ${stage.focus.map((t) => `<li>${t}</li>`).join('')}
        </ul>
      </div>

      <div class="card guide-warn-card">
        <div class="guide-card-head">
          <h3 class="guide-card-title">⚠️ 出现以下情况建议及时就医</h3>
        </div>
        <ul class="guide-list">
          ${stage.alerts.map((t) => `<li>${t}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  // ---------- Render Settings Tab ----------
  function renderSettings() {
    document.getElementById('input-baby-name').value = state.profile.name || '';
    document.getElementById('input-baby-birth').value = state.profile.birthDate || '';
    document.getElementById('input-feed-interval').value = String(state.profile.feedIntervalHours || 3);

    const avatarRow = document.getElementById('avatar-picker-row');
    if (avatarRow) {
      const currentAvatar = state.profile.avatar || 'mole';
      const customThumb = state.profile.customAvatar
        ? `<img src="${state.profile.customAvatar}" alt="自定义头像" class="avatar-custom-thumb" />`
        : `<span style="font-size:26px;line-height:44px;">📷</span>`;
      avatarRow.innerHTML = BABY_AVATARS.map((a) => `
        <button class="avatar-pick-btn ${a.id === currentAvatar ? 'active' : ''}" data-pick-avatar="${a.id}" type="button">
          ${a.svg}
          <span>${a.label}</span>
        </button>
      `).join('') + `
        <button class="avatar-pick-btn ${currentAvatar === 'custom' ? 'active' : ''}" id="btn-upload-custom-avatar" type="button">
          ${customThumb}
          <span>自定义</span>
        </button>
      `;
      avatarRow.querySelectorAll('[data-pick-avatar]').forEach((btn) => {
        btn.onclick = () => {
          state.profile.avatar = btn.dataset.pickAvatar;
          saveState();
          syncProfileToCloud();
          renderHeader();
          renderSettings();
          showToast('已更换宝宝头像');
        };
      });
      const uploadAvatarBtn = document.getElementById('btn-upload-custom-avatar');
      if (uploadAvatarBtn) {
        uploadAvatarBtn.onclick = () => {
          document.getElementById('file-upload-avatar').click();
        };
      }
    }

    // Photo thumbs
    const thumbsEl = document.getElementById('settings-photo-thumbs');
    if (!state.photos.length) {
      thumbsEl.innerHTML = `<span class="muted-text">暂未上传照片</span>`;
    } else {
      thumbsEl.innerHTML = state.photos.map((src, idx) => `
        <div class="photo-thumb-item">
          <img src="${src}" alt="宝宝照片 ${idx + 1}" />
          <button class="photo-thumb-del" data-del-photo="${idx}" type="button" aria-label="删除照片">✕</button>
        </div>
      `).join('');
      thumbsEl.querySelectorAll('[data-del-photo]').forEach((btn) => {
        btn.onclick = () => {
          const idx = Number(btn.dataset.delPhoto);
          state.photos.splice(idx, 1);
          if (state.activePhotoIndex >= state.photos.length) state.activePhotoIndex = 0;
          saveState();
          renderSettings();
          renderPhotoCard();
          showToast('已删除照片');
        };
      });
    }

    const listEl = document.getElementById('supp-settings-list');
    listEl.innerHTML = state.supplements.map((s) => `
      <div class="supp-setting-row">
        <label class="supp-setting-left">
          <input type="checkbox" data-toggle-supp="${escapeHtml(s.id)}" ${s.enabled ? 'checked' : ''} />
          <span>${escapeHtml(s.name)}</span>
        </label>
        ${s.id !== 'vd3' && s.id !== 'ad'
          ? `<button class="btn-secondary btn-sm" data-del-supp="${escapeHtml(s.id)}" type="button">删除</button>`
          : '<span class="muted-text">常用</span>'}
      </div>
    `).join('');

    listEl.querySelectorAll('[data-toggle-supp]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const item = state.supplements.find((x) => x.id === cb.dataset.toggleSupp);
        if (item) {
          item.enabled = cb.checked;
          saveState();
          syncProfileToCloud();
          renderToday();
        }
      });
    });

    listEl.querySelectorAll('[data-del-supp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.supplements = state.supplements.filter((x) => x.id !== btn.dataset.delSupp);
        saveState();
        syncProfileToCloud();
        renderSettings();
        renderToday();
      });
    });
  }

  function renderAll() {
    applyTheme();
    renderSyncUI();
    renderHeader();
    renderLiveBanner();
    renderToday();
    if (activeTab === 'stats') renderStats();
    if (activeTab === 'guide') renderGuide();
    if (activeTab === 'settings') renderSettings();
  }

  // ---------- Bottom Sheet System ----------
  function openSheet(type, title, html) {
    currentSheetType = type;
    document.getElementById('sheet-title').textContent = title;
    document.getElementById('sheet-body').innerHTML = html;
    document.getElementById('sheet-overlay').classList.remove('hidden');
  }

  function closeSheet() {
    currentSheetType = null;
    document.getElementById('sheet-overlay').classList.add('hidden');
  }

  // 1. Feeding Sheet
  function openFeedSheet() {
    const initialMode = state.timers.nursing ? 'nursing' : 'bottle';
    let bottleType = 'formula';
    let amountMl = getLastBottleAmount();
    const latestBottle = state.records
      .filter((r) => r.type === 'feed' && r.mode === 'bottle')
      .sort((a, b) => b.timestamp - a.timestamp)[0];
    if (latestBottle) bottleType = latestBottle.milkType || 'formula';

    const html = `
      <div class="segmented" id="feed-mode-seg">
        <button class="seg-btn ${initialMode === 'bottle' ? 'active' : ''}" data-mode="bottle" type="button">🍼 瓶喂奶量</button>
        <button class="seg-btn ${initialMode === 'nursing' ? 'active' : ''}" data-mode="nursing" type="button">🤱 亲喂计时</button>
      </div>

      <div id="panel-bottle" class="${initialMode === 'bottle' ? '' : 'hidden'}">
        <div class="segmented" id="bottle-type-seg">
          <button class="seg-btn ${bottleType === 'formula' ? 'active' : ''}" data-btype="formula" type="button">配方奶</button>
          <button class="seg-btn ${bottleType === 'breast_bottle' ? 'active' : ''}" data-btype="breast_bottle" type="button">母乳瓶喂</button>
        </div>

        <div class="amount-display">
          <button class="step-btn" id="btn-ml-minus" type="button">−</button>
          <div class="amount-num"><span id="bottle-ml-val">${amountMl}</span> <small style="font-size:15px">ml</small></div>
          <button class="step-btn" id="btn-ml-plus" type="button">+</button>
        </div>

        <div class="preset-row" id="ml-presets">
          ${[30, 50, 60, 80, 90, 120, 150].map((v) =>
            `<button class="preset-btn ${v === amountMl ? 'active' : ''}" data-ml="${v}" type="button">${v}ml</button>`
          ).join('')}
        </div>

        <div class="form-group">
          <label class="form-label">喂养时间</label>
          <input class="form-input" id="bottle-time" type="time" value="${formatTimeHM(Date.now())}" />
        </div>
        <div class="form-group">
          <label class="form-label">备注（可选，如吐奶、呛奶）</label>
          <input class="form-input" id="bottle-note" type="text" placeholder="选填" maxlength="50" />
        </div>
        <button class="btn-primary btn-full" id="btn-save-bottle" type="button">保存瓶喂记录</button>
      </div>

      <div id="panel-nursing" class="${initialMode === 'nursing' ? '' : 'hidden'}">
        <div class="nursing-grid">
          <button class="side-timer-btn" id="btn-side-left" type="button">
            <div class="side-timer-label">左侧</div>
            <div class="side-timer-clock" id="clock-left">00:00</div>
            <div class="side-timer-hint" id="hint-left">点击开始</div>
          </button>
          <button class="side-timer-btn" id="btn-side-right" type="button">
            <div class="side-timer-label">右侧</div>
            <div class="side-timer-clock" id="clock-right">00:00</div>
            <div class="side-timer-hint" id="hint-right">点击开始</div>
          </button>
        </div>

        <div class="form-group">
          <label class="form-label">备注（可选）</label>
          <input class="form-input" id="nursing-note" type="text" placeholder="选填，如含乳良好" maxlength="50" />
        </div>

        <div class="sheet-actions">
          <button class="btn-secondary" id="btn-reset-nursing" type="button">重置</button>
          <button class="btn-primary" id="btn-save-nursing" type="button">结束并保存</button>
        </div>

        <div class="danger-zone">
          <div class="form-label">或者直接补记亲喂时长（分钟）</div>
          <div class="inline-add-row">
            <input class="form-input" id="manual-left-min" type="number" min="0" max="120" placeholder="左(分)" />
            <input class="form-input" id="manual-right-min" type="number" min="0" max="120" placeholder="右(分)" />
            <button class="btn-secondary" id="btn-save-manual-nursing" type="button">补记</button>
          </div>
        </div>
      </div>
    `;

    openSheet('feed', '记录喂养', html);

    document.querySelectorAll('#feed-mode-seg .seg-btn').forEach((btn) => {
      btn.onclick = () => {
        const mode = btn.dataset.mode;
        document.querySelectorAll('#feed-mode-seg .seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
        document.getElementById('panel-bottle').classList.toggle('hidden', mode !== 'bottle');
        document.getElementById('panel-nursing').classList.toggle('hidden', mode !== 'nursing');
      };
    });

    const updateMl = (val) => {
      amountMl = Math.max(5, Math.min(400, val));
      document.getElementById('bottle-ml-val').textContent = amountMl;
      document.querySelectorAll('#ml-presets .preset-btn').forEach((b) => {
        b.classList.toggle('active', Number(b.dataset.ml) === amountMl);
      });
    };

    document.querySelectorAll('#bottle-type-seg .seg-btn').forEach((btn) => {
      btn.onclick = () => {
        bottleType = btn.dataset.btype;
        document.querySelectorAll('#bottle-type-seg .seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
      };
    });
    document.getElementById('btn-ml-minus').onclick = () => updateMl(amountMl - 5);
    document.getElementById('btn-ml-plus').onclick = () => updateMl(amountMl + 5);
    document.querySelectorAll('#ml-presets .preset-btn').forEach((b) => {
      b.onclick = () => updateMl(Number(b.dataset.ml));
    });

    document.getElementById('btn-save-bottle').onclick = () => {
      const tsVal = document.getElementById('bottle-time').value;
      const ts = combineDateKeyAndTime(selectedDateKey, tsVal);
      const note = document.getElementById('bottle-note').value.trim();
      const newRec = {
        id: uid(),
        type: 'feed',
        mode: 'bottle',
        milkType: bottleType,
        amountMl,
        timestamp: ts,
        note
      };
      state.records.push(newRec);
      saveState();
      syncRecordUpsert(newRec);
      closeSheet();
      renderAll();
      showToast(`已记录 ${amountMl} ml`);
    };

    document.getElementById('btn-side-left').onclick = () => toggleNursingSide('left');
    document.getElementById('btn-side-right').onclick = () => toggleNursingSide('right');
    document.getElementById('btn-reset-nursing').onclick = () => cancelNursingTimer();
    document.getElementById('btn-save-nursing').onclick = () => {
      const note = document.getElementById('nursing-note').value.trim();
      finishNursingTimer(note);
    };
    document.getElementById('btn-save-manual-nursing').onclick = () => {
      const lMin = Math.max(0, Number(document.getElementById('manual-left-min').value || 0));
      const rMin = Math.max(0, Number(document.getElementById('manual-right-min').value || 0));
      if (lMin + rMin <= 0) {
        showToast('请输入左侧或右侧分钟数');
        return;
      }
      const note = document.getElementById('nursing-note').value.trim();
      const now = Date.now();
      const newRec = {
        id: uid(),
        type: 'feed',
        mode: 'nursing',
        timestamp: now - (lMin + rMin) * 60000,
        endTime: now,
        leftSec: lMin * 60,
        rightSec: rMin * 60,
        lastSide: rMin >= lMin ? 'right' : 'left',
        note
      };
      state.records.push(newRec);
      selectedDateKey = toDateKey(now);
      saveState();
      syncRecordUpsert(newRec);
      closeSheet();
      renderAll();
      showToast(`已补记亲喂 ${lMin + rMin} 分钟`);
    };

    updateNursingSheetUI();
  }

  function updateNursingSheetUI() {
    const leftBtn = document.getElementById('btn-side-left');
    const rightBtn = document.getElementById('btn-side-right');
    if (!leftBtn || !rightBtn) return;

    const n = state.timers.nursing;
    const { left, right } = getNursingSeconds(n);
    document.getElementById('clock-left').textContent = formatDurationSec(left);
    document.getElementById('clock-right').textContent = formatDurationSec(right);

    const isLeft = n && n.activeSide === 'left';
    const isRight = n && n.activeSide === 'right';
    leftBtn.classList.toggle('running', Boolean(isLeft));
    rightBtn.classList.toggle('running', Boolean(isRight));
    document.getElementById('hint-left').textContent = isLeft ? '计时中 · 点此暂停' : '点击开始';
    document.getElementById('hint-right').textContent = isRight ? '计时中 · 点此暂停' : '点击开始';
  }

  // 2. Diaper Sheet
  function openDiaperSheet() {
    let diaperType = 'pee';
    let peeVolume = '中';
    let poopColor = 'golden';
    let poopTexture = '糊状';

    const html = `
      <div class="segmented cols-3" id="diaper-type-seg">
        <button class="seg-btn active" data-dtype="pee" type="button">💧 嘘嘘</button>
        <button class="seg-btn" data-dtype="poop" type="button">💩 便便</button>
        <button class="seg-btn" data-dtype="both" type="button">💧+💩</button>
      </div>

      <div id="pee-section">
        <div class="form-label">尿量</div>
        <div class="option-pills" id="pee-vol-pills">
          ${PEE_VOLUMES.map((v) =>
            `<button class="option-pill ${v === peeVolume ? 'active' : ''}" data-vol="${v}" type="button">${v}</button>`
          ).join('')}
        </div>
      </div>

      <div id="poop-section" class="hidden">
        <div class="form-label">便便颜色</div>
        <div class="swatch-grid" id="poop-color-grid">
          ${POOP_COLORS.map((c) => `
            <button class="swatch-btn ${c.id === poopColor ? 'active' : ''}" data-color="${c.id}" type="button">
              <span class="swatch-circle" style="background:${c.hex}"></span>
              <span>${c.label}</span>
            </button>
          `).join('')}
        </div>
        <div class="alert-box hidden" id="poop-warn-box">
          ⚠️ 灰白陶土色或带血便便属于需要警惕的信号，建议立刻拍照留存并及时咨询儿科医生。
        </div>

        <div class="form-label">便便性状</div>
        <div class="option-pills" id="poop-tex-pills">
          ${POOP_TEXTURES.map((t) =>
            `<button class="option-pill ${t === poopTexture ? 'active' : ''}" data-tex="${t}" type="button">${t}</button>`
          ).join('')}
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">换尿布时间</label>
        <input class="form-input" id="diaper-time" type="time" value="${formatTimeHM(Date.now())}" />
      </div>
      <div class="form-group">
        <label class="form-label">备注（可选，如红屁屁）</label>
        <input class="form-input" id="diaper-note" type="text" placeholder="选填" maxlength="50" />
      </div>
      <button class="btn-primary btn-full" id="btn-save-diaper" type="button">保存大小便记录</button>
    `;

    openSheet('diaper', '记录大小便', html);

    const refreshSections = () => {
      document.getElementById('pee-section').classList.toggle('hidden', diaperType === 'poop');
      document.getElementById('poop-section').classList.toggle('hidden', diaperType === 'pee');
      const colorObj = POOP_COLORS.find((c) => c.id === poopColor);
      document.getElementById('poop-warn-box').classList.toggle('hidden', !(diaperType !== 'pee' && colorObj && colorObj.warn));
    };

    document.querySelectorAll('#diaper-type-seg .seg-btn').forEach((b) => {
      b.onclick = () => {
        diaperType = b.dataset.dtype;
        document.querySelectorAll('#diaper-type-seg .seg-btn').forEach((x) => x.classList.toggle('active', x === b));
        refreshSections();
      };
    });

    document.querySelectorAll('#pee-vol-pills .option-pill').forEach((b) => {
      b.onclick = () => {
        peeVolume = b.dataset.vol;
        document.querySelectorAll('#pee-vol-pills .option-pill').forEach((x) => x.classList.toggle('active', x === b));
      };
    });

    document.querySelectorAll('#poop-color-grid .swatch-btn').forEach((b) => {
      b.onclick = () => {
        poopColor = b.dataset.color;
        document.querySelectorAll('#poop-color-grid .swatch-btn').forEach((x) => x.classList.toggle('active', x === b));
        refreshSections();
      };
    });

    document.querySelectorAll('#poop-tex-pills .option-pill').forEach((b) => {
      b.onclick = () => {
        poopTexture = b.dataset.tex;
        document.querySelectorAll('#poop-tex-pills .option-pill').forEach((x) => x.classList.toggle('active', x === b));
      };
    });

    document.getElementById('btn-save-diaper').onclick = () => {
      const tsVal = document.getElementById('diaper-time').value;
      const ts = combineDateKeyAndTime(selectedDateKey, tsVal);
      const note = document.getElementById('diaper-note').value.trim();
      const newRec = {
        id: uid(),
        type: 'diaper',
        diaperType,
        peeVolume: diaperType === 'poop' ? null : peeVolume,
        poopColor: diaperType === 'pee' ? null : poopColor,
        poopTexture: diaperType === 'pee' ? null : poopTexture,
        timestamp: ts,
        note
      };
      state.records.push(newRec);
      saveState();
      syncRecordUpsert(newRec);
      closeSheet();
      renderAll();
      showToast('已记录大小便');
    };
  }

  // 3. Sleep Sheet
  function openSleepSheet() {
    const active = state.timers.sleep;
    const now = Date.now();
    const defaultStart = now - 60 * 60000;

    const html = active
      ? `
        <div style="text-align:center; padding: 12px 0 18px;">
          <div class="muted-text">入睡时间：${formatTimeHM(active.startTime)}</div>
          <div class="side-timer-clock" id="sleep-sheet-clock" style="font-size:34px;color:var(--sleep);margin:10px 0;">
            ${formatDurationSec(Math.floor((now - active.startTime) / 1000))}
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">备注（可选，如落地醒、睡得香）</label>
          <input class="form-input" id="sleep-active-note" type="text" placeholder="选填" maxlength="50" />
        </div>
        <div class="sheet-actions">
          <button class="btn-secondary" id="btn-cancel-sleep" type="button">取消计时</button>
          <button class="btn-primary" id="btn-end-sleep" type="button">睡醒了 · 保存</button>
        </div>
      `
      : `
        <button class="btn-primary btn-full mb-12" id="btn-start-sleep-now" type="button" style="padding:15px;">
          🌙 宝宝刚睡着 · 开始实时计时
        </button>

        <div class="danger-zone">
          <div class="form-label" style="margin-bottom:10px;">或者补记一段已完成睡眠</div>
          <div class="time-pair-grid">
            <div class="form-group">
              <label class="form-label">入睡时间</label>
              <input class="form-input" id="sleep-manual-start" type="time" value="${formatTimeHM(defaultStart)}" />
            </div>
            <div class="form-group">
              <label class="form-label">醒来时间</label>
              <input class="form-input" id="sleep-manual-end" type="time" value="${formatTimeHM(now)}" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">备注（可选）</label>
            <input class="form-input" id="sleep-manual-note" type="text" placeholder="选填" maxlength="50" />
          </div>
          <button class="btn-secondary btn-full" id="btn-save-manual-sleep" type="button">保存补记睡眠</button>
        </div>
      `;

    openSheet('sleep', active ? '睡眠计时中' : '记录睡眠', html);

    if (active) {
      document.getElementById('btn-cancel-sleep').onclick = () => cancelSleepTimer();
      document.getElementById('btn-end-sleep').onclick = () => {
        const note = document.getElementById('sleep-active-note').value.trim();
        finishSleepTimer(note);
      };
    } else {
      document.getElementById('btn-start-sleep-now').onclick = () => {
        closeSheet();
        startSleepTimer();
      };
      document.getElementById('btn-save-manual-sleep').onclick = () => {
        const sVal = document.getElementById('sleep-manual-start').value;
        const eVal = document.getElementById('sleep-manual-end').value;
        if (!sVal || !eVal || sVal === eVal) {
          showToast('请选择不同的入睡和醒来时间');
          return;
        }
        let sTs = combineDateKeyAndTime(selectedDateKey, sVal);
        const eTs = combineDateKeyAndTime(selectedDateKey, eVal);
        if (sTs >= eTs) sTs -= 86400000;
        const durationMin = Math.max(1, Math.round((eTs - sTs) / 60000));
        const note = document.getElementById('sleep-manual-note').value.trim();
        const newRec = {
          id: uid(),
          type: 'sleep',
          timestamp: sTs,
          endTime: eTs,
          durationMin,
          note
        };
        state.records.push(newRec);
        saveState();
        syncRecordUpsert(newRec);
        closeSheet();
        renderAll();
        showToast(`已记录睡眠 ${formatDurationCN(durationMin)}`);
      };
    }
  }

  // 4. Edit / Delete Record Sheet
  function openEditSheet(recordId) {
    const r = state.records.find((x) => x.id === recordId);
    if (!r) return;

    const extraFields = r.type === 'feed' && r.mode === 'bottle'
      ? `
        <div class="form-group">
          <label class="form-label">奶量 (ml)</label>
          <input class="form-input" id="edit-amount" type="number" min="5" max="400" value="${r.amountMl}" />
        </div>
      `
      : '';

    const timeFields = r.type === 'sleep' && r.endTime
      ? `
        <div class="time-pair-grid">
          <div class="form-group">
            <label class="form-label">入睡时间</label>
            <input class="form-input" id="edit-time" type="time" value="${formatTimeHM(r.timestamp)}" />
          </div>
          <div class="form-group">
            <label class="form-label">醒来时间</label>
            <input class="form-input" id="edit-end-time" type="time" value="${formatTimeHM(r.endTime)}" />
          </div>
        </div>
      `
      : `
        <div class="form-group">
          <label class="form-label">记录时间</label>
          <input class="form-input" id="edit-time" type="time" value="${formatTimeHM(r.timestamp)}" />
        </div>
      `;

    const html = `
      ${timeFields}
      ${extraFields}
      <div class="form-group">
        <label class="form-label">备注</label>
        <input class="form-input" id="edit-note" type="text" value="${escapeHtml(r.note || '')}" maxlength="60" />
      </div>
      <div class="sheet-actions">
        <button class="btn-danger-outline" id="btn-delete-record" type="button">删除记录</button>
        <button class="btn-primary" id="btn-update-record" type="button">保存修改</button>
      </div>
    `;

    openSheet('edit', '编辑记录', html);

    document.getElementById('btn-delete-record').onclick = () => {
      state.records = state.records.filter((x) => x.id !== recordId);
      saveState();
      syncRecordDelete(recordId);
      closeSheet();
      renderAll();
      showToast('已删除该条记录');
    };

    document.getElementById('btn-update-record').onclick = () => {
      const tVal = document.getElementById('edit-time').value;
      const origDateKey = toDateKey(r.endTime || r.timestamp);
      if (r.type === 'sleep' && r.endTime) {
        const eVal = document.getElementById('edit-end-time').value;
        if (!tVal || !eVal || tVal === eVal) {
          showToast('请选择不同的入睡和醒来时间');
          return;
        }
        let sTs = combineDateKeyAndTime(origDateKey, tVal);
        const eTs = combineDateKeyAndTime(origDateKey, eVal);
        if (sTs >= eTs) sTs -= 86400000;
        r.timestamp = sTs;
        r.endTime = eTs;
        r.durationMin = Math.max(1, Math.round((eTs - sTs) / 60000));
      } else if (tVal) {
        r.timestamp = combineDateKeyAndTime(toDateKey(r.timestamp), tVal);
      }
      if (r.type === 'feed' && r.mode === 'bottle') {
        const amt = Number(document.getElementById('edit-amount').value);
        if (amt > 0) r.amountMl = amt;
      }
      r.note = document.getElementById('edit-note').value.trim();
      saveState();
      syncRecordUpsert(r);
      closeSheet();
      renderAll();
      showToast('修改已保存');
    };
  }

  // ---------- Backup / Export / Demo ----------
  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportJSON() {
    const payload = {
      exportedAt: new Date().toISOString(),
      app: 'xiaonuanya_baby_log_v1',
      data: {
        profile: state.profile,
        supplements: state.supplements,
        records: state.records
      }
    };
    downloadFile(
      `小野备份_${toDateKey(new Date())}.json`,
      JSON.stringify(payload, null, 2),
      'application/json'
    );
    showToast('已导出 JSON 备份');
  }

  function exportCSV() {
    const header = ['日期', '时间', '类型', '详情', '奶量(ml)', '时长(分)', '备注'];
    const rows = [...state.records]
      .sort((a, b) => b.timestamp - a.timestamp)
      .map((r) => {
        const dateStr = toDateKey(r.timestamp);
        const timeStr = formatTimeHM(r.timestamp);
        let typeCN = '';
        let detail = '';
        let ml = '';
        let mins = '';
        if (r.type === 'feed') {
          typeCN = '喂养';
          if (r.mode === 'nursing') {
            detail = '母乳亲喂';
            mins = Math.round(((r.leftSec || 0) + (r.rightSec || 0)) / 60);
          } else {
            detail = r.milkType === 'breast_bottle' ? '母乳瓶喂' : '配方奶';
            ml = r.amountMl || '';
          }
        } else if (r.type === 'diaper') {
          typeCN = '大小便';
          const map = { pee: '小便', poop: '大便', both: '尿+便' };
          const c = POOP_COLORS.find((x) => x.id === r.poopColor);
          detail = [map[r.diaperType], r.peeVolume ? `尿量${r.peeVolume}` : '', c ? c.label : '', r.poopTexture || ''].filter(Boolean).join(' ');
        } else if (r.type === 'sleep') {
          typeCN = '睡眠';
          detail = r.endTime ? `${formatTimeHM(r.timestamp)}-${formatTimeHM(r.endTime)}` : '睡眠';
          mins = r.durationMin || '';
        } else if (r.type === 'supp') {
          typeCN = '补剂';
          detail = r.suppName || '';
        }
        return [dateStr, timeStr, typeCN, detail, ml, mins, r.note || '']
          .map((v) => `"${String(v).replace(/"/g, '""')}"`)
          .join(',');
      });

    const csv = '\uFEFF' + [header.join(','), ...rows].join('\n');
    downloadFile(`小野记录_${toDateKey(new Date())}.csv`, csv, 'text/csv;charset=utf-8;');
    showToast('已导出 CSV 表格');
  }

  function loadDemoData(silent = false) {
    const now = new Date();
    const todayKey = toDateKey(now);
    const base = parseDateKey(todayKey).getTime();
    const birth = new Date(now);
    birth.setDate(birth.getDate() - 18);
    state.profile = {
      ...state.profile,
      name: '小野',
      birthDate: toDateKey(birth),
      feedIntervalHours: 3
    };

    const at = (h, m) => base + (h * 60 + m) * 60000;
    const demoRecords = [
      { id: uid(), type: 'sleep', timestamp: at(0, 40), endTime: at(3, 30), durationMin: 170, note: '夜里睡得稳' },
      { id: uid(), type: 'sleep', timestamp: at(4, 15), endTime: at(7, 0), durationMin: 165, note: '' },
      { id: uid(), type: 'sleep', timestamp: at(8, 20), endTime: at(10, 15), durationMin: 115, note: '' },
      { id: uid(), type: 'sleep', timestamp: at(11, 30), endTime: at(13, 20), durationMin: 110, note: '' },
      { id: uid(), type: 'sleep', timestamp: at(14, 40), endTime: at(16, 30), durationMin: 110, note: '午觉香' },

      { id: uid(), type: 'feed', mode: 'bottle', milkType: 'formula', amountMl: 80, timestamp: at(0, 15), note: '夜奶' },
      { id: uid(), type: 'feed', mode: 'nursing', timestamp: at(3, 40), endTime: at(3, 58), leftSec: 600, rightSec: 480, lastSide: 'right', note: '' },
      { id: uid(), type: 'feed', mode: 'bottle', milkType: 'breast_bottle', amountMl: 90, timestamp: at(7, 15), note: '' },
      { id: uid(), type: 'feed', mode: 'bottle', milkType: 'formula', amountMl: 80, timestamp: at(10, 30), note: '' },
      { id: uid(), type: 'feed', mode: 'nursing', timestamp: at(13, 40), endTime: at(13, 58), leftSec: 540, rightSec: 540, lastSide: 'left', note: '含乳好' },
      { id: uid(), type: 'feed', mode: 'bottle', milkType: 'breast_bottle', amountMl: 90, timestamp: at(16, 45), note: '' },

      { id: uid(), type: 'diaper', diaperType: 'pee', peeVolume: '重', poopColor: null, poopTexture: null, timestamp: at(3, 35), note: '' },
      { id: uid(), type: 'diaper', diaperType: 'both', peeVolume: '中', poopColor: 'golden', poopTexture: '糊状', timestamp: at(7, 40), note: '' },
      { id: uid(), type: 'diaper', diaperType: 'pee', peeVolume: '中', poopColor: null, poopTexture: null, timestamp: at(10, 20), note: '' },
      { id: uid(), type: 'diaper', diaperType: 'pee', peeVolume: '重', poopColor: null, poopTexture: null, timestamp: at(13, 30), note: '' },
      { id: uid(), type: 'diaper', diaperType: 'both', peeVolume: '中', poopColor: 'yellow_green', poopTexture: '带奶瓣', timestamp: at(16, 35), note: '' },
      { id: uid(), type: 'diaper', diaperType: 'pee', peeVolume: '轻', poopColor: null, poopTexture: null, timestamp: at(18, 10), note: '' },

      { id: uid(), type: 'supp', suppId: 'vd3', suppName: '维生素 D3', timestamp: at(9, 30) }
    ];

    state.records = demoRecords;
    state.timers = { nursing: null, sleep: null };
    selectedDateKey = todayKey;
    saveState();
    renderAll();
    if (!silent) showToast('已载入 1 天示例数据');
  }

  // ---------- Tab Navigation ----------
  function switchTab(tab) {
    activeTab = tab;
    document.querySelectorAll('.tab-view').forEach((v) => v.classList.remove('active'));
    document.getElementById(`view-${tab}`).classList.add('active');
    document.querySelectorAll('.bottom-nav .nav-item').forEach((n) => {
      n.classList.toggle('active', n.dataset.tab === tab);
    });
    if (tab === 'stats') renderStats();
    if (tab === 'guide') renderGuide();
    if (tab === 'settings') renderSettings();
  }

  // ---------- Event Binding ----------
  function bindEvents() {
    document.getElementById('btn-theme-toggle').onclick = () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyTheme();
    };

    document.getElementById('btn-go-profile').onclick = () => switchTab('settings');

    document.querySelectorAll('.bottom-nav .nav-item').forEach((btn) => {
      btn.onclick = () => switchTab(btn.dataset.tab);
    });

    // Photo card click -> cycle photo or upload if empty
    document.getElementById('baby-photo-card').onclick = (e) => {
      if (e.target.closest('#btn-quick-upload-photo')) return;
      if (!state.photos.length) {
        document.getElementById('file-upload-photo').click();
      } else if (state.photos.length > 1) {
        state.activePhotoIndex = (state.activePhotoIndex + 1) % state.photos.length;
        saveState();
        renderPhotoCard();
      }
    };
    document.getElementById('btn-quick-upload-photo').onclick = (e) => {
      e.stopPropagation();
      document.getElementById('file-upload-photo').click();
    };
    document.getElementById('btn-settings-upload-photo').onclick = () => {
      document.getElementById('file-upload-photo').click();
    };
    document.getElementById('file-upload-photo').onchange = (e) => {
      handlePhotoFile(e.target.files[0]);
      e.target.value = '';
    };
    document.getElementById('file-upload-avatar').onchange = (e) => {
      const file = e.target.files[0];
      e.target.value = '';
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const size = 160;
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          const minSide = Math.min(img.width, img.height);
          const sx = (img.width - minSide) / 2;
          const sy = (img.height - minSide) / 2;
          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
          state.profile.customAvatar = canvas.toDataURL('image/jpeg', 0.85);
          state.profile.avatar = 'custom';
          saveState();
          syncProfileToCloud();
          renderHeader();
          renderSettings();
          showToast('已更换自定义头像');
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    };

    // Date navigation
    document.getElementById('btn-prev-day').onclick = () => {
      selectedDateKey = shiftDateKey(selectedDateKey, -1);
      renderAll();
    };
    document.getElementById('btn-next-day').onclick = () => {
      const todayKey = toDateKey(new Date());
      if (selectedDateKey < todayKey) {
        selectedDateKey = shiftDateKey(selectedDateKey, 1);
        renderAll();
      }
    };
    document.getElementById('btn-back-today').onclick = () => {
      selectedDateKey = toDateKey(new Date());
      renderAll();
    };

    // Instant one-tap buttons
    document.getElementById('btn-instant-feed').onclick = instantLogFeed;
    document.getElementById('btn-instant-poop').onclick = instantLogPoop;
    document.getElementById('btn-instant-undo').onclick = undoLastRecord;

    // Status cards & detail buttons
    document.getElementById('poop-status-card').onclick = openDiaperSheet;
    document.getElementById('sleep-status-card').onclick = openSleepSheet;
    document.getElementById('action-feed').onclick = openFeedSheet;
    document.getElementById('action-diaper').onclick = openDiaperSheet;
    document.getElementById('action-sleep').onclick = openSleepSheet;

    // Timeline filter chips
    document.querySelectorAll('#timeline-filters .chip').forEach((chip) => {
      chip.onclick = () => {
        activeFilter = chip.dataset.filter;
        document.querySelectorAll('#timeline-filters .chip').forEach((c) => c.classList.toggle('active', c === chip));
        renderToday();
      };
    });

    // Copy doctor summary
    document.getElementById('btn-copy-summary').onclick = async () => {
      const text = buildDoctorSummaryText(selectedDateKey);
      try {
        await navigator.clipboard.writeText(text);
        showToast('已复制汇总文字，可直接粘贴发送');
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        showToast('已复制汇总文字');
      }
    };

    // Sync status pill & Settings sync controls
    document.getElementById('btn-sync-status').onclick = () => {
      if (state.familyCode) {
        pullFromCloud({ initialMerge: false, quiet: false });
      } else {
        switchTab('settings');
      }
    };

    document.getElementById('btn-connect-family').onclick = () => {
      const code = document.getElementById('input-family-code').value;
      connectFamily(code, { quiet: false });
    };

    document.getElementById('btn-sync-now').onclick = () => {
      pullFromCloud({ initialMerge: false, quiet: false });
    };

    document.getElementById('btn-copy-invite').onclick = async () => {
      if (!state.familyCode) return;
      const inviteUrl = `${location.origin}${location.pathname}?family=${encodeURIComponent(state.familyCode)}`;
      try {
        await navigator.clipboard.writeText(inviteUrl);
        showToast('已复制家人邀请链接，直接发微信即可');
      } catch {
        const ta = document.createElement('textarea');
        ta.value = inviteUrl;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        showToast('已复制家人邀请链接');
      }
    };

    document.getElementById('btn-disconnect-family').onclick = () => {
      if (!confirm('断开同步后，本机数据会保留但不再与云端同步，确定吗？')) return;
      state.familyCode = '';
      syncStatus = 'local';
      lastSyncAt = null;
      saveState();
      renderSyncUI();
      showToast('已切回单机模式');
    };

    // Settings actions
    document.getElementById('btn-save-profile').onclick = () => {
      state.profile.name = document.getElementById('input-baby-name').value.trim() || '小野';
      state.profile.birthDate = document.getElementById('input-baby-birth').value;
      state.profile.feedIntervalHours = Number(document.getElementById('input-feed-interval').value || 3);
      saveState();
      syncProfileToCloud();
      renderAll();
      showToast('设置已保存');
    };

    document.getElementById('btn-add-supp').onclick = () => {
      const input = document.getElementById('input-new-supp');
      const name = input.value.trim();
      if (!name) return;
      state.supplements.push({ id: `supp_${uid()}`, name, enabled: true });
      input.value = '';
      saveState();
      syncProfileToCloud();
      renderSettings();
      renderToday();
      showToast(`已添加「${name}」`);
    };

    document.getElementById('btn-export-json').onclick = exportJSON;
    document.getElementById('btn-export-csv').onclick = exportCSV;
    document.getElementById('btn-import-json').onclick = () => {
      document.getElementById('file-import-json').click();
    };
    document.getElementById('file-import-json').onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          const data = parsed.data || parsed;
          if (!Array.isArray(data.records)) throw new Error('Invalid format');
          state.profile = { ...state.profile, ...(data.profile || {}) };
          if (Array.isArray(data.supplements) && data.supplements.length) {
            state.supplements = data.supplements;
          }
          state.records = data.records;
          saveState();
          syncAllLocalToCloud();
          renderAll();
          showToast(`成功恢复 ${state.records.length} 条记录`);
        } catch {
          showToast('备份文件格式不正确');
        }
        e.target.value = '';
      };
      reader.readAsText(file);
    };

    document.getElementById('btn-load-demo').onclick = () => {
      if (state.records.length > 0 && !confirm('载入示例数据会覆盖当前记录，确定继续吗？')) return;
      loadDemoData();
      syncAllLocalToCloud();
      switchTab('today');
    };

    document.getElementById('btn-clear-all').onclick = () => {
      if (!confirm('确定要清空所有记录吗？此操作无法撤销，建议先导出备份。')) return;
      state.records = [];
      state.timers = { nursing: null, sleep: null };
      saveState();
      syncClearCloudRecords();
      syncProfileToCloud();
      renderAll();
      showToast('已清空所有记录');
    };

    document.getElementById('sheet-close').onclick = closeSheet;
    document.getElementById('sheet-overlay').onclick = (e) => {
      if (e.target.id === 'sheet-overlay') closeSheet();
    };
  }

  // ---------- Live Ticker ----------
  setInterval(() => {
    renderClock();
    if (state.timers.nursing || state.timers.sleep) {
      renderLiveBanner();
      if (currentSheetType === 'feed') updateNursingSheetUI();
      if (currentSheetType === 'sleep' && state.timers.sleep) {
        const el = document.getElementById('sleep-sheet-clock');
        if (el) {
          el.textContent = formatDurationSec(Math.floor((Date.now() - state.timers.sleep.startTime) / 1000));
        }
      }
    }
  }, 1000);

  // ---------- Background Sync Poller (every 5s while visible) ----------
  setInterval(() => {
    if (state.familyCode && document.visibilityState === 'visible' && !currentSheetType) {
      pullFromCloud({ initialMerge: false, quiet: true });
    }
  }, 5000);

  document.addEventListener('visibilitychange', () => {
    if (state.familyCode && document.visibilityState === 'visible') {
      pullFromCloud({ initialMerge: false, quiet: true });
    }
  });

  // ---------- Init ----------
  bindEvents();
  const urlParams = new URLSearchParams(location.search);
  const urlFamily = urlParams.get('family');
  if (urlFamily && normalizeFamilyCode(urlFamily).length >= 4) {
    renderAll();
    connectFamily(urlFamily, { quiet: false });
    history.replaceState(null, '', location.pathname);
  } else if (urlParams.get('demo') === '1') {
    loadDemoData(false);
    switchTab('today');
    history.replaceState(null, '', location.pathname);
  } else {
    renderAll();
    if (state.familyCode) {
      pullFromCloud({ initialMerge: false, quiet: true });
    }
  }

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
})();
