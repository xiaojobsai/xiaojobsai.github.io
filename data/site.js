// 由 data/site.json 自动生成，请勿手改。修改后运行：python3 scripts/build_data.py
window.SITE_DATA = {
  "_说明": "本文件是站点唯一需要维护的清单：studio 为工作室信息，apps 为应用列表。页面 index.html 通过同目录的 site.js 读取（site.js 由本文件自动生成，请勿手改 site.js）。",
  "schemaVersion": 1,
  "defaultLocale": "zh-Hans",
  "supportedLocales": [
    "zh-Hans",
    "en"
  ],
  "_多语言说明": "首页支持简体中文和英文切换，默认 zh-Hans。右上角下拉框切换语言，选择记在浏览器本地。文案按语言代码存放；缺少某种语言时回退到 defaultLocale。",
  "studio": {
    "name": {
      "zh-Hans": "xiaojobs app team",
      "en": "xiaojobs app team"
    },
    "slogan": {
      "zh-Hans": "认真做好每一款应用",
      "en": "Made with care, every app"
    },
    "intro": {
      "zh-Hans": "我们做实用的应用，每一款都围绕用户切身需求来做。你可以在这里查看这些应用，以及它们的介绍和支持信息。",
      "en": "We make practical apps, and each one is built around what users actually need. Here you can browse these apps, along with their introductions and support information."
    },
    "contactEmail": "xiaojobs@126.com",
    "_联系邮箱说明": "这一个邮箱同时是开发者邮箱、App Store Connect 账号邮箱、页面联系人邮箱和 GitHub 账号邮箱。须经用户确认后再填写；留空时页面显示占位文字。也可写在本地凭据 config/asc.credentials.json 的 accountEmail，同步时复制到这里。",
    "appStoreDeveloperUrl": ""
  },
  "ui": {
    "zh-Hans": {
      "navApps": "应用",
      "navContact": "联系我们",
      "heroCtaExplore": "浏览应用",
      "heroCtaContact": "联系我们",
      "statApps": "款应用",
      "appsEyebrow": "我们的应用",
      "appsTitle": "应用一览",
      "cardCta": "查看详情",
      "exampleBadge": "示例",
      "beliefsEyebrow": "理念",
      "beliefsTitle": "我们在意的事",
      "contactEyebrow": "联系我们",
      "contactTitle": "有问题或建议？",
      "contactSubtitle": "欢迎通过邮件与我们联系。",
      "contactEmailPending": "联系邮箱待确认",
      "navBeliefs": "理念",
      "langLabel": "语言",
      "themeToggle": "切换深浅色"
    },
    "en": {
      "navApps": "Apps",
      "navBeliefs": "Beliefs",
      "navContact": "Contact",
      "heroCtaExplore": "Browse apps",
      "heroCtaContact": "Contact us",
      "statApps": "apps",
      "appsEyebrow": "Our apps",
      "appsTitle": "All apps",
      "cardCta": "View details",
      "exampleBadge": "Example",
      "beliefsEyebrow": "Beliefs",
      "beliefsTitle": "What we care about",
      "contactEyebrow": "Contact us",
      "contactTitle": "Questions or suggestions?",
      "contactSubtitle": "Feel free to email us.",
      "contactEmailPending": "Contact email pending",
      "langLabel": "Language",
      "themeToggle": "Toggle light and dark mode"
    }
  },
  "beliefs": [
    {
      "title": {
        "zh-Hans": "专注体验",
        "en": "Focus on experience"
      },
      "desc": {
        "zh-Hans": "把常用操作做顺手，打开就能完成要做的事。",
        "en": "Make everyday actions smooth, so you can finish what you came to do."
      }
    },
    {
      "title": {
        "zh-Hans": "简洁可靠",
        "en": "Simple and reliable"
      },
      "desc": {
        "zh-Hans": "界面保持清楚，功能按实际用途来做，不堆多余步骤。",
        "en": "Keep the interface clear, and build features around their actual purpose, without extra steps."
      }
    },
    {
      "title": {
        "zh-Hans": "持续改进",
        "en": "Keep improving"
      },
      "desc": {
        "zh-Hans": "根据使用中遇到的问题继续调整，让应用更好用。",
        "en": "Keep adjusting based on problems found in use, so the apps become easier to use."
      }
    }
  ],
  "sync": {
    "appStoreConnect": {
      "enabled": false,
      "status": "placeholder",
      "note": "由 scripts/sync_apps.py 执行：用本地凭据（config/asc.credentials.json，已 gitignore）调用 App Store Connect API 列出应用，再用公开 iTunes Lookup 补 mzstatic 图标链接和 App Store 页面链接，写回 apps。缺少凭据时不改动数据。",
      "credentialsFile": "config/asc.credentials.json",
      "lastSyncedAt": null
    }
  },
  "apps": [
    {
      "id": "xgdw",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#3b82f6",
        "to": "#6366f1"
      },
      "locales": {
        "zh-Hans": {
          "name": "定位修改·虚拟位置·修改定位",
          "tagline": "GPS定位,EXIF位置修改共享,修改定位位置,编辑,保存",
          "blurb": "",
          "highlights": []
        },
        "en": {
          "name": "定位修改·虚拟位置·修改定位",
          "tagline": "GPS定位,EXIF位置修改共享,修改定位位置,编辑,保存",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6814749230",
      "bundleId": "lijujiao.com.xgdw",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/63/69/00/6369005d-179c-e73d-236a-6a3573c7b9c8/AppIcon-1x_U007epad-0-1-85-220-0.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E5%AE%9A%E4%BD%8D%E4%BF%AE%E6%94%B9-%E8%99%9A%E6%8B%9F%E4%BD%8D%E7%BD%AE-%E4%BF%AE%E6%94%B9%E5%AE%9A%E4%BD%8D/id6814749230?uo=4",
      "order": 1,
      "siteUrl": "xgdw/"
    },
    {
      "id": "yybjq",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad"
      ],
      "ascLocales": [
        "zh-Hans",
        "en-US"
      ],
      "accent": {
        "from": "#f59e0b",
        "to": "#ef4444"
      },
      "locales": {
        "zh-Hans": {
          "name": "reaper-音频剪辑·音乐剪辑",
          "tagline": "全能音频剪辑，提取音频，格式转换工具",
          "blurb": "",
          "highlights": []
        },
        "en": {
          "name": "Reaper:Music & Audio Studio",
          "tagline": "Record,Edit & Mix Audio",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6817264765",
      "bundleId": "ljj.com.yybjq",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/ee/d1/7c/eed17c2d-b8ed-92ee-0dfa-ab2a39f16f65/AppIcon-0-1x_U007epad-0-1-85-220-0.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/reaper-%E9%9F%B3%E9%A2%91%E5%89%AA%E8%BE%91-%E9%9F%B3%E4%B9%90%E5%89%AA%E8%BE%91/id6817264765?uo=4",
      "order": 2,
      "siteUrl": "yybjq/"
    },
    {
      "id": "hsjl",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#10b981",
        "to": "#0ea5e9"
      },
      "locales": {
        "zh-Hans": {
          "name": "鼾声记录仪-醒来回听",
          "tagline": "枕边记下鼾声，醒来回听",
          "blurb": "",
          "highlights": []
        },
        "en": {
          "name": "鼾声记录仪-醒来回听",
          "tagline": "枕边记下鼾声，醒来回听",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6831088496",
      "bundleId": "ljj.dian.hsjl",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/71/41/37/7141373d-2e9d-cf1c-f584-c20a6e5ed903/AppIcon-0-1x_U007epad-0-1-85-220-0.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/us/app/%E9%BC%BE%E5%A3%B0%E8%AE%B0%E5%BD%95%E4%BB%AA-%E9%86%92%E6%9D%A5%E5%9B%9E%E5%90%AC/id6831088496?uo=4",
      "order": 3,
      "siteUrl": "hsjl/"
    },
    {
      "id": "rule",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#8b5cf6",
        "to": "#ec4899"
      },
      "locales": {
        "zh-Hans": {
          "name": "AR尺子-测距仪、测量工具",
          "tagline": "专业精准测量工具",
          "blurb": "",
          "highlights": []
        },
        "en": {
          "name": "AR尺子-测距仪、测量工具",
          "tagline": "专业精准测量工具",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "1557874480",
      "bundleId": "xiaozhi.ar.rule",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple124/v4/79/ec/0b/79ec0b7c-1cd8-47d5-b589-c554eefa8db9/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/ar%E5%B0%BA%E5%AD%90-%E6%B5%8B%E8%B7%9D%E4%BB%AA-%E6%B5%8B%E9%87%8F%E5%B7%A5%E5%85%B7/id1557874480?uo=4",
      "order": 4,
      "siteUrl": "rule/"
    }
  ]
};
