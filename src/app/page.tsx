"use client";

import React, { useState } from "react";
import siteData from "../../content/site-data.json";
import {
  Cpu,
  Cog,
  Code2,
  Download,
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  Award,
  Briefcase,
  GraduationCap,
  HeartHandshake,
  Users,
  ChevronRight,
  Settings,
  CheckCircle2,
} from "lucide-react";

export default function PortfolioPage() {
  const [activeDomain, setActiveDomain] = useState<string>("機械設計");
  const [timelineFilter, setTimelineFilter] = useState<string>("全部");
  const [bioLang, setBioLang] = useState<"zh" | "en">("zh");

  const { hero, domains, projects, education, timeline, resumeWeb } = siteData;

  const filteredProjects = projects.filter((p) => p.category === activeDomain);
  const filteredTimeline =
    timelineFilter === "全部"
      ? timeline
      : timeline.filter((t) => t.type === timelineFilter);

  const getDomainIcon = (id: string) => {
    switch (id) {
      case "mech":
        return <Cog className="w-7 h-7 text-sky-400" />;
      case "semi":
        return <Cpu className="w-7 h-7 text-emerald-400" />;
      default:
        return <Code2 className="w-7 h-7 text-indigo-400" />;
    }
  };

  const getTimelineIcon = (type: string) => {
    switch (type) {
      case "工讀實習":
        return <Briefcase className="w-4 h-4 text-sky-400" />;
      case "專業證照":
        return <Award className="w-4 h-4 text-amber-400" />;
      case "領導幹部":
        return <Users className="w-4 h-4 text-indigo-400" />;
      default:
        return <HeartHandshake className="w-4 h-4 text-emerald-400" />;
    }
  };

  const handleDomainSelect = (domainTitle: string) => {
    if (domainTitle.includes("機械")) setActiveDomain("機械設計");
    else if (domainTitle.includes("半導體")) setActiveDomain("半導體");
    else setActiveDomain("資訊相關");
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-200 font-sans selection:bg-sky-500/30">
      {/* 頂部導覽列 */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0B1120]/85 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="#" className="font-bold text-lg tracking-wide text-white flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse" />
            {hero.name} <span className="text-slate-400 font-normal text-sm hidden sm:inline">| {hero.enName}</span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            <a href="#domains" className="hover:text-sky-400 transition">三大領域</a>
            <a href="#projects" className="hover:text-sky-400 transition">專案作品</a>
            <a href="#experience" className="hover:text-sky-400 transition">學經歷時間軸</a>
            <a href="#resume" className="hover:text-sky-400 transition">網頁版履歷</a>
            <a href="#contact" className="hover:text-sky-400 transition">聯絡方式</a>
            <a href="/shop" className="hover:text-sky-400 transition">商城</a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={hero.pdfUrl}
              download
              className="inline-flex items-center gap-1.5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-xs sm:text-sm px-3.5 py-2 rounded-lg transition shadow-lg shadow-sky-500/20"
            >
              <Download className="w-4 h-4" />
              下載 PDF 履歷
            </a>
            <a
              href="/shop"
              className="md:hidden inline-flex items-center text-xs text-slate-200 bg-slate-800/70 hover:bg-slate-700 rounded-lg border border-slate-700 px-3 py-2 transition"
            >
              商城
            </a>
            <a
              href="/admin"
              title="管理者後台登入"
              className="p-2 text-slate-400 hover:text-white bg-slate-800/70 hover:bg-slate-700 rounded-lg border border-slate-700 transition"
            >
              <Settings className="w-4 h-4" />
            </a>
          </div>
        </div>
      </header>

      {/* 1. 首頁 Hero 區塊 */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-20">
        <div className="flex flex-col-reverse md:flex-row items-center gap-10 md:gap-14">
          <div className="flex-1 space-y-6 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-300 text-xs font-medium">
              高科大機械系 × 雙主修電子系 × 台積電半導體學程
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight">
              {hero.tagline}
            </h1>
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl">
              {hero.subTagline}
            </p>

            {/* 快速聯絡按鈕 */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
              <a
                href={`mailto:${hero.contacts.email}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sm text-white transition"
              >
                <Mail className="w-4 h-4 text-sky-400" />
                {hero.contacts.email}
              </a>
              <a
                href={hero.contacts.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sm text-white transition"
              >
                <Github className="w-4 h-4 text-slate-300" />
                GitHub
              </a>
              <a
                href={hero.contacts.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sm text-white transition"
              >
                <Linkedin className="w-4 h-4 text-sky-400" />
                LinkedIn
              </a>
              <a
                href={hero.contacts.job104}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sm text-amber-300 transition"
              >
                <ExternalLink className="w-4 h-4" />
                104 履歷
              </a>
            </div>
          </div>

          {/* 個人專業照片 */}
          <div className="relative shrink-0">
            <div className="w-48 h-48 sm:w-60 sm:h-60 rounded-2xl overflow-hidden border-2 border-sky-500/40 shadow-2xl shadow-sky-500/10 bg-slate-800">
              <img
                src={hero.avatar}
                alt={hero.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="absolute -bottom-3 -right-3 bg-[#131C31] border border-slate-700 px-3.5 py-1.5 rounded-xl text-xs font-medium text-emerald-400 shadow-lg">
              ● Open to Internships
            </div>
          </div>
        </div>

        {/* 三個領域入口卡片 */}
        <div id="domains" className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
          {domains.map((domain) => (
            <button
              key={domain.id}
              onClick={() => handleDomainSelect(domain.title)}
              className="group text-left p-6 rounded-2xl bg-[#131C31] border border-slate-800 hover:border-sky-500/50 transition-all hover:-translate-y-1 shadow-lg"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                  {getDomainIcon(domain.id)}
                </div>
                <span className="text-xs text-slate-400 group-hover:text-sky-400 inline-flex items-center gap-1 transition">
                  查看專案 <ChevronRight className="w-4 h-4" />
                </span>
              </div>
              <h2 className="text-xl font-bold text-white mb-2">{domain.title}</h2>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">{domain.summary}</p>
              <div className="flex flex-wrap gap-1.5">
                {domain.skills.split(",").map((skill, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 border border-slate-800"
                  >
                    {skill.trim()}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 2. 作品集專區（機械、半導體、資訊分頁 + 5段式標準結構） */}
      <section id="projects" className="bg-[#0E1629] border-y border-slate-800/80 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">跨域實戰專案作品集</h2>
              <p className="text-slate-400 text-sm mt-2">
                依工程履歷標準結構呈現：背景 → 我的角色 → 做法 → 數據成果 → 反思
              </p>
            </div>

            {/* 領域分頁切換器 */}
            <div className="inline-flex p-1 rounded-xl bg-slate-900 border border-slate-800 self-start">
              {["機械設計", "半導體", "資訊相關"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveDomain(tab)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    activeDomain === tab
                      ? "bg-sky-500 text-slate-950 shadow"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* 專案列表 */}
          <div className="space-y-8">
            {filteredProjects.map((project, index) => (
              <article
                key={index}
                className="rounded-2xl bg-[#131C31] border border-slate-800 overflow-hidden shadow-xl"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* 左側：專案視覺與亮點數據 */}
                  <div className="lg:col-span-4 bg-slate-900/70 p-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800">
                    <div>
                      <span className="inline-block text-xs font-medium px-2.5 py-1 rounded-md bg-sky-500/15 text-sky-300 border border-sky-500/30 mb-3">
                        {project.period}
                      </span>
                      <h3 className="text-xl font-bold text-white leading-snug mb-4">
                        {project.title}
                      </h3>
                      <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 aspect-video mb-4">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                      <div className="text-xs text-emerald-300 font-medium mb-1 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" /> 核心量化指標
                      </div>
                      <div className="text-sm font-bold text-white">
                        {project.metricHighlight}
                      </div>
                    </div>
                  </div>

                  {/* 右側：五段式標準工程結構 */}
                  <div className="lg:col-span-8 p-6 sm:p-8 space-y-4 text-sm leading-relaxed">
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 pb-3 border-b border-slate-800/80">
                      <span className="sm:col-span-2 font-bold text-sky-400">① 背景</span>
                      <p className="sm:col-span-10 text-slate-300">{project.background}</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 pb-3 border-b border-slate-800/80">
                      <span className="sm:col-span-2 font-bold text-sky-400">② 我的角色</span>
                      <p className="sm:col-span-10 text-slate-200 font-medium">{project.role}</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 pb-3 border-b border-slate-800/80">
                      <span className="sm:col-span-2 font-bold text-sky-400">③ 做法</span>
                      <p className="sm:col-span-10 text-slate-300">{project.approach}</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 pb-3 border-b border-slate-800/80 bg-emerald-950/20 -mx-3 px-3 py-2 rounded-lg">
                      <span className="sm:col-span-2 font-bold text-emerald-400">④ 數據成果</span>
                      <p className="sm:col-span-10 text-emerald-100 font-medium">{project.results}</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 pt-1">
                      <span className="sm:col-span-2 font-bold text-amber-400">⑤ 反思</span>
                      <p className="sm:col-span-10 text-slate-300">{project.reflection}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 學歷、社團、工讀、領導、證照與志願服務時間軸 */}
      <section id="experience" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        {/* 學歷卡片 */}
        <div className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 flex items-center gap-2.5">
            <GraduationCap className="w-7 h-7 text-sky-400" /> 學歷背景
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {education.map((edu, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#131C31] border border-slate-800 space-y-2"
              >
                <div className="text-xs font-medium text-sky-400">{edu.period}</div>
                <h3 className="text-lg font-bold text-white">{edu.school}</h3>
                <div className="text-sm font-medium text-emerald-300">{edu.major}</div>
                <p className="text-sm text-slate-400 pt-2 leading-relaxed">{edu.details}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 綜合時間軸 */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                經歷、證照與志願服務時間軸
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                涵蓋無塵室實習、校園工讀、社團領導、志願服務與專業技術證照
              </p>
            </div>

            {/* 類別篩選器 */}
            <div className="flex flex-wrap gap-2">
              {["全部", "工讀實習", "領導幹部", "專業證照", "社團與志工"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setTimelineFilter(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                    timelineFilter === cat
                      ? "bg-sky-500/20 border-sky-400 text-sky-300"
                      : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="relative border-l-2 border-slate-800 ml-3 sm:ml-4 space-y-8 pl-6 sm:pl-8">
            {filteredTimeline.map((item, idx) => (
              <div key={idx} className="relative">
                <span className="absolute -left-[33px] sm:-left-[41px] top-1 w-6 h-6 rounded-full bg-slate-900 border-2 border-slate-700 flex items-center justify-center">
                  {getTimelineIcon(item.type)}
                </span>
                <div className="p-5 rounded-2xl bg-[#131C31] border border-slate-800 hover:border-slate-700 transition">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="text-xs font-semibold text-sky-400">{item.date}</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      {item.type}
                    </span>
                    <span className="text-xs text-slate-400">｜ {item.organization}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 網頁版履歷 & PDF 下載區 */}
      <section id="resume" className="bg-[#0E1629] border-t border-slate-800 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">網頁版完整自傳與履歷</h2>
              <p className="text-slate-400 text-sm mt-1">支援中英文切換檢視，或一鍵下載精簡版 PDF</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="inline-flex p-1 rounded-lg bg-slate-900 border border-slate-800">
                <button
                  onClick={() => setBioLang("zh")}
                  className={`px-3 py-1 rounded text-xs font-medium transition ${
                    bioLang === "zh" ? "bg-slate-700 text-white" : "text-slate-400"
                  }`}
                >
                  中文自傳
                </button>
                <button
                  onClick={() => setBioLang("en")}
                  className={`px-3 py-1 rounded text-xs font-medium transition ${
                    bioLang === "en" ? "bg-slate-700 text-white" : "text-slate-400"
                  }`}
                >
                  English Summary
                </button>
              </div>

              <a
                href={hero.pdfUrl}
                download
                className="inline-flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs sm:text-sm px-4 py-2 rounded-lg transition"
              >
                <Download className="w-4 h-4" />
                下載 PDF
              </a>
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-[#131C31] border border-slate-800 whitespace-pre-line text-slate-300 leading-loose text-sm sm:text-base">
            {bioLang === "zh" ? resumeWeb.zhBio : resumeWeb.enSummary}
          </div>
        </div>
      </section>

      {/* 5. 頁尾與聯絡方式 */}
      <footer id="contact" className="border-t border-slate-800 py-12 bg-[#080D19]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <div className="text-lg font-bold text-white">{hero.name} ({hero.enName})</div>
            <div className="text-xs text-slate-400 mt-1">
              歡迎透過 Email 或 LinkedIn 聯繫實習、產學合作與工程職缺機會
            </div>
            {hero.contacts.phone && (
              <div className="text-xs text-slate-400 mt-2">
                電話：{hero.contacts.phone}
                {hero.contacts.phoneNote && <span className="text-slate-500">（{hero.contacts.phoneNote}）</span>}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
            <a href={`mailto:${hero.contacts.email}`} className="text-slate-300 hover:text-sky-400">
              Email
            </a>
            <span className="text-slate-700">|</span>
            <a href={hero.contacts.github} target="_blank" rel="noreferrer" className="text-slate-300 hover:text-sky-400">
              GitHub
            </a>
            <span className="text-slate-700">|</span>
            <a href={hero.contacts.linkedin} target="_blank" rel="noreferrer" className="text-slate-300 hover:text-sky-400">
              LinkedIn
            </a>
            <span className="text-slate-700">|</span>
            <a href={hero.contacts.job104} target="_blank" rel="noreferrer" className="text-slate-300 hover:text-amber-400">
              104 人力銀行
            </a>
            <span className="text-slate-700">|</span>
            <a href="/shop" className="text-slate-300 hover:text-sky-400">
              商城
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}