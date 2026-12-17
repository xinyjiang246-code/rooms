import type { WalkStop } from './city-walk-types';

export const newYorkWalk: WalkStop = {
  "id": "new-york",
  "name": {
    "zh": "纽约",
    "en": "New York"
  },
  "title": {
    "zh": "灯牌下，开场前",
    "en": "Under the marquee, before the show"
  },
  "place": {
    "zh": "电影论坛影院",
    "en": "Film Forum"
  },
  "address": "209 West Houston Street",
  "now": {
    "short": {
      "zh": "今天 · 灯牌",
      "en": "Today · The marquee"
    },
    "heading": {
      "zh": "先找开场时间",
      "en": "Look for the showtime first"
    },
    "detail": {
      "zh": "先别看电影名。站在人行道上，找一个告诉你「还来得及进去」的细节。",
      "en": "Don’t read the film titles yet. From the sidewalk, look for one sign that there’s still time to go in."
    }
  },
  "past": {
    "era": {
      "zh": "1990 · 影院迁到西休斯顿街",
      "en": "1990 · Film Forum moves to West Houston Street"
    },
    "short": {
      "zh": "1990 · 新址",
      "en": "1990 · A new address"
    },
    "heading": {
      "zh": "在新址开场",
      "en": "A screening at a new address"
    },
    "fact": {
      "zh": "Film Forum 于1990年在这个地址启用影院。店方记载，2018年的改造加了第四块银幕。这里借一张并非史料的票根，想象开场前的几分钟。",
      "en": "Film Forum opened its cinema at this address in 1990. Its house history records that a 2018 renovation added a fourth screen. An imaginary ticket stub takes us into the minutes before a screening."
    }
  },
  "example": {
    "zh": {
      "observation": "灯牌亮着，我还站在人行道上。",
      "question": "回来时，我为什么先找那盏灯？"
    },
    "en": {
      "observation": "The marquee is lit, but I'm still on the sidewalk.",
      "question": "When I come back, why do I look for the light first?"
    }
  },
  "archiveLabel": {
    "zh": "史料与读物",
    "en": "Sources and reading"
  },
  "sources": [
    {
      "label": {
        "zh": "Film Forum：影院沿革",
        "en": "Film Forum: House history"
      },
      "detail": {
        "zh": "店方记载1990年建成现址影院，2018年改造增设第四块银幕。",
        "en": "The cinema documents building its Houston Street venue in 1990, and adding a fourth screen in 2018."
      },
      "href": "https://filmforum.org/about/general-information"
    },
    {
      "label": {
        "zh": "纽约州：项目档案",
        "en": "New York State: Project profile"
      },
      "detail": {
        "zh": "列出西休斯顿街209号地址及影院自1990年使用该址。",
        "en": "Identifies 209 West Houston Street and dates Film Forum’s tenure there to 1990."
      },
      "href": "https://www.ny.gov/sites/default/files/2025-05/Hudson_Square_NYF2_SIP.pdf#page=114"
    }
  ],
  "guides": [
    {
      "id": "poe",
      "name": {
        "zh": "埃德加·爱伦·坡",
        "en": "Edgar Allan Poe"
      },
      "role": {
        "zh": "坡 · 跨时代的文学访客，不是影院见证人",
        "en": "Poe · A literary visitor across time, not a witness to this cinema"
      },
      "kind": "guest",
      "boundary": {
        "zh": "坡的文章刊于1846年。这是跨时代借读，他没见过这里的影院。",
        "en": "Poe’s essay appeared in 1846. He did not see this cinema; the exchange is an imagined reading across time."
      },
      "source": {
        "label": {
          "zh": "坡：《创作哲学》",
          "en": "Poe: The Philosophy of Composition"
        },
        "detail": {
          "zh": "1846年原刊转录；坡提出从预期的艺术效果倒推事件和语调。",
          "en": "Transcription of the 1846 printing. Poe proposes starting with the intended effect, then choosing incident and tone."
        },
        "href": "https://anthology.lib.virginia.edu/work/Poe/poe-philosophy"
      },
      "introduction": {
        "zh": "先决定希望观众走出影院时还带着什么感觉，再挑一个开场前的小东西。票根不必告诉你故事，只须让你觉得还有一件事没完。",
        "en": "Start with the feeling you want someone to carry out of the cinema. Then pick one object from before the show. The ticket needn’t tell the story; it can leave something unfinished."
      },
      "followups": [
        {
          "id": "follow-1",
          "prompt": {
            "zh": "为什么先看灯牌，不先看电影名？",
            "en": "Why look at the marquee before the film titles?"
          },
          "reply": {
            "zh": "片名让你选一部电影。开场时间却让你作另一个决定：是现在进，还是把这个夜晚留给别的事。",
            "en": "The title lets you pick a film. The showtime asks something else: go in now, or give the evening to something different."
          }
        },
        {
          "id": "follow-2",
          "prompt": {
            "zh": "这里的历史不该从银幕讲起吗？",
            "en": "Shouldn’t this history start with the screen?"
          },
          "reply": {
            "zh": "如果从街上讲，最早的画面反而可能是有人慢下脚步。这是一种写法，不是1990年有人在这里停步的证据。",
            "en": "From the street, the first shot might be someone slowing down. That’s a way to tell it, not evidence that anyone paused here in 1990."
          }
        }
      ],
      "readings": {
        "threshold": {
          "note": {
            "zh": "门口的时限",
            "en": "The threshold has a clock"
          },
          "question": {
            "zh": "还亮着的灯不说明你赶得上哪一场。什么信息把一个亮堂的门口变成能进去的门口？",
            "en": "A lit sign doesn’t say which show you can still make. What turns a bright doorway into one you can actually enter?"
          },
          "look": {
            "zh": "回到灯牌下，试着只找时间，不找片名。",
            "en": "Back under the marquee, find a time without looking for a title."
          }
        },
        "staying": {
          "note": {
            "zh": "舍得坐完多久",
            "en": "How long you can sit"
          },
          "question": {
            "zh": "同一部片让人坐在一起，但未必人人都留得住。下一班车或下一段安排，哪件事会先把你从椅子上叫起来？",
            "en": "A film gathers people in one room, but not everyone can stay. What would call you out of your seat first: a last train or something else you have to do?"
          },
          "look": {
            "zh": "站在街上，找一处提醒你晚上仍在往前走的东西。",
            "en": "From the pavement, find one thing that tells you the evening is still moving."
          }
        },
        "returning": {
          "note": {
            "zh": "散场再看",
            "en": "Look again after the credits"
          },
          "question": {
            "zh": "同一盏灯，进场前是路标，散场后却可能只是照亮湿路。哪一样东西没变，作用却变了？",
            "en": "Before a film, a light can be a signpost; afterward, it may just light the wet road. What stays put but takes on a different job?"
          },
          "look": {
            "zh": "走回同一块人行道，重新选一个当初没入眼的细节。",
            "en": "Return to the same patch of pavement and pick something you didn’t notice the first time."
          }
        }
      },
      "stageContext": {
        "zh": "从街边灯牌与一张想象的票根谈预期的效果。不要把编写的对话当作坡的话或现场史料。",
        "en": "Start with the marquee and an imagined ticket stub to consider intended effect. Scripted lines are not Poe quotations or a historical record."
      }
    }
  ],
  "motif": "steps"
};

export const buenosAiresWalk: WalkStop = {
  "id": "buenos-aires",
  "name": {
    "zh": "布宜诺斯艾利斯",
    "en": "Buenos Aires"
  },
  "title": {
    "zh": "书都在，怎样读",
    "en": "The books are here. How do we read?"
  },
  "place": {
    "zh": "博尔赫斯图书馆 · 国家图书馆旧址",
    "en": "Biblioteca Borges · Former National Library"
  },
  "address": "México 564",
  "now": {
    "short": {
      "zh": "今天 · 旧址",
      "en": "Today · The former library"
    },
    "heading": {
      "zh": "从门外找到方向",
      "en": "Finding your bearings at the door"
    },
    "detail": {
      "zh": "国家图书馆于2024年宣布旧址以博尔赫斯图书馆之名重新开放。站在门外，除了字牌，你能凭什么知道接下来该怎么走？",
      "en": "In 2024 the National Library announced that its former building would reopen as Biblioteca Borges. Outside the door, what besides a printed sign could tell you where to go next?"
    }
  },
  "past": {
    "era": {
      "zh": "1955 · 博尔赫斯就任馆长",
      "en": "1955 · Borges becomes director"
    },
    "short": {
      "zh": "1955 · 馆长",
      "en": "1955 · The director"
    },
    "heading": {
      "zh": "把书和夜放在一起",
      "en": "Books and night in one poem"
    },
    "fact": {
      "zh": "国家图书馆1901年迁入这里。博尔赫斯1955至1973年任馆长；任职时他的视力已严重减退。《赠礼之诗》把书与黑夜并置。插图不是对某天馆内的复原。",
      "en": "The National Library moved here in 1901. Borges served as director from 1955 to 1973, by which time his sight was severely impaired. His Poem of the Gifts sets books beside night. The illustration does not reconstruct a particular day."
    }
  },
  "example": {
    "zh": {
      "observation": "标牌就在门边，但从台阶下面读不清。",
      "question": "还有谁能知道自己可以进去、应该往哪里走？"
    },
    "en": {
      "observation": "The sign is next to the door, but I can't read it from the foot of the steps.",
      "question": "Who else can tell whether they’re allowed in and where to go?"
    }
  },
  "archiveLabel": {
    "zh": "史料与读物",
    "en": "Sources and reading"
  },
  "sources": [
    {
      "label": {
        "zh": "阿根廷政府：国家图书馆沿革",
        "en": "Government of Argentina: National Library history"
      },
      "detail": {
        "zh": "列出墨西哥街564号、1901年迁入与博尔赫斯1955至1973年在此任馆长。",
        "en": "Identifies México 564, the move in 1901, and Borges’s directorship there from 1955 to 1973."
      },
      "href": "https://www.argentina.gob.ar/node/417436"
    },
    {
      "label": {
        "zh": "国家图书馆：旧址重新开放",
        "en": "National Library: The former building reopens"
      },
      "detail": {
        "zh": "2024年公告说明旧址以新名称开放；不把当年公告当成今天的开放详情。",
        "en": "The 2024 notice documents reopening under its new name; it does not establish current visiting arrangements."
      },
      "href": "https://www.bn.gob.ar/noticias/biblioteca-borges-reabre-la-antigua-sede-de-la-biblioteca-nacional"
    }
  ],
  "guides": [
    {
      "id": "borges",
      "name": {
        "zh": "豪尔赫·路易斯·博尔赫斯",
        "en": "Jorge Luis Borges"
      },
      "role": {
        "zh": "有史料可查 · 曾在这个地址任馆长",
        "en": "Documented here · Director at this address"
      },
      "kind": "documented",
      "boundary": {
        "zh": "任职有史料，以下是按作品编写的对谈，不是馆长办公室里的原话。",
        "en": "The directorship is documented. The exchange is written from his work, not a record of what was said in his office."
      },
      "source": {
        "label": {
          "zh": "博尔赫斯：《赠礼之诗》",
          "en": "Borges: Poem of the Gifts"
        },
        "detail": {
          "zh": "阿根廷政府的图书馆史转载诗歌首节，可核对书与夜的并置。",
          "en": "The government history reproduces the opening stanza, where books and night appear together."
        },
        "href": "https://www.argentina.gob.ar/node/417436"
      },
      "introduction": {
        "zh": "把书和夜并排放，不急着选哪一个是礼物。然后想想：当一行字不再能直接看清，读书可以从谁的声音里继续？",
        "en": "Set books beside night without deciding which is the gift. Then ask: when a line can no longer be read by sight, whose voice might carry it further?"
      },
      "followups": [
        {
          "id": "not-a-metaphor",
          "prompt": {
            "zh": "黑夜就只是在说失明吗？",
            "en": "Is night simply another word for blindness?"
          },
          "reply": {
            "zh": "诗让赠礼与限制出现在同一句里。若立刻把黑夜换成一个解释，就听不见那两件事怎样挨着出现。",
            "en": "The poem lets a gift and a limit appear in the same sentence. Replace night with a single explanation and you may stop hearing how they sit together."
          }
        },
        {
          "id": "guide",
          "prompt": {
            "zh": "我只是想借一本书，为什么要看门口？",
            "en": "Why look at a door when I only want to borrow a book?"
          },
          "reply": {
            "zh": "借书之前要先找到馆、找到书、找到愿意回答的人。一块牌只完成了其中一步。",
            "en": "Before borrowing it you have to find the library, the book, and someone who will answer. A sign does just one of those jobs."
          }
        }
      ],
      "readings": {
        "threshold": {
          "note": {
            "zh": "门上的字和找得到的门不是一回事。",
            "en": "Words on a door are not the same as a door you can find."
          },
          "question": {
            "zh": "如果不读门牌，你还能靠什么确定这是入口？",
            "en": "If you could not read the sign, what else would tell you this is the entrance?"
          },
          "look": {
            "zh": "回到门外，比一比门牌、台阶和人流各告诉了你什么。",
            "en": "Back outside, compare what the sign, steps and people each tell you."
          }
        },
        "staying": {
          "note": {
            "zh": "架上有书，还需要一种让读者跟得上的读法。",
            "en": "Books on a shelf still need a way to reach the reader."
          },
          "question": {
            "zh": "如果靠别人读给你听，你可以请对方在哪一句停下来吗？",
            "en": "If someone reads to you, can you choose the line where they stop?"
          },
          "look": {
            "zh": "停一下，找一个让人不急着走、愿意再听一句的细节。",
            "en": "Find one detail that would make it easy to wait and listen to another sentence."
          }
        },
        "returning": {
          "note": {
            "zh": "馆已从这条街搬走；后来旧门又打开。回来的不是所有原来的用途。",
            "en": "The library moved away and the old door later reopened. Not every former use came back with it."
          },
          "question": {
            "zh": "你回来找的是一个地址，还是以前在这里可以做的事？",
            "en": "Did you come back for an address, or for something you used to be able to do there?"
          },
          "look": {
            "zh": "回到墨西哥街，找一个今天才成立的回来理由。",
            "en": "Back on México, find one reason to return that only makes sense today."
          }
        }
      },
      "stageContext": {
        "zh": "以1955–1973年馆长身份和《赠礼之诗》发问，不把人物对话当实录，不承诺旧址现场状况。",
        "en": "Draw on the documented directorship and Poem of the Gifts; never present dialogue as transcript or promise current conditions at the former address."
      }
    }
  ],
  "motif": "library"
};
