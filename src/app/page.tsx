import Link from "next/link";
import { works, worksCandidates, worksFeatured } from "@/data/projects";
import { personalWorks } from "@/data/personal";
import { keywords, site } from "@/data/site";
import WorkIndex from "@/components/WorkIndex";
import PersonalWorks from "@/components/PersonalWorks";

/** 跑马灯内容重复两遍，配合 translate3d(-50%) 实现无缝循环 */
const marqueeTrack = [...keywords, ...keywords];

function SectionHead({
  id,
  eyebrow,
  title,
  note,
}: {
  id: string;
  eyebrow: string;
  title: string;
  note?: string;
}) {
  return (
    <div className="index-head rise">
      <div>
        <p className="u-mono section-eyebrow">{eyebrow}</p>
        <h2 id={id} className="index-head__title">
          {title}
        </h2>
      </div>
      {note ? <span className="u-mono">{note}</span> : null}
    </div>
  );
}

export default function Home() {
  return (
    <main id="main">
      {/* ============ ① 首屏 ============ */}
      <section id="home" className="hero" aria-label="作品集首页">
        {/* 纯渐变氛围层：不放底图，避免「先看片、后看人」的误读 */}
        <div className="hero__glow" aria-hidden="true" />

        <div className="wrap hero__inner">
          <div className="hero__copy">
            <p className="u-mono enter enter--1">{site.heroEyebrow}</p>
            <h1 className="hero__title enter enter--2" style={{ marginTop: 20 }}>
              {site.name}
            </h1>
            <p className="hero__role enter enter--2">
              {site.heroTitle.line1} · <em>{site.heroTitle.line2} {site.heroTitle.accent}</em>
            </p>
            <p className="hero__sub enter enter--3">{site.heroSub}</p>

            <div className="hero__facts enter enter--3" aria-label="关键信息">
              <div className="hero__fact">
                <b>{String(works.length).padStart(2, "0")}</b>
                <span>商业成片</span>
              </div>
              <div className="hero__fact">
                <b>全链路</b>
                <span>策划→拍摄→AIGC→成片</span>
              </div>
              <div className="hero__fact">
                <b>{String(personalWorks.length).padStart(2, "0")}</b>
                <span>个人作品</span>
              </div>
            </div>

            <div className="hero__actions enter enter--4">
              <a href="#projects" className="btn btn--solid">
                查看作品集
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12l7 7 7-7" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="hero__scroll" aria-hidden="true" />
      </section>

      {/* ============ 跑马灯：能力关键词 ============ */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {marqueeTrack.map((word, i) => (
            <span className="marquee__item" key={`${word}-${i}`}>
              {word}
            </span>
          ))}
        </div>
      </div>

      {/* ============ ② 作品集：封面卡片网格，倒序（最新在前） ============ */}
      <section id="projects" className="section" aria-labelledby="projects-title">
        <div className="wrap">
          <SectionHead
            id="projects-title"
            eyebrow="02 · WORKS"
            title="作品集"
            note={`精选 ${String(worksFeatured.length).padStart(2, "0")} 支 · 共 ${String(
              works.length
            ).padStart(2, "0")} 支成片`}
          />

          <WorkIndex works={worksFeatured} pool={worksCandidates} total={works.length} />
        </div>
      </section>

      {/* ============ ③ 个人作品：练习 / 情绪短片 / 长篇（商业线之外的另一条线） ============ */}
      <section id="personal" className="section" aria-labelledby="personal-title">
        <div className="wrap">
          <SectionHead
            id="personal-title"
            eyebrow="03 · PERSONAL"
            title="个人作品"
            note={`${String(personalWorks.length).padStart(2, "0")} 支 · 练习 / 短片 / 长篇`}
          />

          <PersonalWorks works={personalWorks} />
        </div>
      </section>

      {/* ============ ④ 技能 & 工具：四大类，标签速览 ============ */}
      <section id="skills" className="section" aria-labelledby="skills-title">
        <div className="wrap">
          <SectionHead
            id="skills-title"
            eyebrow="04 · SKILLS"
            title="技能 & 工具"
            note="标签速览"
          />

          <div className="skills-grid">
            {site.skills.map((group, i) => (
              <div
                className="skill-group rise"
                key={group.group}
                style={{ animationDelay: `${Math.min(i, 5) * 90}ms` }}
              >
                <h3 className="skill-group__title">{group.group}</h3>
                <div className="tag-list">
                  {group.items.map((item) => (
                    <span className="tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {/* 能力演示：AIGC 六步生产工作流（独立页） */}
            <Link href="/workflow" className="flow-entry rise">
              <span className="flow-entry__body">
                <span className="u-mono section-eyebrow">
                  AIGC PIPELINE · 能力演示
                </span>
                <span className="flow-entry__title">
                  从素材到成片的六步生产工作流
                </span>
                <span className="flow-entry__desc">
                  整理资料 → 策划脚本 → 确定主场景 → 拆卖点分镜 → 精修生视频 → 后期成片。
                  一套可重复执行、可沉淀资产的标准动作。
                </span>
              </span>
              <span className="flow-entry__cta">
                查看完整工作流
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
