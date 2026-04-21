import React from "react";
import { FloatingReadingBar } from "@/components/FloatingReadingBar";
import { Bilingual } from "@/components/Bilingual";

const readingItems = [
  { id: "hero", href: "#hero", label: <Bilingual zh="首页" en="Home" /> },
  { id: "why-this-matters", href: "#why-this-matters", label: <Bilingual zh="问题" en="Why" /> },
  { id: "what-is-genroot", href: "#what-is-genroot", label: <Bilingual zh="产品" en="Product" /> },
  { id: "how-ai-helps", href: "#how-ai-helps", label: <Bilingual zh="流程" en="Flow" /> },
  { id: "what-you-get", href: "#what-you-get", label: <Bilingual zh="功能" en="Features" /> },
  {
    id: "designed-for-real-families",
    href: "#designed-for-real-families",
    label: <Bilingual zh="场景" en="Use cases" />
  },
  { id: "beyond-family-memory", href: "#beyond-family-memory", label: <Bilingual zh="愿景" en="Vision" /> }
];

const whyCards = [
  {
    tag: "LANGUAGE · MEMORY",
    body: (
      <Bilingual
        zh="全球 7000 种语言，40% 正在消亡。消失的起点，往往不是词典，而是饭桌。"
        en="Of ~7,000 languages worldwide, about 40% are at risk. The first place they fade isn’t the dictionary—it’s the dinner table."
      />
    )
  },
  {
    tag: "DIASPORA · IDENTITY",
    body: (
      <Bilingual
        zh="移民家庭到了第二代，母语就开始变淡。不是刻意放下，是来不及接住。"
        en="In many immigrant families, the heritage language fades by the second generation—not by choice, but because life moves too fast to hold onto it."
      />
    )
  },
  {
    tag: "ELDERS · TIME",
    body: (
      <Bilingual
        zh="每一位离去的老人，带走的不只是故事，还有整个家族的来路。"
        en="When an elder leaves, we lose more than stories—we lose the map of where the family came from."
      />
    )
  }
];

const productCards: { tag: string; body: React.ReactNode }[] = [
  {
    tag: "PHOTO · AI PROMPT",
    body: (
      <Bilingual
        zh={
          <>
            上传一张家庭旧照，<br />
            AI 立刻生成 3–5 个专属提问，<br />
            让沉默的长辈有话可说。
          </>
        }
        en={
          <>
            Upload a family photo. <br />
            AI generates 3–5 tailored questions instantly, <br />
            helping even quiet elders start talking.
          </>
        }
      />
    )
  },
  {
    tag: "AUDIO · RECORDING",
    body: (
      <Bilingual
        zh={
          <>
            界面极简，<br />
            大字体、大按钮，<br />
            长辈自己拿起手机就能开始录。
          </>
        }
        en={
          <>
            A minimal UI. <br />
            Big text, big buttons. <br />
            Elders can start recording on their own.
          </>
        }
      />
    )

  },
  {
    tag: "TRANSCRIPTION · SUMMARY",
    body: (
      <Bilingual
        zh={
          <>
            一段四十分钟的讲述，<br />
            AI 自动转录成文字，<br />
            并提取人名、地名、年代。
          </>
        }
        en={
          <>
            A 40-minute story becomes text automatically. <br />
            AI transcribes, <br />
            then extracts people, places, and dates.
          </>
        }
      />
    )

  },
  {
    tag: "PRIVATE · FAMILY · PUBLIC",
    body: (
      <Bilingual
        zh={
          <>
            三档隐私控制：<br />
            仅自己可见、家人共享，<br />
            或加入公共文化地图。
          </>
        }
        en={
          <>
            Three privacy levels: <br />
            private, shared with family, <br />
            or contribute to a public culture map.
          </>
        }
      />
    )

  }
];

const aiSteps = [
  {
    step: "01",
    title: <Bilingual zh="上传照片" en="Upload a photo" />,
    description: (
      <Bilingual
        zh="从一张旧照片开始，告诉 AI 家人的背景和拍摄地点。"
        en="Start with an old photo. Tell AI the family context and where it was taken."
      />
    )
  },
  {
    step: "02",
    title: <Bilingual zh="获取提问" en="Get questions" />,
    description: (
      <Bilingual
        zh="AI 生成 3–5 个真正能让人开口的个性化问题。"
        en="AI generates 3–5 personalized questions that actually get people talking."
      />
    )
  },
  {
    step: "03",
    title: <Bilingual zh="开始录音" en="Record" />,
    description: (
      <Bilingual
        zh="极简录音界面，长辈只需按下一个按钮开始讲述。"
        en="A one-button recorder—elders just tap and start speaking."
      />
    )
  },
  {
    step: "04",
    title: <Bilingual zh="智能转录" en="Transcribe" />,
    description: (
      <Bilingual
        zh="AI 将语音转成文字，自动识别人名、地名、年代脉络。"
        en="AI turns audio into text and detects names, places, and timelines."
      />
    )
  },
  {
    step: "05",
    title: <Bilingual zh="永久归档" en="Archive" />,
    description: (
      <Bilingual
        zh="录音与文字一起存入家族档案，随时回放、随时追问。"
        en="Store audio and text together—replay anytime, ask follow-up questions anytime."
      />
    )
  }
];

const outcomes = [
  {
    tag: "MEMORY ARCHIVE",
    title: <Bilingual zh="家族记忆档案" en="Family memory archive" />,
    description: (
      <Bilingual
        zh="所有录音与转录文字集中存储，按人物、时间、地点可搜索回放。"
        en="All recordings and transcripts in one place—search and replay by people, time, and location."
      />
    )
  },
  {
    tag: "FAMILY TIMELINE",
    title: <Bilingual zh="家族时间线" en="Family timeline" />,
    description: (
      <Bilingual
        zh="散落的记忆片段被自动整理成一条有来处的家族历史脉络。"
        en="Scattered memories are organized into a coherent timeline of where you came from."
      />
    )
  },
  {
    tag: "AI CHATBOT",
    title: <Bilingual zh="家族知识问答" en="Ask your family archive" />,
    description: (
      <Bilingual
        zh="想起一个名字或一件往事时，直接用自然语言向档案提问，AI 用家人说过的话回答你。"
        en="Remember a name or an event? Ask in natural language—AI answers using your family’s own words."
      />
    )
  },
  {
    tag: "CULTURE MAP",
    title: <Bilingual zh="文化地图" en="Culture map" />,
    description: (
      <Bilingual
        zh="愿意时，将家族记忆标注在地图上，与更多同源的故事相遇。"
        en="When you choose, pin memories to a map and meet stories from the same roots."
      />
    )
  }
];

const scenarios = [
  {
    tag: "FIRST QUESTION",
    title: (
      <Bilingual
        zh="想记录爷爷奶奶的故事，却不知道从哪问起"
        en="You want to record grandparents’ stories, but don’t know what to ask first"
      />
    ),
    description: (
      <Bilingual
        zh="上传一张老照片，GenRoot 替你生成第一句问话，让对话自然开始。"
        en="Upload a photo—GenRoot suggests the first question so the conversation starts naturally."
      />
    )
  },
  {
    tag: "DISTANCE · FAMILY",
    title: <Bilingual zh="父母年迈，而你在千里之外" en="Your parents are aging, and you live far away" />,
    description: (
      <Bilingual
        zh="每次通话都可以成为一次录音——AI 帮你把那些珍贵的讲述留下来。"
        en="Every call can become a recording—AI helps you preserve what matters."
      />
    )
  },
  {
    tag: "TIME · URGENCY",
    title: <Bilingual zh="家族里最会讲故事的人，已经 85 岁" en="The best storyteller in your family is 85" />,
    description: (
      <Bilingual
        zh="有些问题现在不问，以后就没有完整的答案。GenRoot 让你今天就开始。"
        en="Some questions can’t wait. GenRoot helps you start today."
      />
    )
  },
  {
    tag: "ROOTS · CHILDREN",
    title: <Bilingual zh="你是移民二代，想让孩子知道「家」在哪里" en="You’re second-generation, and want your kids to know where ‘home’ is" />,
    description: (
      <Bilingual
        zh="语言会淡，但家族档案不会。为下一代留下一条清晰的来路。"
        en="Language may fade, but an archive won’t. Leave a clear path of origin for the next generation."
      />
    )
  }
];

const beyondCards = [
  {
    tag: "CRAFT · RITUAL",
    body: (
      <Bilingual
        zh="散落在家庭里的手艺、仪式和方言，聚合起来就是一张鲜活的文化纹理图。"
        en="Crafts, rituals, and dialects scattered across families—together they form a living cultural tapestry."
      />
    )
  },
  {
    tag: "COMMUNITY · HERITAGE",
    body: (
      <Bilingual
        zh="来自不同家庭的记忆汇聚在文化地图上，彼此的来路开始互相照见。"
        en="When memories gather on a culture map, different family paths start to illuminate one another."
      />
    )
  },
  {
    tag: "LIVING CULTURE",
    body: (
      <Bilingual
        zh="文化不只是被保存，它还应该继续被讲述——被每一个知道自己从哪来的人。"
        en="Culture isn’t just preserved—it should be told and retold by everyone who knows where they came from."
      />
    )
  }
];

function SectionHeading({
  label,
  title,
  description
}: {
  label: string;
  title: React.ReactNode;
  description: React.ReactNode;
}) {
  return (
    <div className="section-heading">
      <p className="label-eyebrow">{label}</p>
      <h2 className="section-title">{title}</h2>
      <p className="section-copy section-copy-wide">{description}</p>
    </div>
  );
}

export default function Home() {
  return (
    <main className="scenic-page">
      <FloatingReadingBar
        items={readingItems}
        ctaHref="#final-cta"
        ctaLabel={<Bilingual zh="开始记录" en="Get started" />}
      />

      <div className="scenic-backdrop" />
      <div className="scenic-overlay" />

      <div className="landing-main">
        <div className="landing-stack">
          <section id="hero" className="glass-panel-strong landing-section hero-section">
            <div className="hero-grid">
              <div className="hero-copy-wrap">
                <p className="hero-slogan">Talk to your roots.</p>
                <h1 className="hero-title">
                  <Bilingual
                    zh={
                      <>
                        每一位老人，
                        <br />
                        都是一座未被记录的图书馆。
                      </>
                    }
                    en={
                      <>
                        Every elder
                        <br />
                        is an unrecorded library.
                      </>
                    }
                  />
                </h1>
                <p className="hero-copy">
                  <Bilingual
                    zh={
                      <>
                        GenRoot 用 AI 把一张旧照片变成开口的契机，
                        把一段口述变成可以永久保存、随时追问的家族记忆档案。
                        趁讲故事的人还在，现在就开始。
                      </>
                    }
                    en={
                      <>
                        GenRoot uses AI to turn a single old photo into a conversation starter,
                        and a spoken story into a lasting, searchable family archive.
                        While the storytellers are still here—start now.
                      </>
                    }
                  />
                </p>
                <div className="hero-actions">
                  <a href="#what-is-genroot" className="glass-button">
                    <Bilingual zh="了解 GenRoot" en="Explore GenRoot" />
                  </a>
                  <a href="#how-ai-helps" className="glass-button glass-button-ghost">
                    <Bilingual zh="查看使用流程" en="See how it works" />
                  </a>
                </div>
              </div>

              <div className="hero-aside">
                <div className="glass-panel hero-aside-card">
                  <p className="label-eyebrow">AI CONVERSATION STARTERS</p>
                  <h3 className="subhead">
                    <Bilingual
                      zh={
                        <>
                          上传一张照片，
                          <br />
                          AI 替你递出第一句话。
                        </>
                      }
                      en={
                        <>
                          Upload a photo,
                          <br />
                          AI helps you say the first line.
                        </>
                      }
                    />
                  </h3>
                  <p className="section-copy mt-4">
                    <Bilingual
                      zh={
                        <>
                          很多故事不是没人想听，而是不知道怎么开口。
                          GenRoot 分析照片背景，生成真正能让长辈打开话匣的问题。
                        </>
                      }
                      en={
                        <>
                          Many stories aren’t untold because nobody cares—people just don’t know how to begin.
                          GenRoot reads the context and suggests questions that open the conversation.
                        </>
                      }
                    />
                  </p>

                  <div className="tag-row" style={{ alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                      <span className="pill-tag">GUIZHOU · KAILI</span>
                      <span className="pill-tag">CRAFT · WAX DYE</span>
                    </div>
                    <img
                      src="/elder-craft.png"
                      alt="Wax-dye artisan in Guizhou"
                      style={{
                        width: "80px",
                        height: "60px",
                        objectFit: "cover",
                        borderRadius: "10px",
                        flexShrink: 0,
                        opacity: 0.92
                      }}
                    />
                  </div>

                  <div className="question-list">
                    {[
                      {
                        zh: "「这张照片是在哪里拍的？当时家里刚搬来吗？」",
                        en: "“Where was this photo taken? Had the family just moved here?”"
                      },
                      {
                        zh: "「照片里这件蜡染是你自己做的吗？谁教会你的？」",
                        en: "“Did you make the wax-dyed piece in the photo? Who taught you?”"
                      },
                      {
                        zh: "「那时候家里最常说的一句话是什么？」",
                        en: "“What was a phrase the family said most often back then?”"
                      }
                    ].map((item) => (
                      <div key={item.zh} className="glass-panel question-card">
                        <p className="section-copy">
                          <Bilingual zh={item.zh} en={item.en} />
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section
            id="why-this-matters"
            className="glass-panel landing-section narrative-section"
          >
            <SectionHeading
              label="WHY THIS MATTERS"
              title={
                <Bilingual
                  zh={
                    <>
                      很多文化的消失，
                      <br />
                      都是从一个普通的家庭开始的。
                    </>
                  }
                  en={
                    <>
                      Many cultures don’t disappear in museums—
                      <br />
                      they fade first at home.
                    </>
                  }
                />
              }
              description={
                <Bilingual
                  zh="我们总以为以后还来得及。可很多东西，往往就在一次次推迟里，悄悄失去了。"
                  en="We think there’s always more time. But so much is lost quietly—one postponement at a time."
                />
              }
            />

            <div className="narrative-grid narrative-grid-3">
              {whyCards.map((item) => (
                <article key={item.tag} className="glass-panel narrative-card">
                  <p className="pill-tag">{item.tag}</p>
                  <p className="section-copy mt-4">{item.body}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="what-is-genroot" className="glass-panel landing-section narrative-section">
            <SectionHeading
              label="WHAT IS GENROOT"
              title={
                <Bilingual
                  zh={
                    <>
                      不是录音工具，
                      <br />
                      是会生长的家族档案。
                    </>
                  }
                  en={
                    <>
                      Not a recorder.
                      <br />
                      A living family archive.
                    </>
                  }
                />
              }
              description={
                <Bilingual
                  zh="GenRoot 用 AI 把一张照片、一段口述、一次追问，整理成可搜索、可传承的家族记忆。"
                  en="GenRoot uses AI to turn photos, voices, and follow-up questions into a searchable archive you can pass down."
                />
              }
            />

            <div className="narrative-grid narrative-grid-2-wide">
              <div className="glass-panel-strong feature-lead">
                <p className="label-eyebrow">PRIVATE ARCHIVE</p>
                <h3 className="subhead">
                  <Bilingual
                    zh={
                      <>
                        不只是录音工具，
                        <br />
                        而是一座会持续生长的家族档案馆。
                      </>
                    }
                    en={
                      <>
                        More than recording—
                        <br />
                        a family archive that keeps growing.
                      </>
                    }
                  />
                </h3>
                <p className="section-copy mt-5">
                  <Bilingual
                    zh={
                      <>
                        每一段录音、每一张照片、每一份文字都会被 AI 整理进同一个叙事里，
                        慢慢拼出"我们从哪里来"的完整答案。
                      </>
                    }
                    en={
                      <>
                        Every recording, photo, and transcript is organized into one narrative,
                        gradually forming a fuller answer to “Where do we come from?”
                      </>
                    }
                  />
                </p>
              </div>

              <div className="narrative-grid narrative-grid-2">
                {productCards.map((item) => (
                  <article key={item.tag} className="glass-panel narrative-card narrative-card-compact">
                    <p className="pill-tag">{item.tag}</p>
                    <p className="section-copy mt-4">{item.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="how-ai-helps" className="glass-panel landing-section narrative-section">
            <SectionHeading
              label="HOW IT WORKS"
              title={<Bilingual zh="五步完成一段家族记忆的完整留存。" en="Capture a family memory in five steps." />}
              description={
                <Bilingual
                  zh="从上传照片到永久归档，整个流程由 AI 驱动，你只需要陪着家人聊天。"
                  en="From photo upload to permanent archive, AI handles the workflow—you just talk with your family."
                />
              }
            />

            <div className="narrative-grid narrative-grid-5">
              {aiSteps.map((item) => (
                <article key={item.step} className="glass-panel narrative-card narrative-card-compact">
                  <p className="pill-tag">STEP {item.step}</p>
                  <h3 className="subhead subhead-small">{item.title}</h3>
                  <p className="section-copy mt-4">{item.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="what-you-get" className="glass-panel landing-section narrative-section">
            <SectionHeading
              label="CORE FEATURES"
              title={
                <Bilingual
                  zh={
                    <>
                      留下来的，
                      <br />
                      是一套真正能用的家族记忆系统。
                    </>
                  }
                  en={
                    <>
                      What remains
                      <br />
                      is a usable family memory system.
                    </>
                  }
                />
              }
              description={
                <Bilingual
                  zh="可以回看、可以追问、可以传给下一代——不是一堆文件，而是一段活的家族历史。"
                  en="Replay, ask, pass it on—this isn’t a pile of files, but a living family history."
                />
              }
            />

            <div className="narrative-grid narrative-grid-2">
              {outcomes.map((item) => (
                <article key={item.tag} className="glass-panel narrative-card">
                  <p className="pill-tag">{item.tag}</p>
                  <h3 className="subhead subhead-small">{item.title}</h3>
                  <p className="section-copy mt-4">{item.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section
            id="designed-for-real-families"
            className="glass-panel landing-section narrative-section"
          >
            <SectionHeading
              label="FOR REAL FAMILIES"
              title={
                <Bilingual
                  zh={
                    <>
                      不是面向某类「用户」，
                      <br />
                      而是面对那些真正害怕来不及的时刻。
                    </>
                  }
                  en={
                    <>
                      Not for a “user segment”—
                      <br />
                      for moments when you fear it’s too late.
                    </>
                  }
                />
              }
              description={
                <Bilingual
                  zh="很多人不是不想记录，只是一直缺少一个合适的开始。"
                  en="Most people want to record—what they lack is a good way to begin."
                />
              }
            />

            <div className="narrative-grid narrative-grid-2">
              {scenarios.map((item) => (
                <article key={item.tag} className="glass-panel narrative-card">
                  <p className="pill-tag">{item.tag}</p>
                  <h3 className="subhead subhead-small">{item.title}</h3>
                  <p className="section-copy mt-4">{item.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section
            id="beyond-family-memory"
            className="glass-panel landing-section narrative-section"
          >
            <SectionHeading
              label="BEYOND THE FAMILY"
              title={
                <Bilingual
                  zh={
                    <>
                      当每个家庭都把记忆留下来，
                      <br />
                      留下来的就不只是家庭了。
                    </>
                  }
                  en={
                    <>
                      When every family keeps its memories,
                      <br />
                      what remains is bigger than family.
                    </>
                  }
                />
              }
              description={
                <Bilingual
                  zh="家庭记忆是文化的基本单元。被记录、被连接之后，它们可以重新成为公共文化遗产的一部分。"
                  en="Family memories are the building blocks of culture. Recorded and connected, they can become part of a shared heritage again."
                />
              }
            />

            <div className="narrative-grid narrative-grid-3">
              {beyondCards.map((item) => (
                <article key={item.tag} className="glass-panel narrative-card">
                  <p className="pill-tag">{item.tag}</p>
                  <p className="section-copy mt-4">{item.body}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="final-cta" className="glass-panel-strong landing-section final-section">
            <p className="label-eyebrow">GET STARTED</p>
            <h2 className="section-title">
              <Bilingual
                zh={
                  <>
                    如果你心里有一个人，
                    <br />
                    那现在就是开始记录的时候。
                  </>
                }
                en={
                  <>
                    If there’s someone on your mind,
                    <br />
                    now is the time to start.
                  </>
                }
              />
            </h2>
            <p className="section-copy section-copy-wide mt-6">
              <Bilingual
                zh={
                  <>
                    一张旧照片，就能让对话开始。
                    给家里的老人留下一段声音，也给下一代留下一条清晰的来路。
                  </>
                }
                en={
                  <>
                    One old photo can start the conversation.
                    Keep a voice for your elders—and a clear path of origin for the next generation.
                  </>
                }
              />
            </p>
            <div className="hero-actions">
              <a href="#hero" className="glass-button">
                <Bilingual zh="开始记录你的家族故事" en="Start recording your family story" />
              </a>
              <a href="mailto:hello@genroot.ai" className="glass-button glass-button-ghost">
                <Bilingual zh="联系我们，聊聊这件事" en="Contact us" />
              </a>
            </div>
          </section>
        </div>
      </div>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <img src="/icon.svg" alt="GenRoot" className="footer-logo" />
            <span className="footer-wordmark">GenRoot</span>
          </div>

          <div className="footer-links">
            <div className="footer-col">
              <p className="footer-heading">
                <Bilingual zh="产品" en="Product" />
              </p>
              <a href="#what-is-genroot">
                <Bilingual zh="功能介绍" en="Overview" />
              </a>
              <a href="#how-ai-helps">
                <Bilingual zh="使用流程" en="How it works" />
              </a>
              <a href="#what-you-get">
                <Bilingual zh="核心特性" en="Core features" />
              </a>
            </div>
            <div className="footer-col">
              <p className="footer-heading">
                <Bilingual zh="联系我们" en="Contact" />
              </p>
              <a href="mailto:hello@genroot.ai">hello@genroot.ai</a>
              <a href="#final-cta">
                <Bilingual zh="开始记录" en="Get started" />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 GenRoot. All rights reserved.</p>
          <p>
            <Bilingual zh="让每一个家族的故事被留下来。" en="Let every family story be kept." />
          </p>
        </div>
      </footer>
    </main>
  );
}
