"use client"

import Image from "next/image"
import { useMemo, useState } from "react"
import { motion, type Variants } from "framer-motion"
import PresentationLayout from "@/components/presentation/presentation-layout"
import schoolLogoImage from "../../images/logo-essai (1).jpg"
import companyLogoImage from "../../images/linsoft1.png"
import pdfExample1 from "../../images/pdf1.png"
import pdfExample2 from "../../images/pdf2.png"
import pdfExample3 from "../../images/pdf3.png"
import pdfExample4 from "../../images/pdf4.png"
import adocExample from "../../images/txt.png"
import beforeDoclingImage from "../../images/before_docling.png"
import afterDoclingImage from "../../images/after_docling.png"
import adocBeforeImage from "../../images/txt_before - Copy.png"
import markdownAfterImage from "../../images/markdown.png"
import lightRagImage from "../../images/lightrag.png"
import kgImage from "../../images/KG.png"
import vmContainersImage from "../../images/From Virtual Machines to Containers.png"
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  BrainCircuit,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  FileText,
  GitBranch,
  Globe2,
  KeyRound,
  Layers3,
  Lock,
  MapPin,
  Network,
  PlayCircle,
  Route,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  Workflow,
  XCircle,
} from "lucide-react"

const projectTitle = "Microservices-Based Hybrid RAG System for OpenShift Documentation"
const platform = "OpenShift Container Platform 4.21"
const student = "Mouadh El Aydi"

type Metric = { label: string; value: string; note?: string }
type Step = { label: string; note?: string; icon?: React.ElementType; tone?: string }

const container: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.08 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45 } },
}

const conceptColors = {
  user: { border: "border-slate-300", bg: "bg-slate-50", text: "text-slate-900", icon: "text-slate-800", glow: "rgba(15,23,42,.18)" },
  data: { border: "border-blue-300/60", bg: "bg-blue-50", text: "text-blue-900", icon: "text-blue-700", glow: "rgba(37,99,235,.18)" },
  processing: { border: "border-teal-300/60", bg: "bg-teal-50", text: "text-teal-900", icon: "text-teal-700", glow: "rgba(13,148,136,.18)" },
  llm: { border: "border-purple-300/60", bg: "bg-purple-50", text: "text-purple-900", icon: "text-purple-700", glow: "rgba(126,34,206,.18)" },
  graph: { border: "border-green-300/70", bg: "bg-green-50", text: "text-green-900", icon: "text-green-700", glow: "rgba(22,163,74,.2)" },
  vector: { border: "border-cyan-300/70", bg: "bg-cyan-50", text: "text-cyan-900", icon: "text-cyan-700", glow: "rgba(8,145,178,.2)" },
  scoring: { border: "border-amber-300/70", bg: "bg-amber-50", text: "text-amber-950", icon: "text-amber-700", glow: "rgba(217,119,6,.2)" },
  security: { border: "border-rose-300/70", bg: "bg-rose-50", text: "text-rose-950", icon: "text-rose-700", glow: "rgba(225,29,72,.18)" },
  deploy: { border: "border-red-300/70", bg: "bg-red-50", text: "text-red-950", icon: "text-red-700", glow: "rgba(185,28,28,.18)" },
  success: { border: "border-emerald-300/70", bg: "bg-emerald-50", text: "text-emerald-950", icon: "text-emerald-700", glow: "rgba(5,150,105,.18)" },
} as const

type Concept = keyof typeof conceptColors

function TechBadge({ label, icon: Icon, concept = "data" }: { label: string; icon?: React.ElementType; concept?: Concept }) {
  const tone = conceptColors[concept]
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-md border ${tone.border} ${tone.bg} px-2.5 py-1 text-xs font-bold ${tone.text}`}>
      {Icon && <Icon className={`h-3.5 w-3.5 ${tone.icon}`} />}
      {label}
    </span>
  )
}

function ConceptNode({ label, note, icon: Icon = Layers3, concept = "data", delay = 0, centered = false }: { label: string; note?: string; icon?: React.ElementType; concept?: Concept; delay?: number; centered?: boolean }) {
  const tone = conceptColors[concept]
  return (
    <motion.div
      variants={item}
      whileHover={{ y: -3, scale: 1.02 }}
      animate={{ boxShadow: [`0 0 0 ${tone.glow}`, `0 0 24px ${tone.glow}`, `0 0 0 ${tone.glow}`] }}
      transition={{ duration: 2.6, repeat: Infinity, delay }}
      className={`rounded-lg border ${tone.border} ${tone.bg} ${centered ? "min-h-[108px] p-2" : "p-3"} shadow-md shadow-slate-200/70`}
    >
      <div className={centered ? "flex h-full min-h-[90px] flex-col items-center justify-center gap-2 text-center" : "flex items-center gap-2"}>
        <div className="rounded-md bg-white/75 p-2 shadow-sm">
          <Icon className={`h-5 w-5 ${tone.icon}`} />
        </div>
        <p className={`${centered ? "whitespace-normal break-words text-center text-sm leading-tight" : "text-base leading-5"} font-black ${tone.text}`}>{label}</p>
      </div>
      {note && <p className="mt-2 text-sm leading-5 text-slate-600">{note}</p>}
    </motion.div>
  )
}

function SlideShell({ eyebrow, title, subtitle, children, hidePlatformBadge = false, backup = false }: { eyebrow?: string; title?: string; subtitle?: string; children: React.ReactNode; hidePlatformBadge?: boolean; backup?: boolean }) {
  return (
    <section className="presentation-light h-full w-full overflow-hidden bg-[#f8fafc] text-slate-900">
      <div className="absolute inset-0 opacity-70" style={{ backgroundImage: "linear-gradient(#0f172a0d 1px, transparent 1px), linear-gradient(90deg, #0f172a0d 1px, transparent 1px)", backgroundSize: "36px 36px" }} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_14%,rgba(0,125,170,0.13),transparent_34%),radial-gradient(circle_at_88%_76%,rgba(210,0,0,0.09),transparent_32%),linear-gradient(135deg,rgba(255,255,255,0.96),rgba(241,245,249,0.90))]" />
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col px-6 py-5 md:px-10 md:py-7">
        {(eyebrow || title) && (
          <header className="mb-4 flex items-end justify-between gap-4 border-b border-slate-200 pb-3">
            <div>
              {eyebrow && <p className="text-sm font-semibold uppercase tracking-[0.18em] text-red-700">{eyebrow}</p>}
              {title && <h1 className="mt-1 text-3xl font-bold tracking-normal text-slate-950 md:text-5xl">{title}</h1>}
              {subtitle && <p className="mt-1 text-base font-semibold text-slate-600 md:text-lg">{subtitle}</p>}
            </div>
            {backup ? (
              <div className="hidden rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-right text-sm font-bold text-amber-900 shadow-sm md:block">
                Backup slide — Q&amp;A
              </div>
            ) : !hidePlatformBadge && (
              <div className="hidden rounded-md border border-slate-200 bg-white/85 px-3 py-2 text-right text-sm font-semibold text-slate-600 shadow-sm md:block">
                {platform}
              </div>
            )}
          </header>
        )}
        <motion.div variants={container} initial="hidden" animate="show" className="min-h-0 flex-1">
          {children}
        </motion.div>
      </div>
    </section>
  )
}

function GlassCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      variants={item}
      whileHover={{ y: -3, scale: 1.01 }}
      className={`rounded-lg border border-slate-200 bg-white/90 p-4 text-slate-900 shadow-lg shadow-slate-200/70 backdrop-blur ${className}`}
    >
      {children}
    </motion.div>
  )
}

function MetricGrid({ metrics, className = "grid-cols-2 md:grid-cols-4" }: { metrics: Metric[]; className?: string }) {
  return (
    <div className={`grid gap-3 ${className}`}>
      {metrics.map((metric) => (
        <GlassCard key={metric.label} className="min-h-24">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">{metric.label}</p>
          <p className="mt-2 text-4xl font-bold text-slate-950">{metric.value}</p>
          {metric.note && <p className="mt-1 text-sm leading-5 text-slate-600">{metric.note}</p>}
        </GlassCard>
      ))}
    </div>
  )
}

function FlowNode({ step, delay = 0, active = true }: { step: Step; delay?: number; active?: boolean }) {
  const Icon = step.icon ?? Layers3
  return (
    <motion.div
      variants={item}
      animate={active ? { boxShadow: ["0 0 0 rgba(0,125,170,0)", "0 0 22px rgba(0,125,170,0.22)", "0 0 0 rgba(0,125,170,0)"] } : undefined}
      transition={{ duration: 2.4, repeat: Infinity, delay }}
      whileHover={{ y: -4, scale: 1.03 }}
      className={`relative min-h-24 rounded-lg border bg-white/95 p-3 shadow-md shadow-slate-200/80 ${step.tone ?? "border-blue-300/45"}`}
    >
      <div className="flex items-center gap-2">
        <div className="rounded-md bg-cyan-50 p-2">
          <Icon className="h-5 w-5 text-cyan-700" />
        </div>
        <p className="text-base font-bold text-slate-900">{step.label}</p>
      </div>
      {step.note && <p className="mt-2 text-sm leading-5 text-slate-600">{step.note}</p>}
      <motion.div className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-red-600" animate={{ scale: [1, 1.8, 1], opacity: [0.25, 1, 0.25] }} transition={{ duration: 1.8, repeat: Infinity, delay }} />
    </motion.div>
  )
}

function AnimatedArrow({ delay = 0, vertical = false }: { delay?: number; vertical?: boolean }) {
  return (
    <div className={`relative ${vertical ? "h-8 w-1" : "h-1 w-10"} flex-none rounded-full bg-slate-300`}>
      <motion.div
        className={`absolute rounded-full bg-cyan-600 ${vertical ? "h-3 w-1" : "h-1 w-4"}`}
        animate={vertical ? { top: ["0%", "75%", "0%"] } : { left: ["0%", "70%", "0%"] }}
        transition={{ duration: 1.4, repeat: Infinity, delay }}
      />
      <ArrowRight className={`absolute text-cyan-700 ${vertical ? "left-1/2 top-full h-4 w-4 -translate-x-1/2 rotate-90" : "-right-3 -top-1.5 h-4 w-4"}`} />
    </div>
  )
}

function PipelineRow({ steps, compact = false, nodeClassName }: { steps: Step[]; compact?: boolean; nodeClassName?: string }) {
  return (
    <div className={`flex items-center gap-3 ${compact ? "scale-[0.96] origin-left" : ""}`}>
      {steps.map((step, index) => (
        <div key={`${step.label}-${index}`} className="flex items-center gap-3">
          <div className={nodeClassName ?? (compact ? "w-36" : "w-44")}><FlowNode step={step} delay={index * 0.22} /></div>
          {index < steps.length - 1 && <AnimatedArrow delay={index * 0.18} />}
        </div>
      ))}
    </div>
  )
}

function MiniFlow({ steps }: { steps: Step[] }) {
  return (
    <div className="flex min-w-0 items-stretch gap-2">
      {steps.map((step, index) => {
        const Icon = step.icon ?? Layers3
        return (
          <div key={`${step.label}-${index}`} className="flex min-w-0 flex-1 items-center gap-2">
            <motion.div variants={item} whileHover={{ y: -2 }} className="flex min-h-24 min-w-0 flex-1 flex-col items-center justify-center rounded-lg border border-blue-200 bg-white/95 p-2.5 text-center shadow-md shadow-slate-200/80">
              <div className="mb-1 rounded-md bg-cyan-50 p-1.5">
                <Icon className="h-4 w-4 text-cyan-700" />
              </div>
              <p className="whitespace-pre-line break-words text-sm font-bold leading-4 text-slate-900">{step.label}</p>
              {step.note && <p className="mt-2 text-sm leading-4 text-slate-600">{step.note}</p>}
            </motion.div>
            {index < steps.length - 1 && (
              <div className="relative h-1 w-5 flex-none rounded-full bg-slate-300">
                <motion.div className="absolute h-1 w-2 rounded-full bg-cyan-600" animate={{ left: ["0%", "60%", "0%"] }} transition={{ duration: 1.4, repeat: Infinity, delay: index * 0.18 }} />
                <ArrowRight className="absolute -right-2 -top-1.5 h-4 w-4 text-cyan-700" />
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

function CompactGraphFlow({ steps }: { steps: Step[] }) {
  return (
    <div className="flex w-full min-w-0 items-stretch gap-2">
      {steps.map((step, index) => {
        const Icon = step.icon ?? Layers3
        return (
          <div key={`${step.label}-${index}`} className="flex min-w-0 flex-1 items-center gap-2">
            <motion.div
              variants={item}
              whileHover={{ y: -2 }}
              className="min-h-[5.25rem] min-w-0 flex-1 rounded-lg border border-blue-200 bg-white/95 p-2.5 shadow-md shadow-slate-200/80"
            >
              <div className="flex items-center gap-2">
                <div className="flex-none rounded-md bg-cyan-50 p-1.5">
                  <Icon className="h-4 w-4 text-cyan-700" />
                </div>
                <p className="text-sm font-bold leading-5 text-slate-900">{step.label}</p>
              </div>
            </motion.div>
            {index < steps.length - 1 && (
              <div className="relative h-1 w-4 flex-none rounded-full bg-slate-300">
                <motion.div className="absolute h-1 w-2 rounded-full bg-cyan-600" animate={{ left: ["0%", "50%", "0%"] }} transition={{ duration: 1.4, repeat: Infinity, delay: index * 0.18 }} />
                <ArrowRight className="absolute -right-2 -top-1.5 h-4 w-4 text-cyan-700" />
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

function Zone({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={item} className={`relative rounded-xl border border-blue-200 bg-blue-50/45 p-3 shadow-sm ${className}`}>
      <div className="absolute -top-3 left-4 rounded-md border border-blue-200 bg-white px-3 py-1 text-sm font-bold uppercase tracking-wider text-blue-800 shadow-sm">
        {title}
      </div>
      {children}
    </motion.div>
  )
}

function SectionDivider({ number, title, subtitle }: { number: string; title: string; subtitle: string }) {
  return (
    <SlideShell>
      <div className="grid h-full place-items-center">
        <motion.div variants={item} className="relative w-full max-w-5xl">
          <motion.div className="absolute -left-10 -top-10 h-28 w-28 rounded-full border border-cyan-300/45 bg-cyan-50/60" animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.75, 0.35] }} transition={{ repeat: Infinity, duration: 3 }} />
          <p className="text-8xl font-black leading-none text-red-600/15 md:text-9xl">{number}</p>
          <h1 className="mt-2 text-5xl font-bold tracking-normal text-slate-950 md:text-7xl">{title}</h1>
          <p className="mt-5 max-w-3xl text-2xl leading-9 text-slate-700">{subtitle}</p>
          <motion.div className="mt-8 h-1 w-56 rounded-full bg-red-600" initial={{ scaleX: 0, originX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8 }} />
        </motion.div>
      </div>
    </SlideShell>
  )
}

function FinalSectionDivider() {
  const themes = [
    { label: "Limitations", icon: XCircle, concept: "security" as Concept },
    { label: "Perspectives", icon: Sparkles, concept: "data" as Concept },
    { label: "Conclusion", icon: CheckCircle2, concept: "success" as Concept },
  ]

  return (
    <SlideShell>
      <div className="grid h-full place-items-center">
        <motion.div variants={item} className="relative w-full max-w-5xl">
          <motion.div className="absolute -left-10 -top-10 h-28 w-28 rounded-full border border-cyan-300/45 bg-cyan-50/60" animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.75, 0.35] }} transition={{ repeat: Infinity, duration: 3 }} />
          <p className="text-8xl font-black leading-none text-red-600/15 md:text-9xl">07</p>
          <h1 className="mt-2 text-5xl font-bold tracking-normal text-slate-950 md:text-7xl">Limitations and Conclusion</h1>
          <p className="mt-4 max-w-4xl text-2xl leading-9 text-slate-700">Current boundaries, future perspectives, and final summary</p>

          <div className="mt-7 grid max-w-4xl grid-cols-3 gap-3">
            {themes.map(({ label, icon: Icon, concept }) => {
              const tone = conceptColors[concept]
              return (
                <motion.div key={label} variants={item} className={`flex items-center gap-3 rounded-lg border ${tone.border} ${tone.bg} px-4 py-3 shadow-sm`}>
                  <Icon className={`h-6 w-6 flex-none ${tone.icon}`} />
                  <span className={`text-lg font-bold ${tone.text}`}>{label}</span>
                </motion.div>
              )
            })}
          </div>

          <div className="mt-5 flex max-w-4xl items-center gap-4 text-sm font-bold uppercase tracking-[0.14em] text-slate-600">
            <span>Results</span>
            <div className="relative h-0.5 flex-1 overflow-hidden bg-slate-300">
              <motion.div className="absolute inset-y-0 w-20 bg-gradient-to-r from-transparent via-cyan-600 to-transparent" animate={{ x: ["-100%", "600%"] }} transition={{ repeat: Infinity, duration: 2.4, ease: "linear" }} />
            </div>
            <ArrowRight className="h-5 w-5 text-cyan-700" />
            <span>Future Work</span>
          </div>
        </motion.div>
      </div>
    </SlideShell>
  )
}

function Table({ headers, rows, highlight }: { headers: string[]; rows: string[][]; highlight?: string }) {
  return (
    <motion.div variants={item} className="overflow-hidden rounded-lg border border-slate-200 bg-white/95 shadow-lg shadow-slate-200/80">
      <table className="w-full text-left text-base">
        <thead className="bg-[#0b2a4a] text-white">
          <tr>{headers.map((h) => <th key={h} className="px-5 py-4 text-base font-extrabold tracking-wide text-white">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className={highlight && row[0].includes(highlight) ? "bg-cyan-50" : "border-t border-slate-200"}>
              {row.map((cell, index) => <td key={`${row[0]}-${cell}`} className={`px-4 py-3 ${index === 0 ? "font-bold text-slate-950" : "text-slate-700"}`}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  )
}

function CompactTable({ headers, rows, highlight }: { headers: string[]; rows: string[][]; highlight?: string }) {
  return (
    <motion.div variants={item} className="overflow-hidden rounded-lg border border-slate-200 bg-white/95 shadow-md shadow-slate-200/70">
      <table className="w-full text-left text-sm">
        <thead className="bg-[#0b2a4a] text-white">
          <tr>{headers.map((h) => <th key={h} className="px-2.5 py-2 text-xs font-extrabold tracking-wide text-white">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className={highlight && row[0].includes(highlight) ? "bg-cyan-50" : "border-t border-slate-200"}>
              {row.map((cell, index) => <td key={`${row[0]}-${cell}`} className={`px-2.5 py-1.5 ${index === 0 ? "font-bold text-slate-950" : "text-slate-700"}`}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  )
}

function Hero({ onStart }: { onStart: () => void }) {
  return (
    <section className="presentation-light h-full w-full overflow-hidden bg-[#f8fafc] text-slate-900">
      <div className="absolute inset-0 opacity-70" style={{ backgroundImage: "linear-gradient(#0f172a0d 1px, transparent 1px), linear-gradient(90deg, #0f172a0d 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(210,0,0,0.12),transparent_34%),radial-gradient(circle_at_88%_18%,rgba(0,125,170,0.13),transparent_28%),linear-gradient(135deg,rgba(255,255,255,0.95),rgba(241,245,249,0.9))]" />
      <motion.div variants={container} initial="hidden" animate="show" className="relative z-10 flex h-full flex-col px-8 py-8 md:px-14">
        <motion.div variants={item} className="flex items-start justify-between gap-6">
          <div className="text-base font-semibold uppercase tracking-[0.18em] text-slate-600">ESSAI Graduation Project</div>
            <div className="flex items-center gap-4">
            <div className="text-base font-semibold uppercase tracking-[0.18em] text-slate-600">2026</div>
            <div className="flex items-center gap-5 rounded-xl border border-slate-200 bg-white/90 p-3 shadow-md shadow-slate-200/70 backdrop-blur md:gap-7 md:p-4">
              <div className="relative h-14 w-28 md:h-16 md:w-36"><Image src={schoolLogoImage} alt="ESSAI school logo" fill className="object-contain" /></div>
              <div className="h-9 w-px bg-slate-200" />
              <div className="relative h-14 w-28 md:h-16 md:w-36"><Image src={companyLogoImage} alt="Linsoft company logo" fill className="object-contain" /></div>
            </div>
          </div>
        </motion.div>

        <div className="grid flex-1 items-center">
          <div className="max-w-5xl">
            <motion.p variants={item} className="text-base font-semibold uppercase tracking-[0.2em] text-red-700">Linsoft Hosted Project</motion.p>
            <motion.h1 variants={item} className="mt-5 text-5xl font-bold tracking-normal text-slate-950 md:text-7xl">
              Microservices-Based Hybrid RAG System for
              <span className="block text-red-700">OpenShift Documentation</span>
            </motion.h1>
            <motion.p variants={item} className="mt-6 max-w-3xl text-2xl leading-9 text-slate-700">
              Production-ready AI documentation assistant for {platform}, grounded only in official Red Hat documentation.
            </motion.p>
            <motion.div variants={item} className="mt-8 flex flex-wrap gap-3 text-base text-slate-700">
              {["Student: Mouadh El Aydi", "Host company: Linsoft", "ESSAI / Engineering School of Statistics and Information Analysis"].map((badge) => (
                <span key={badge} className="rounded-md border border-slate-200 bg-white/90 px-4 py-2 shadow-sm backdrop-blur">{badge}</span>
              ))}
            </motion.div>
            <motion.button variants={item} onClick={onStart} className="mt-10 inline-flex items-center gap-2 rounded-md bg-red-700 px-6 py-3 text-base font-bold text-white shadow-lg shadow-red-200 hover:bg-red-600">
              <PlayCircle className="h-5 w-5" /> Start presentation
            </motion.button>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

function LinsoftCompanySlide() {
  const activities = [
    ["Open-source solutions", GitBranch],
    ["Cloud and DevOps", Cloud],
    ["Red Hat / OpenShift expertise", Server],
    ["Enterprise support", ShieldCheck],
  ] as const

  return (
    <SlideShell eyebrow="Host Company" title="Host Company: Linsoft">
      <div className="mx-auto grid h-full w-full max-w-[1200px] items-center gap-6 md:grid-cols-[0.86fr_1.14fr]">
        <div className="grid content-center gap-4">
          <GlassCard className="p-5">
            <div className="mb-4 flex items-center gap-4">
              <div className="relative h-16 w-40 flex-none">
                <Image src={companyLogoImage} alt="Linsoft logo" fill className="object-contain" priority />
              </div>
              <div className="h-10 w-px bg-slate-200" />
              <TechBadge label="Tunisian technology integrator" icon={MapPin} concept="deploy" />
            </div>
            <p className="text-lg font-semibold leading-7 text-slate-700">
              Linsoft is a Tunisian open-source and cloud infrastructure integrator recognized for its work around Red Hat technologies and enterprise platforms. The project addresses a real operational need: helping engineers navigate complex OpenShift documentation faster and more reliably.
            </p>
          </GlassCard>
          <div className="grid grid-cols-2 gap-3">
            {activities.map(([label, Icon]) => (
              <GlassCard key={label} className="flex min-h-24 items-center gap-3 p-4">
                <div className="rounded-md bg-cyan-50 p-2.5"><Icon className="h-5 w-5 text-cyan-700" /></div>
                <h2 className="text-base font-bold leading-5 text-slate-900">{label}</h2>
              </GlassCard>
            ))}
          </div>
        </div>

        <GlassCard className="relative overflow-hidden p-5">
          <div className="mb-3 flex items-center justify-between gap-4">
            <div><p className="text-sm font-bold uppercase tracking-wide text-slate-500">International presence</p><h2 className="mt-1 text-xl font-black text-slate-950">Global open-source and cloud expertise</h2></div>
            <div className="relative h-10 w-28"><Image src={companyLogoImage} alt="Linsoft" fill className="object-contain" /></div>
          </div>
          <div className="relative h-[48vh] min-h-[340px] overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 900 470" role="img" aria-label="Generic world map showing Linsoft in Tunisia and international technology connections">
              <g fill="#dbe4ea" stroke="#cbd5e1" strokeWidth="2">
                <path d="M72 124 130 78l92 8 48 36-24 42-65 6-38 36-52-22-31-31Z" />
                <path d="m230 220 48 10 30 55-16 86-31 48-25-42 9-62-28-52Z" />
                <path d="m385 103 48-31 64 12 28 29-32 27-66 4-39-17Z" />
                <path d="m438 164 62-11 55 38 19 62-29 91-46 55-44-50-16-78-31-45Z" />
                <path d="m520 102 91-29 113 18 82 49-21 53-73-2-54 36-76-23-48-45Z" />
                <path d="m735 314 54-23 58 29 12 43-45 29-66-13-24-35Z" />
              </g>
              <g fill="none" stroke="#0e7490" strokeWidth="2" strokeDasharray="7 7" opacity="0.6">
                <motion.path d="M475 190 Q340 86 190 135" animate={{ pathLength: [0.15, 1, 0.15], opacity: [0.25, 0.75, 0.25] }} transition={{ duration: 3.2, repeat: Infinity }} />
                <motion.path d="M475 190 Q610 80 740 145" animate={{ pathLength: [0.15, 1, 0.15], opacity: [0.25, 0.75, 0.25] }} transition={{ duration: 3.2, repeat: Infinity, delay: 0.5 }} />
                <motion.path d="M475 190 Q650 270 790 340" animate={{ pathLength: [0.15, 1, 0.15], opacity: [0.25, 0.75, 0.25] }} transition={{ duration: 3.2, repeat: Infinity, delay: 1 }} />
              </g>
              <g>
                <motion.circle cx="475" cy="190" r="11" fill="#b91c1c" animate={{ r: [8, 14, 8], opacity: [0.65, 1, 0.65] }} transition={{ duration: 2, repeat: Infinity }} />
                <circle cx="190" cy="135" r="6" fill="#0e7490" opacity="0.75" />
                <circle cx="740" cy="145" r="6" fill="#0e7490" opacity="0.75" />
                <circle cx="790" cy="340" r="6" fill="#0e7490" opacity="0.75" />
              </g>
              <g transform="translate(493 171)"><rect width="100" height="32" rx="6" fill="white" stroke="#fecaca" /><text x="12" y="21" fontSize="15" fontWeight="700" fill="#7f1d1d">Tunisia</text></g>
            </svg>
            <div className="absolute bottom-4 left-4 right-4 rounded-md border border-white/80 bg-white/90 px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm backdrop-blur">
              Linsoft combines local expertise with international open-source and cloud experience.
            </div>
          </div>
          <p className="mt-3 text-xs leading-5 text-slate-500">Only the verified Tunisian base is labelled; other nodes illustrate international technology collaboration rather than office locations.</p>
        </GlassCard>
      </div>
    </SlideShell>
  )
}

function Outline({ onNavigate }: { onNavigate: (slide: number) => void }) {
  const sections = [
    ["Problem and Proposed Solution", 3],
    ["Data and Ingestion", 7],
    ["Hybrid RAG Architecture", 19],
    ["OpenShift Deployment", 26],
    ["Benchmark Results", 30],
    ["Limitations and Conclusion", 34],
  ] as const
  return (
    <SlideShell eyebrow="Defense-ready narrative" title="Table of Contents">
      <div className="mx-auto grid h-full w-full max-w-5xl content-center gap-4 md:grid-cols-3">
        {sections.map(([label, target], index) => (
          <motion.button key={label} variants={item} whileHover={{ y: -4, scale: 1.015 }} onClick={() => onNavigate(target)} className="min-h-32 rounded-lg border border-slate-200 bg-white/90 p-4 text-left shadow-md shadow-slate-200/70 backdrop-blur">
            <p className="text-sm font-bold text-red-700">0{index + 1}</p>
            <h2 className="mt-2 text-xl font-bold leading-6 text-slate-950">{label}</h2>
          </motion.button>
        ))}
      </div>
    </SlideShell>
  )
}

function ProblemSlides() {
  return (
    <SlideShell eyebrow="Problem & Solution" title="OpenShift Documentation Is Large, Fragmented, and Structural">
      <div className="grid h-full items-center gap-5 md:grid-cols-[0.9fr_1.1fr]">
        <MetricGrid className="grid-cols-2" metrics={[
          { label: "PDF manuals", value: "34" },
          { label: "Pages", value: "5,500+" },
          { label: "AsciiDoc files", value: "~5,000" },
          { label: "Manual search", value: "30 min to hours" },
        ]} />
        <div className="grid gap-3">
          {[
            "Engineers search across networking, security, storage, configuration, observability, and CLI guides.",
            "Keyword search fails when the exact Red Hat terminology is unknown.",
            "Vector-only RAG flattens relationships such as Route -> Service -> Pod.",
            "LLMs can hallucinate when retrieval is incomplete or structurally wrong.",
          ].map((text) => (
            <GlassCard key={text} className="flex items-start gap-3">
              <AlertTriangle className="mt-1 h-5 w-5 flex-none text-red-300" />
              <p className="text-lg leading-7 text-slate-200">{text}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </SlideShell>
  )
}

function StructureExample() {
  return (
    <SlideShell eyebrow="Problem & Solution" title="Why Topology-Aware Retrieval Matters">
      <div className="grid h-full items-center gap-5 md:grid-cols-2">
        <GlassCard className="border-red-300/30 bg-red-950/20">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-200">Example question</p>
          <h2 className="mt-4 text-4xl font-bold">How does a Route reach a Pod in OpenShift?</h2>
        </GlassCard>
        <div className="space-y-4">
          <GlassCard>
            <p className="mb-4 text-sm font-semibold text-slate-400">Correct structure</p>
            <PipelineRow steps={[{ label: "Route", icon: Route }, { label: "Service", icon: Network }, { label: "Pod", icon: Server }]} />
          </GlassCard>
          <GlassCard className="border-red-400/30">
            <p className="text-sm font-semibold text-slate-400">Naive wrong answer</p>
            <p className="mt-2 text-2xl font-bold text-red-200">A Route directly manages Pod IPs.</p>
          </GlassCard>
        </div>
      </div>
    </SlideShell>
  )
}

function ProposedSolution() {
  return (
    <SlideShell eyebrow="Problem & Solution" title="Hybrid RAG With Quality Control">
      <div className="flex h-full flex-col justify-center gap-4 pt-8 md:pt-12">
        <div className="grid gap-4 md:grid-cols-3">
          <GlassCard><Network className="h-9 w-9 text-red-300" /><h2 className="mt-3 text-2xl font-bold">Neo4j Knowledge Graph</h2><p className="mt-2 text-slate-300">Captures topology and component relationships.</p></GlassCard>
          <GlassCard><Database className="h-9 w-9 text-red-300" /><h2 className="mt-3 text-2xl font-bold">Qdrant Vector Store</h2><p className="mt-2 text-slate-300">Retrieves semantic and procedural context.</p></GlassCard>
          <GlassCard><ShieldCheck className="h-9 w-9 text-red-300" /><h2 className="mt-3 text-2xl font-bold">LLM Judge Loop</h2><p className="mt-2 text-slate-300">Scores groundedness and triggers correction.</p></GlassCard>
        </div>
        <div>
          <Table headers={["Approach", "Structural queries", "Semantic search", "Quality control", "Hallucination risk"]} highlight="Hybrid" rows={[
            ["Keyword Search", "None", "Exact match only", "None", "Frequent"],
            ["Vector-only RAG", "Weak", "Good", "None", "Common"],
            ["Graph-only RAG", "Excellent", "Poor", "None", "Still possible"],
            ["Hybrid RAG", "Excellent", "Excellent", "Judge + correction loop", "Minimized"],
          ]} />
        </div>
      </div>
    </SlideShell>
  )
}

function DataSources() {
  return (
    <SlideShell eyebrow="Data & Ingestion" title="Official OpenShift Knowledge Base">
      <div className="relative grid h-full content-center gap-4 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-35">
          <svg className="h-full w-full" viewBox="0 0 1000 520" preserveAspectRatio="none">
            {[["120","80","310","170"],["310","170","470","90"],["470","90","650","210"],["310","170","520","300"],["520","300","780","250"],["650","210","880","120"],["520","300","720","410"]].map(([x1,y1,x2,y2], i) => (
              <motion.line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(248,113,113,.45)" strokeWidth="1.2" animate={{ opacity: [0.15, 0.55, 0.15] }} transition={{ repeat: Infinity, duration: 2.5, delay: i * 0.2 }} />
            ))}
            {[[120,80],[310,170],[470,90],[650,210],[520,300],[780,250],[880,120],[720,410]].map(([cx,cy], i) => (
              <motion.circle key={i} cx={cx} cy={cy} r="5" fill="rgba(248,113,113,.75)" animate={{ r: [4, 8, 4], opacity: [0.25, 0.75, 0.25] }} transition={{ repeat: Infinity, duration: 2.2, delay: i * 0.16 }} />
            ))}
          </svg>
        </div>
        <MetricGrid metrics={[
          { label: "PDF manuals", value: "34" },
          { label: "Documentation pages", value: "5,500+" },
          { label: "AsciiDoc files", value: "~5,000" },
          { label: "Target release", value: "4.21", note: platform },
        ]} />
        <GlassCard className="relative">
          <div className="grid items-center gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
            <FlowNode step={{ label: "PDF manuals + ADOC files", note: "Official OpenShift docs", icon: FileText }} />
            <AnimatedArrow />
            <FlowNode step={{ label: "Markdown corpus", note: "Normalized source", icon: FileCode2 }} delay={0.2} />
            <AnimatedArrow delay={0.2} />
            <FlowNode step={{ label: "LightRAG", note: "Graph + vector ingestion", icon: Sparkles }} delay={0.4} />
            <AnimatedArrow delay={0.4} />
            <FlowNode step={{ label: "Neo4j + Qdrant", note: "Hybrid knowledge base", icon: Database }} delay={0.6} />
          </div>
        </GlassCard>
        <div className="grid gap-4 md:grid-cols-2">
          <GlassCard><h2 className="text-xl font-bold">Relationship-rich documents</h2><p className="mt-2 text-slate-300">20 relationship-rich PDFs plus all ADOC files feed LightRAG, Neo4j, and Qdrant.</p></GlassCard>
          <GlassCard><h2 className="text-xl font-bold">Procedural documents</h2><p className="mt-2 text-slate-300">14 procedural PDFs are chunked and embedded directly into Qdrant.</p></GlassCard>
        </div>
      </div>
    </SlideShell>
  )
}

function PdfComplexity() {
  const examples = [
    { src: pdfExample1, label: "Table" },
    { src: pdfExample2, label: "Architecture diagram + text" },
    { src: pdfExample3, label: "Code block" },
    { src: pdfExample4, label: "Architecture diagram" },
  ]
  return (
    <SlideShell eyebrow="Data & Ingestion" title="OpenShift PDF Documentation Complexity">
      <div className="grid h-full grid-rows-[1fr_auto] gap-3">
        <div className="grid min-h-0 gap-3 md:grid-cols-4">
          {examples.map((example, index) => (
            <GlassCard key={example.label} className="min-h-0 p-3">
              <div className="relative h-[54vh] overflow-hidden rounded-md border border-white/10 bg-white p-1">
                <Image src={example.src} alt={example.label} fill className="object-contain" sizes="25vw" />
              </div>
              <p className="mt-2 text-center text-sm font-bold text-red-100">{example.label}</p>
            </GlassCard>
          ))}
        </div>
        <GlassCard className="py-3 text-center">
          <p className="text-lg font-semibold text-slate-200">The corpus is not simple plain text: it includes structured tables, commands, YAML/code blocks, and visual architecture diagrams.</p>
        </GlassCard>
      </div>
    </SlideShell>
  )
}

function AsciiDocSource() {
  return (
    <SlideShell eyebrow="Data & Ingestion" title="AsciiDoc Source Files">
      <div className="grid h-full items-center gap-5 md:grid-cols-[1.1fr_0.9fr]">
        <GlassCard className="min-h-0">
          <div className="mb-3 flex items-center gap-2 rounded-md border border-white/10 bg-slate-900/80 px-3 py-2 text-xs text-slate-300">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-yellow-400" />
            <span className="h-3 w-3 rounded-full bg-green-400" />
            <span className="ml-2 font-mono">openshift-docs/source.adoc</span>
          </div>
          <div className="relative h-[58vh] overflow-hidden rounded-md border border-white/10 bg-white">
            <Image src={adocExample} alt="AsciiDoc source example" fill className="object-cover object-top" sizes="55vw" />
          </div>
        </GlassCard>
        <div className="grid gap-3">
          {[
            ["Structured source format", "Headings, attributes, directives, and semantic sections."],
            ["Includes and references", "ADOC content links across reusable modules and assemblies."],
            ["Requires normalization", "Source syntax must be converted into clean Markdown."],
            ["Markdown before ingestion", "Processed consistently with extracted PDF content."],
          ].map(([title, text]) => (
            <GlassCard key={title}>
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-2 text-slate-300">{text}</p>
            </GlassCard>
          ))}
          <GlassCard className="border-red-300/30 bg-red-950/20">
            <p className="text-base font-semibold text-red-100">AsciiDoc files are converted into normalized Markdown so they can be processed consistently with the extracted PDF content.</p>
          </GlassCard>
        </div>
      </div>
    </SlideShell>
  )
}

function BeforeAfterSlide({
  title,
  leftTitle,
  leftCaption,
  leftImage,
  centerTitle,
  centerLabels,
  rightTitle,
  rightCaption,
  rightImage,
  emphasizeRight = false,
}: {
  title: string
  leftTitle: string
  leftCaption: string
  leftImage: typeof beforeDoclingImage
  centerTitle: string
  centerLabels: string[]
  rightTitle: string
  rightCaption: string
  rightImage: typeof beforeDoclingImage
  emphasizeRight?: boolean
}) {
  return (
    <SlideShell eyebrow="Data & Ingestion" title={title}>
      <div className={`grid h-full items-center gap-4 ${emphasizeRight ? "md:grid-cols-[0.72fr_0.34fr_1.34fr]" : "md:grid-cols-[1fr_0.42fr_1fr]"}`}>
        <GlassCard className="min-h-0">
          <h2 className="mb-3 text-xl font-bold">{leftTitle}</h2>
          <div className={`relative overflow-hidden rounded-md border border-white/10 bg-white ${emphasizeRight ? "h-[50vh]" : "h-[56vh]"}`}>
            <Image src={leftImage} alt={leftTitle} fill className="object-contain" sizes="40vw" />
          </div>
          <p className="mt-3 text-sm leading-5 text-slate-300">{leftCaption}</p>
        </GlassCard>

        <motion.div variants={item} className="grid place-items-center gap-3">
          <motion.div
            className="rounded-xl border border-red-300/30 bg-red-500/10 p-4 text-center shadow-[0_0_34px_rgba(248,113,113,.22)]"
            animate={{ boxShadow: ["0 0 8px rgba(248,113,113,.15)", "0 0 34px rgba(248,113,113,.45)", "0 0 8px rgba(248,113,113,.15)"] }}
            transition={{ repeat: Infinity, duration: 2.2 }}
          >
            <Workflow className="mx-auto h-8 w-8 text-red-200" />
            <h3 className="mt-2 text-lg font-bold">{centerTitle}</h3>
            <div className="mt-3 grid gap-2">
              {centerLabels.map((label) => <span key={label} className="rounded-md bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200">{label}</span>)}
            </div>
          </motion.div>
          <div className="hidden md:block"><AnimatedArrow delay={0.2} /></div>
          <div className="md:hidden"><AnimatedArrow vertical delay={0.2} /></div>
        </motion.div>

        <GlassCard className={`min-h-0 ${emphasizeRight ? "p-5" : ""}`}>
          <h2 className="mb-3 text-xl font-bold">{rightTitle}</h2>
          <div className={`relative overflow-hidden rounded-md border border-slate-200 bg-white ${emphasizeRight ? "h-[62vh]" : "h-[56vh]"}`}>
            <Image src={rightImage} alt={rightTitle} fill className="object-contain" sizes={emphasizeRight ? "55vw" : "40vw"} />
          </div>
          <p className="mt-3 text-sm leading-5 text-slate-300">{rightCaption}</p>
        </GlassCard>
      </div>
    </SlideShell>
  )
}

function PdfExtractionBeforeAfter() {
  return (
    <BeforeAfterSlide
      title="PDF Extraction: Before and After Docling + VLM"
      leftTitle="Before: Original PDF Page"
      leftCaption="Complex source page with text, tables, code blocks, and diagrams."
      leftImage={beforeDoclingImage}
      centerTitle="Docling + Qwen2.5-VL"
      centerLabels={["layout parsing", "Markdown extraction", "image captioning"]}
      rightTitle="After: Enriched Markdown"
      rightCaption="Structured Markdown enriched with VLM-generated descriptions for visual content."
      rightImage={afterDoclingImage}
      emphasizeRight
    />
  )
}

function AsciiDocBeforeAfter() {
  return (
    <BeforeAfterSlide
      title="AsciiDoc Conversion: Before and After Custom Converter"
      leftTitle="Before: Raw AsciiDoc Source"
      leftCaption="AsciiDoc contains directives, includes, attributes, cross-references, and code snippets."
      leftImage={adocBeforeImage}
      centerTitle="Custom Converter"
      centerLabels={["normalize headings", "remove directives", "preserve code", "standardize Markdown"]}
      rightTitle="After: Normalized Markdown"
      rightCaption="Clean Markdown ready for LightRAG ingestion and vector embedding."
      rightImage={markdownAfterImage}
    />
  )
}

function DocumentExtraction() {
  return (
    <SlideShell eyebrow="Data & Ingestion" title="Document Extraction: Docling + Qwen2.5-VL">
      <div className="grid h-full content-center gap-5">
        <PipelineRow steps={[
          { label: "PDF manuals", note: "34 manuals / 5,500+ pages", icon: FileText },
          { label: "Docling", note: "Headings, tables, code blocks, figure placeholders", icon: Workflow },
          { label: "Qwen2.5-VL", note: "Architecture diagram and image captions", icon: BrainCircuit },
          { label: "Clean Markdown", note: "Unified ingestion format", icon: FileCode2 },
        ]} />
        <div className="grid gap-4 md:grid-cols-3">
          <GlassCard><h3 className="text-xl font-bold">Preserve structure</h3><p className="mt-2 text-slate-300">Headings, tables, command blocks, and page hierarchy stay visible to retrieval.</p></GlassCard>
          <GlassCard><h3 className="text-xl font-bold">Describe visuals</h3><p className="mt-2 text-slate-300">Architecture images become natural-language context instead of being ignored.</p></GlassCard>
          <GlassCard><h3 className="text-xl font-bold">Normalize formats</h3><p className="mt-2 text-slate-300">PDF and ADOC sources converge into the same Markdown processing path.</p></GlassCard>
        </div>
      </div>
    </SlideShell>
  )
}

function IngestionPipeline() {
  const packet = (delay: number, className = "") => (
    <motion.div className={`absolute h-3 w-3 rounded-full bg-teal-600 shadow-[0_0_16px_rgba(13,148,136,.35)] ${className}`} animate={{ x: ["0%", "92%", "0%"], opacity: [0.25, 1, 0.25] }} transition={{ duration: 4.6, repeat: Infinity, delay }} />
  )

  return (
    <SlideShell eyebrow="Data Extraction & Ingestion Pipeline" title="From PDFs and ADOC to Graph + Vector Stores">
      <div className="mx-auto grid h-full w-full max-w-[1180px] grid-rows-[1fr_auto] gap-4">
        <GlassCard className="relative overflow-hidden p-5">
          <div className="grid h-full min-h-[430px] gap-4 md:grid-cols-[1fr_0.8fr_1fr]">
            <div className="grid content-center gap-4">
              <Zone title="PDF lane" className="bg-blue-50/70">
                <div className="relative grid gap-3 pt-2">
                  {packet(0)}
                  <ConceptNode label="34 PDF manuals" note="5,500+ pages" icon={FileText} concept="data" />
                  <ConceptNode label="Docling + Qwen2.5-VL" note="layout, tables, captions" icon={Workflow} concept="processing" delay={0.2} />
                </div>
              </Zone>
              <Zone title="ADOC lane" className="bg-teal-50/70">
                <div className="relative grid gap-3 pt-2">
                  {packet(0.8)}
                  <ConceptNode label="~5,000 ADOC files" note="source documentation" icon={FileCode2} concept="processing" />
                  <ConceptNode label="Custom converter" note="normalized Markdown" icon={Code2} concept="processing" delay={0.2} />
                </div>
              </Zone>
            </div>

            <div className="grid place-items-center">
              <motion.div className="relative grid h-64 w-64 place-items-center rounded-full border-2 border-teal-300 bg-white shadow-lg shadow-teal-100" animate={{ scale: [1, 1.03, 1] }} transition={{ repeat: Infinity, duration: 3 }}>
                <FileCode2 className="h-14 w-14 text-teal-700" />
                <p className="mt-2 text-center text-2xl font-black text-teal-900">Markdown Corpus</p>
                <div className="mt-2 flex flex-wrap justify-center gap-1.5">
                  <TechBadge label="merge" concept="processing" />
                  <TechBadge label="classify" concept="scoring" />
                </div>
              </motion.div>
            </div>

            <div className="grid content-center gap-4">
              <Zone title="Relationship-rich output" className="bg-green-50/70">
                <div className="grid gap-3 pt-2">
                  <ConceptNode label="LightRAG extraction" note="entities + relationships" icon={Sparkles} concept="llm" />
                  <ConceptNode label="Neo4j graph" note="24,102 nodes / 40,488 rels" icon={Network} concept="graph" delay={0.2} />
                </div>
              </Zone>
              <Zone title="Procedural output" className="bg-cyan-50/70">
                <div className="grid gap-3 pt-2">
                  <ConceptNode label="BGE embeddings" note="1,024 dimensions" icon={BrainCircuit} concept="vector" />
                  <ConceptNode label="Qdrant store" note="42,000 chunks" icon={Database} concept="vector" delay={0.2} />
                </div>
              </Zone>
            </div>
          </div>
        </GlassCard>

        <MetricGrid className="grid-cols-4 md:grid-cols-8" metrics={[
          { label: "PDFs", value: "34" },
          { label: "Pages", value: "5,500+" },
          { label: "ADOC", value: "~5,000" },
          { label: "Nodes", value: "24,102" },
          { label: "Rels", value: "40,488" },
          { label: "Types", value: "1,100+" },
          { label: "Chunks", value: "42,000" },
          { label: "BGE dims", value: "1,024" },
        ]} />
      </div>
    </SlideShell>
  )
}

function WhatIsLightRag() {
  const bullets = [
    "Document segmentation",
    "LLM-based entity and relationship extraction",
    "Entity normalization and deduplication",
    "Graph indexing in Neo4j",
    "Vector indexing in Qdrant",
  ]
  return (
    <SlideShell eyebrow="Data & Ingestion" title="What is LightRAG?">
      <div className="grid h-full items-center gap-5 md:grid-cols-[1fr_1fr]">
        <GlassCard className="min-h-0">
          <div className="relative h-[62vh] overflow-hidden rounded-lg border border-white/10 bg-white/5">
            <Image src={lightRagImage} alt="LightRAG architecture" fill className="object-contain p-3" sizes="50vw" />
          </div>
        </GlassCard>
        <div className="grid gap-3">
          <GlassCard>
            <p className="text-lg leading-7 text-slate-200">
              LightRAG is the ingestion and indexing engine used to transform the OpenShift documentation corpus into a hybrid knowledge base. It extracts entities and relationships, builds a knowledge graph, and stores semantic chunks in a vector database.
            </p>
          </GlassCard>
          <div className="grid gap-2">
            {bullets.map((bullet, index) => (
              <GlassCard key={bullet} className="flex items-center gap-3 py-3">
                <Sparkles className={`h-5 w-5 ${index < 2 ? "text-red-300" : index < 4 ? "text-purple-300" : "text-cyan-300"}`} />
                <span className="font-semibold text-slate-100">{bullet}</span>
              </GlassCard>
            ))}
          </div>
          <GlassCard className="border-red-300/30 bg-red-950/20">
            <p className="font-bold text-red-100">LightRAG connects unstructured documentation to graph-based and vector-based retrieval.</p>
          </GlassCard>
        </div>
      </div>
    </SlideShell>
  )
}

function LightRagPipeline() {
  const rels = ["Route -> targets -> Service", "Service -> selects -> Pod", "PVC -> bound to -> PersistentVolume", "SCC -> restricts -> Pod", "NetworkPolicy -> controls -> traffic"]
  return (
    <SlideShell eyebrow="LightRAG Internal Pipeline" title="Automatic Graph and Vector Construction" hidePlatformBadge>
      <div className="mx-auto grid h-full w-full max-w-[1160px] items-center gap-7 md:grid-cols-[minmax(0,0.64fr)_minmax(330px,0.34fr)]">
        <GlassCard className="min-w-0 p-4">
          <div className="mb-3 flex flex-wrap gap-2">
            <TechBadge label="LightRAG" icon={Sparkles} concept="llm" />
            <TechBadge label="Neo4j" icon={Network} concept="graph" />
            <TechBadge label="Qdrant" icon={Database} concept="vector" />
          </div>
          <div className="grid items-center gap-2 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]">
            <ConceptNode label="Markdown Document" icon={FileCode2} concept="processing" centered />
            <AnimatedArrow />
            <ConceptNode label="Chunker" icon={Layers3} concept="data" delay={0.15} centered />
            <AnimatedArrow delay={0.15} />
            <ConceptNode label="LLM Extraction" icon={Bot} concept="llm" delay={0.3} centered />
            <AnimatedArrow delay={0.3} />
            <ConceptNode label="Entity + Relation Extraction" icon={GitBranch} concept="graph" delay={0.45} centered />
          </div>
          <div className="mt-4 grid grid-cols-6 gap-2">
            {["chunk 01", "chunk 02", "chunk 03", "entity", "relation", "metadata"].map((label, index) => (
              <motion.div key={label} variants={item} animate={{ y: [0, -5, 0], opacity: [0.55, 1, 0.55] }} transition={{ duration: 2, repeat: Infinity, delay: index * 0.12 }} className="rounded-md border border-slate-200 bg-white px-2 py-3 text-center text-[10px] font-semibold text-slate-700 shadow-sm">
                {label}
              </motion.div>
            ))}
          </div>
          <div className="mt-4 grid items-center gap-2 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]">
            <ConceptNode label="Normalization / Dedup" icon={Sparkles} concept="llm" delay={0.25} />
            <AnimatedArrow delay={0.25} />
            <ConceptNode label="Neo4j Graph Upsert" icon={Network} concept="graph" delay={0.45} />
            <AnimatedArrow delay={0.45} />
            <ConceptNode label="Qdrant Vector Upsert" icon={Database} concept="vector" delay={0.65} />
          </div>
        </GlassCard>
        <div className="grid min-h-0 content-center gap-2">
          <GlassCard className="min-h-0 p-3">
            <h2 className="mb-2 text-lg font-bold text-slate-900">Mini extracted graph</h2>
            <div className="relative h-36 rounded-lg border border-emerald-200 bg-emerald-50/70">
              {["Route", "Service", "Pod", "PVC", "PV", "SCC"].map((n, i) => (
                <motion.div key={n} variants={item} animate={{ boxShadow: ["0 0 0 rgba(16,185,129,0)", "0 0 18px rgba(16,185,129,.22)", "0 0 0 rgba(16,185,129,0)"] }} transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.25 }} className="absolute rounded-full border border-emerald-300 bg-white px-2.5 py-1.5 text-[11px] font-bold text-emerald-900 shadow-sm" style={{ left: `${14 + (i % 3) * 32}%`, top: `${18 + Math.floor(i / 3) * 42}%` }}>{n}</motion.div>
              ))}
              <motion.div className="absolute left-[25%] top-[31%] h-0.5 w-[35%] bg-emerald-500" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.6 }} />
              <motion.div className="absolute left-[57%] top-[31%] h-0.5 w-[25%] bg-emerald-500" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.6, delay: 0.3 }} />
            </div>
            <div className="mt-2 grid gap-1 text-[11px] text-slate-700">
              {rels.map((r) => <div key={r} className="rounded-md bg-emerald-50 px-2 py-1 ring-1 ring-emerald-100">{r}</div>)}
            </div>
          </GlassCard>
          <GlassCard className="min-h-0 p-3">
            <h2 className="mb-2 text-lg font-bold text-slate-900">Vector store output</h2>
            <div className="grid grid-cols-2 gap-2">
              <FlowNode step={{ label: "Document chunks", icon: Layers3 }} delay={0.1} />
              <FlowNode step={{ label: "1024-dim BGE embeddings", icon: BrainCircuit, tone: "border-blue-300/45" }} delay={0.3} />
              <FlowNode step={{ label: "Qdrant collection", icon: Database, tone: "border-cyan-300/45" }} delay={0.5} />
              <FlowNode step={{ label: "Semantic retrieval", icon: Search, tone: "border-cyan-300/45" }} delay={0.7} />
            </div>
            <div className="pointer-events-none relative -mt-[6.2rem] mb-10 h-[4.8rem]">
              <motion.div className="absolute left-[25%] top-4 h-0.5 w-[48%] bg-cyan-300" animate={{ opacity: [0.25, 1, 0.25] }} transition={{ repeat: Infinity, duration: 1.5 }} />
              <motion.div className="absolute left-[25%] top-[4.3rem] h-0.5 w-[48%] bg-cyan-300" animate={{ opacity: [0.25, 1, 0.25] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.35 }} />
              <motion.div className="absolute left-1/2 top-[1.55rem] h-8 w-0.5 bg-cyan-300" animate={{ opacity: [0.25, 1, 0.25] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.7 }} />
            </div>
            <div className="mt-1 grid grid-cols-8 gap-1">
              {Array.from({ length: 24 }).map((_, i) => (
                <motion.div key={i} className="h-2 rounded-full bg-cyan-300/40" animate={{ opacity: [0.25, 0.9, 0.25] }} transition={{ repeat: Infinity, duration: 1.8, delay: i * 0.04 }} />
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </SlideShell>
  )
}

function KnowledgeGraphStats() {
  return (
    <SlideShell eyebrow="Knowledge Graph Statistics" title="Neo4j Structural Knowledge Base">
      <div className="mx-auto grid h-full w-full max-w-6xl items-center gap-5 md:grid-cols-[minmax(0,0.55fr)_minmax(430px,0.45fr)]">
        <div className="grid min-w-0 gap-4">
          <MetricGrid className="grid-cols-2" metrics={[
            { label: "Neo4j nodes", value: "24,102" },
            { label: "Relationships", value: "40,488" },
            { label: "Entity types", value: "1,100+" },
            { label: "Graph depth", value: "2-hop", note: "Current traversal" },
          ]} />
          <GlassCard>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-400">Example relationship path</p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {["Route", "targets", "Service", "selects", "Pod"].map((label, index) => (
                <div key={label} className="flex items-center gap-2">
                  <div className={`rounded-md border px-3 py-2 text-sm font-bold ${index % 2 === 0 ? "border-green-300/40 bg-green-500/10 text-green-100" : "border-white/10 bg-white/5 text-slate-300"}`}>
                    {label}
                  </div>
                  {index < 4 && <ArrowRight className="h-4 w-4 text-green-300" />}
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
        <GlassCard className="min-h-0 border-green-300/20 p-4">
          <div className="relative h-[56vh] min-h-[360px] overflow-hidden rounded-lg border border-white/10 bg-black/40 shadow-[0_0_34px_rgba(134,239,172,.16)]">
            <Image src={kgImage} alt="Neo4j Browser view of extracted OpenShift knowledge graph" fill className="object-contain p-2" sizes="45vw" />
          </div>
          <p className="mt-3 text-center text-sm font-semibold text-green-100">Neo4j Browser view of the extracted OpenShift knowledge graph.</p>
        </GlassCard>
      </div>
    </SlideShell>
  )
}

function VectorStoreStats() {
  const vectorSteps = [
    { label: "Document chunks", icon: Layers3, concept: "data" as Concept },
    { label: "BGE embeddings", icon: BrainCircuit, concept: "vector" as Concept },
    { label: "Qdrant collection", icon: Database, concept: "vector" as Concept },
    { label: "Semantic retrieval", icon: Search, concept: "processing" as Concept },
  ]

  return (
    <SlideShell eyebrow="Vector Store Statistics" title="Qdrant Semantic Retrieval Store">
      <div className="grid h-full content-center gap-5">
        <MetricGrid className="grid-cols-2 md:grid-cols-4" metrics={[
          { label: "Qdrant chunks", value: "42,000" },
          { label: "Embedding model", value: "BGE", note: "BAAI/bge-large-en-v1.5" },
          { label: "Embedding size", value: "1,024d" },
          { label: "LightRAG segmentation", value: "1,200", note: "tokens per chunk" },
        ]} />
        <GlassCard className="p-6">
          <div className="flex items-stretch gap-3">
            {vectorSteps.map((step, index) => (
              <div key={step.label} className="flex min-w-0 flex-1 items-center gap-3">
                <div className="min-w-0 flex-1"><ConceptNode label={step.label} icon={step.icon} concept={step.concept} delay={index * 0.18} /></div>
                {index < vectorSteps.length - 1 && (
                  <div className="relative h-8 w-14 flex-none" aria-hidden="true">
                    <div className="absolute left-0 right-1 top-1/2 border-t-2 border-dashed border-cyan-500" />
                    <ArrowRight className="absolute right-0 top-1/2 h-5 w-5 -translate-y-1/2 text-cyan-700" />
                    <motion.div
                      className="absolute top-[calc(50%-4px)] h-2 w-2 rounded-full bg-teal-600 shadow-[0_0_12px_rgba(13,148,136,.55)]"
                      animate={{ left: ["0%", "78%", "0%"], opacity: [0.25, 1, 0.25] }}
                      transition={{ duration: 1.8, repeat: Infinity, delay: index * 0.35 }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
          <p className="mt-5 text-center text-base font-semibold text-slate-600">1,200-token chunks are embedded with BGE and stored in Qdrant for dense semantic retrieval.</p>
        </GlassCard>
      </div>
    </SlideShell>
  )
}

function OrchestratorPipeline() {
  const paths = [
    {
      title: "GRAPH",
      concept: "graph" as Concept,
      icon: Network,
      method: "Neo4j CONTAINS Cypher + 2-hop traversal",
      output: "GRAPH-only: up to 30 graph triplets | HYBRID: 15 triplets",
    },
    {
      title: "VECTOR",
      concept: "vector" as Concept,
      icon: Database,
      method: "BGE-large + Qdrant dense search + BM25 weighted fusion",
      output: "alpha = 0.6 | VECTOR-only: top-30 | HYBRID: top-15 from 30",
    },
    {
      title: "HYBRID",
      concept: "processing" as Concept,
      icon: Workflow,
      method: "Parallel graph + vector retrieval, coordinated by the orchestrator",
      output: "15 graph triplets + 15 vector chunks = 30 merged candidates",
    },
  ]

  return (
    <SlideShell eyebrow="Orchestrator Pipeline" title="Complete Project Pipeline" subtitle="User Query to Final Grounded Response">
      <div className="mx-auto grid h-full w-full max-w-[1220px] items-stretch gap-4 md:grid-cols-[0.72fr_1.45fr_0.9fr]">
        <GlassCard className="grid content-center gap-3 p-4">
          <p className="text-sm font-bold uppercase tracking-wide text-blue-800">Request and routing</p>
          <ConceptNode label="User Query" icon={Globe2} concept="user" />
          <div className="mx-auto"><AnimatedArrow vertical /></div>
          <ConceptNode label="FastAPI /query" note="orchestrator pod" icon={Server} concept="data" delay={0.15} />
          <div className="mx-auto"><AnimatedArrow vertical delay={0.2} /></div>
          <ConceptNode label="Agentic Router" note="GRAPH / VECTOR / HYBRID" icon={GitBranch} concept="llm" delay={0.3} />
        </GlassCard>

        <div className="grid content-center gap-3">
          {paths.map(({ title, concept, icon: Icon, method, output }) => {
            const tone = conceptColors[concept]
            return (
              <motion.div key={title} variants={item} className={`rounded-lg border ${tone.border} ${tone.bg} p-4 shadow-md shadow-slate-200/60`}>
                <div className="flex items-start gap-3">
                  <div className="rounded-md bg-white p-2 shadow-sm"><Icon className={`h-6 w-6 ${tone.icon}`} /></div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h2 className={`text-lg font-black ${tone.text}`}>{title}</h2>
                      <span className="text-xs font-semibold text-slate-500">orchestrator call and return</span>
                    </div>
                    <p className="mt-1 text-sm font-bold leading-5 text-slate-900">{method}</p>
                    <p className="mt-2 text-sm leading-5 text-slate-600">{output}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        <GlassCard className="grid content-center gap-3 p-4">
          <p className="text-sm font-bold uppercase tracking-wide text-slate-600">Shared context stage</p>
          <ConceptNode label="30 Candidate Pool" icon={Layers3} concept="processing" />
          <div className="mx-auto"><AnimatedArrow vertical /></div>
          <ConceptNode label="BGE Reranker" icon={Search} concept="scoring" delay={0.15} />
          <div className="mx-auto"><AnimatedArrow vertical delay={0.2} /></div>
          <ConceptNode label="Top-10 Context Chunks" icon={CheckCircle2} concept="success" delay={0.3} />
          <div className="rounded-md border border-purple-200 bg-purple-50 px-3 py-2 text-center text-sm font-bold text-purple-900">Generator -&gt; Judge -&gt; response or correction</div>
        </GlassCard>
      </div>
    </SlideShell>
  )
}

function GraphRetrieval() {
  const methods = [
    "Full-text BM25 index",
    "LLM query expansion + BM25",
    "Vector node search",
    "CONTAINS Cypher 1-hop",
    "CONTAINS Cypher 2-hop",
  ]
  const traversal = [
    { label: "Query entities", note: "extracted by orchestrator", icon: Search, style: "border-blue-300 bg-blue-50 text-blue-950", iconStyle: "text-blue-700" },
    { label: "Matched entity", note: "Neo4j CONTAINS match", icon: Network, style: "border-green-300 bg-green-50 text-green-950", iconStyle: "text-green-700" },
    { label: "First-hop relations", note: "directly connected concepts", icon: GitBranch, style: "border-green-300 bg-green-50 text-green-950", iconStyle: "text-green-700" },
    { label: "Second-hop relations", note: "indirect connected context", icon: Layers3, style: "border-green-300 bg-green-50 text-green-950", iconStyle: "text-green-700" },
    { label: "Connected evidence", note: "graph triplets to reranker", icon: CheckCircle2, style: "border-teal-300 bg-teal-50 text-teal-950", iconStyle: "text-teal-700" },
  ]

  return (
    <SlideShell eyebrow="Retrieval Layer" title="Graph Retrieval for Structural Questions">
      <div className="mx-auto grid h-full w-full max-w-[1200px] grid-rows-[auto_1fr] gap-5">
        <GlassCard className="p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-green-700">Neo4j KG Retrieval</p>
              <p className="mt-1 text-base font-semibold text-slate-700">The orchestrator finds relevant entities and follows their relationships to retrieve connected context from the knowledge graph.</p>
            </div>
            <TechBadge label="CONTAINS match + 2-hop traversal" icon={Network} concept="graph" />
          </div>
          <div className="flex items-stretch gap-3">
            {traversal.map(({ label, note, icon: Icon, style, iconStyle }, index) => (
              <div key={label} className="flex min-w-0 flex-1 items-center gap-3">
                <motion.div
                  variants={item}
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 2.4, repeat: Infinity, delay: index * 0.18 }}
                  className={`flex min-h-[112px] min-w-0 flex-1 flex-col items-center justify-center rounded-lg border p-3 text-center shadow-sm ${style}`}
                >
                  <Icon className={`h-6 w-6 ${iconStyle}`} />
                  <p className="mt-2 text-base font-black leading-5">{label}</p>
                  <p className="mt-1 text-xs font-semibold leading-4 text-slate-600">{note}</p>
                </motion.div>
                {index < traversal.length - 1 && (
                  <div className="relative h-8 w-12 flex-none" aria-hidden="true">
                    <div className="absolute left-0 right-1 top-1/2 h-0.5 bg-green-400" />
                    <ArrowRight className="absolute right-0 top-1/2 h-5 w-5 -translate-y-1/2 text-green-700" />
                    <motion.div
                      className="absolute top-[calc(50%-4px)] h-2 w-2 rounded-full bg-green-600 shadow-[0_0_12px_rgba(22,163,74,.5)]"
                      animate={{ left: ["0%", "72%", "0%"], opacity: [0.25, 1, 0.25] }}
                      transition={{ duration: 1.7, repeat: Infinity, delay: index * 0.28 }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-md border border-green-200 bg-green-50 px-4 py-2 text-center text-base font-bold text-green-900">
            Relationship-aware retrieval helps the assistant understand how concepts are connected before generating a grounded answer.
          </div>
        </GlassCard>

        <div className="grid min-h-0 gap-5 md:grid-cols-[1.1fr_0.9fr]">
          <GlassCard className="p-4">
            <p className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-500">Methods benchmarked</p>
            <div className="grid grid-cols-2 gap-3">
              {methods.map((method) => (
                <div key={method} className={`flex min-h-12 items-center rounded-md border px-3 py-2 text-sm font-semibold ${method === "CONTAINS Cypher 2-hop" ? "border-green-300 bg-green-50 text-green-900" : "border-slate-200 bg-slate-50 text-slate-700"}`}>
                  {method}
                </div>
              ))}
            </div>
          </GlassCard>
          <GlassCard className="grid content-center border-green-300 bg-green-50 p-5">
            <div className="flex items-center gap-3"><CheckCircle2 className="h-7 w-7 text-green-700" /><div><p className="text-sm font-bold uppercase tracking-wide text-green-700">Selected method</p><h2 className="text-xl font-black text-green-950">CONTAINS Cypher 2-hop traversal</h2></div></div>
            <p className="mt-3 text-base leading-6 text-green-950">Best balance between connected-context coverage, implementation simplicity, and retrieval quality for relationship-aware questions.</p>
            <p className="mt-4 text-sm font-semibold text-slate-600">Detailed benchmark values are consolidated in the Benchmark Results section.</p>
          </GlassCard>
        </div>
      </div>
    </SlideShell>
  )
}

function VectorRetrieval() {
  return (
    <SlideShell eyebrow="Retrieval Layer" title="Vector Retrieval With BM25 + Dense Weighted Fusion">
      <div className="mx-auto grid h-full w-full max-w-[1160px] content-center gap-5">
        <GlassCard className="p-5">
          <div className="grid items-center gap-5 md:grid-cols-[0.9fr_1.1fr_0.8fr]">
            <ConceptNode label="Query" note="natural language + OpenShift terms" icon={Globe2} concept="user" />
            <div className="grid gap-4">
              <Zone title="Sparse lexical stream" className="bg-blue-50">
                <MiniFlow steps={[{ label: "BM25 sparse\nsearch", icon: Search }, { label: "exact API\nterms", icon: FileText }]} />
              </Zone>
              <Zone title="Dense semantic stream" className="bg-cyan-50">
                <MiniFlow steps={[{ label: "BGE dense\nembedding", icon: BrainCircuit }, { label: "Qdrant\nsearch", icon: Database }]} />
              </Zone>
            </div>
            <div className="grid gap-3">
              <ConceptNode label="Weighted fusion" note="sfused = alpha * sdense + (1-alpha) * sBM25" icon={GitBranch} concept="scoring" />
              <ConceptNode label="Top-30 chunks" note="alpha = 0.6" icon={Layers3} concept="vector" delay={0.25} />
            </div>
          </div>
        </GlassCard>
        <GlassCard className="mx-auto w-full max-w-4xl border-blue-300 bg-blue-50 px-6 py-4">
          <div className="flex items-center justify-between gap-5">
            <div className="flex items-center gap-3"><CheckCircle2 className="h-8 w-8 flex-none text-blue-700" /><div><p className="text-sm font-bold uppercase tracking-wide text-blue-700">Selected method</p><h2 className="text-xl font-black leading-7 text-blue-950">BGE-large + Qdrant + BM25/dense weighted fusion</h2></div></div>
            <div className="hidden gap-2 md:flex"><TechBadge label="dense semantics" icon={BrainCircuit} concept="vector" /><TechBadge label="exact terms" icon={Search} concept="data" /><TechBadge label="alpha = 0.6" icon={GitBranch} concept="scoring" /></div>
          </div>
          <p className="mt-3 text-sm font-semibold text-slate-600">Detailed values are shown in Benchmark Results.</p>
        </GlassCard>
      </div>
    </SlideShell>
  )
}

function RerankerSlide() {
  const rerankers = ["No reranking / score fusion baseline", "Jina-reranker-v2", "mxbai-rerank-large-v1", "BAAI/bge-reranker-large"]

  return (
    <SlideShell eyebrow="Reranking" title="BGE Cross-Encoder Selects the Generator Context">
      <div className="grid h-full content-center gap-5 pt-4">
        <GlassCard className="grid gap-4 p-5 md:grid-cols-[0.8fr_1fr_0.9fr]">
          <ConceptNode label="Up to 30 candidates" note="deduplicate by chunk_id" icon={Layers3} concept="vector" />
          <div className="grid gap-2">
            {["#1 source chunk", "#2 procedure chunk", "#3 topology chunk", "#10 final kept chunk", "#20 filtered chunk"].map((candidate, index) => (
              <motion.div key={candidate} variants={item} animate={{ x: [0, index < 4 ? 6 : -6, 0] }} transition={{ duration: 2.2, repeat: Infinity, delay: index * 0.12 }} className={`rounded-lg border px-4 py-2 text-sm font-bold ${index < 4 ? "border-amber-300 bg-amber-50 text-amber-950" : "border-slate-200 bg-slate-50 text-slate-500"}`}>
                {candidate}
              </motion.div>
            ))}
          </div>
          <div className="grid gap-3">
            <ConceptNode label="BAAI/bge-reranker-large" note="joint (query, candidate) scoring" icon={BrainCircuit} concept="scoring" />
            <ConceptNode label="Top-10 context chunks" note="generator prompt context" icon={CheckCircle2} concept="success" delay={0.25} />
          </div>
        </GlassCard>
        <div className="grid gap-4 md:grid-cols-[1fr_1fr]">
          <GlassCard>
            <p className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-500">Rerankers benchmarked</p>
            <div className="grid grid-cols-2 gap-2">
              {rerankers.map((name) => <div key={name} className={`rounded-md border px-3 py-2 text-sm font-semibold ${name === "BAAI/bge-reranker-large" ? "border-amber-300 bg-amber-50 text-amber-950" : "border-slate-200 bg-slate-50 text-slate-700"}`}>{name}</div>)}
            </div>
          </GlassCard>
          <GlassCard className="border-amber-300 bg-amber-50">
            <div className="flex items-center gap-3"><CheckCircle2 className="h-7 w-7 text-amber-700" /><div><p className="text-sm font-bold uppercase tracking-wide text-amber-700">Selected method</p><h2 className="text-xl font-black text-amber-950">BAAI/bge-reranker-large</h2></div></div>
            <p className="mt-3 text-base leading-6 text-amber-950">It delivered the strongest stable ranking quality on long OpenShift technical chunks and selects the Top-10 context chunks.</p>
            <p className="mt-2 text-sm font-semibold text-slate-600">Detailed values are shown in Benchmark Results.</p>
          </GlassCard>
        </div>
      </div>
    </SlideShell>
  )
}

function Generation() {
  return (
    <SlideShell eyebrow="Generation" title="Grounded Answer Generation With Groq">
      <div className="grid h-full items-center gap-5 md:grid-cols-[0.9fr_1.1fr]">
        <GlassCard className="border-red-300/30 bg-red-950/20">
          <Bot className="h-11 w-11 text-red-300" />
          <h2 className="mt-4 text-3xl font-bold">Llama 3.1 8B via Groq</h2>
          <p className="mt-3 text-lg leading-8 text-slate-300">Primary inference path for low-latency generation. Ollama remains the local fallback.</p>
        </GlassCard>
        <div className="grid gap-3">
          {["Answer only from retrieved context.", "Cite sources.", "Say context is insufficient instead of guessing.", "Preserve exact OpenShift resource names and API identifiers.", "Structure multi-step procedures clearly."].map((rule) => (
            <GlassCard key={rule} className="flex items-center gap-3 py-3"><CheckCircle2 className="h-5 w-5 text-green-300" /><p className="font-semibold text-slate-200">{rule}</p></GlassCard>
          ))}
        </div>
      </div>
    </SlideShell>
  )
}

function SelfCorrection() {
  return (
    <SlideShell eyebrow="Self-Correction Loop" title="Judge-Guided Regeneration">
      <div className="grid h-full items-center gap-5 md:grid-cols-[1.1fr_0.9fr]">
        <GlassCard>
          <div className="relative mx-auto h-80 max-w-3xl">
            {[
              { label: "Generated Answer", x: "8%", y: "38%", icon: Bot, concept: "llm" as Concept },
              { label: "LLM Judge", x: "39%", y: "8%", icon: ShieldCheck, concept: "security" as Concept },
              { label: "Score 0-10", x: "70%", y: "38%", icon: CheckCircle2, concept: "scoring" as Concept },
              { label: "Corrective Hint", x: "39%", y: "68%", icon: Workflow, concept: "success" as Concept },
            ].map((step, index) => (
              <div key={step.label} className="absolute w-40" style={{ left: step.x, top: step.y }}>
                <ConceptNode label={step.label} icon={step.icon} concept={step.concept} delay={index * 0.3} />
              </div>
            ))}
            <motion.div className="absolute left-[20%] top-[25%] h-1 w-[28%] rotate-[-20deg] bg-rose-500" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1.5 }} />
            <motion.div className="absolute left-[56%] top-[25%] h-1 w-[25%] rotate-[20deg] bg-amber-500" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.3 }} />
            <motion.div className="absolute left-[57%] top-[62%] h-1 w-[26%] rotate-[-20deg] bg-emerald-500" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.6 }} />
            <motion.div className="absolute left-[20%] top-[62%] h-1 w-[29%] rotate-[20deg] bg-rose-500" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.9 }} />
            <div className="absolute right-4 top-2 rounded-md border border-green-300/30 bg-green-500/10 px-3 py-2 text-sm font-bold text-green-200">Score &gt;= 7: deliver</div>
            <div className="absolute right-4 bottom-2 rounded-md border border-red-300/30 bg-red-500/10 px-3 py-2 text-sm font-bold text-red-200">Score &lt; 7: regenerate</div>
          </div>
        </GlassCard>
        <MetricGrid className="grid-cols-2" metrics={[
          { label: "Synthetic dataset", value: "200" },
          { label: "Low first score", value: "46", note: "23% below threshold" },
          { label: "Corrected once", value: "39" },
          { label: "Self-correction success", value: "84%" },
          { label: "Threshold", value: "7/10" },
          { label: "Max attempts", value: "2" },
        ]} />
      </div>
    </SlideShell>
  )
}

function StackDiagram({ title, layers, tone }: { title: string; layers: string[]; tone: string }) {
  return (
    <GlassCard className="min-h-0">
      <h2 className="mb-4 text-2xl font-bold">{title}</h2>
      <div className="grid gap-2">
        {layers.map((layer, index) => (
          <motion.div
            key={layer}
            variants={item}
            whileHover={{ x: 4 }}
            className={`rounded-md border px-4 py-3 text-center text-sm font-bold ${tone}`}
            style={{ marginLeft: `${index * 6}px`, marginRight: `${index * 6}px` }}
          >
            {layer}
          </motion.div>
        ))}
      </div>
    </GlassCard>
  )
}

function VmToContainers() {
  return (
    <SlideShell eyebrow="OpenShift Deployment" title="From Virtual Machines to Containers">
      <div className="grid h-full content-center gap-4">
        <GlassCard className="mx-auto w-full max-w-5xl border-red-300/25 bg-slate-900/70 p-4 shadow-[0_0_34px_rgba(220,38,38,0.16)]">
          <div className="relative h-[54vh] min-h-[360px] w-full">
            <Image src={vmContainersImage} alt="Virtual machines and containers architecture comparison" fill className="object-contain" priority />
          </div>
        </GlassCard>
        <GlassCard className="mx-auto max-w-5xl border-red-300/30 bg-red-950/20 px-5 py-4 text-center">
          <p className="text-lg font-semibold leading-7 text-red-100">Virtual machines include a full guest OS per application, while containers share the host OS through a container engine, making them lighter and more portable.</p>
        </GlassCard>
      </div>
    </SlideShell>
  )
}

function WhyOrchestration() {
  const stages = [
    { label: "One container", note: "Manual execution is possible", icon: Server, concept: "data" as Concept },
    { label: "Few containers", note: "Still manageable by hand", icon: Layers3, concept: "processing" as Concept },
    { label: "Many components", note: "Services, databases, storage, secrets", icon: Database, concept: "vector" as Concept },
    { label: "Operational complexity", note: "Scheduling, restart, network, security", icon: AlertTriangle, concept: "security" as Concept },
    { label: "OpenShift", note: "Orchestrates the deployment", icon: Workflow, concept: "deploy" as Concept },
  ]
  const components = ["FastAPI orchestrator", "Neo4j", "Qdrant", "Ollama fallback", "Services", "Persistent volumes", "Secrets", "NetworkPolicies"]

  return (
    <SlideShell eyebrow="OpenShift Deployment" title="Why an Orchestrator Is Needed" subtitle="From a few containers to a production OpenShift deployment">
      <div className="mx-auto grid h-full w-full max-w-[1200px] content-center gap-5">
        <GlassCard className="p-5">
          <div className="flex items-stretch gap-3">
            {stages.map(({ label, note, icon: Icon, concept }, index) => {
              const tone = conceptColors[concept]
              return (
                <div key={label} className="flex min-w-0 flex-1 items-center gap-3">
                  <motion.div
                    variants={item}
                    animate={label === "OpenShift" ? { boxShadow: ["0 0 0 rgba(185,28,28,0)", "0 0 24px rgba(185,28,28,.24)", "0 0 0 rgba(185,28,28,0)"] } : { y: [0, -3, 0] }}
                    transition={{ duration: 2.4, repeat: Infinity, delay: index * 0.2 }}
                    className={`flex min-h-[132px] min-w-0 flex-1 flex-col items-center justify-center rounded-lg border p-3 text-center shadow-sm ${tone.border} ${tone.bg}`}
                  >
                    <Icon className={`h-7 w-7 ${tone.icon}`} />
                    <p className={`mt-2 text-base font-black leading-5 ${tone.text}`}>{label}</p>
                    <p className="mt-2 text-xs font-semibold leading-4 text-slate-600">{note}</p>
                  </motion.div>
                  {index < stages.length - 1 && (
                    <div className="relative h-8 w-10 flex-none" aria-hidden="true">
                      <div className="absolute left-0 right-1 top-1/2 h-0.5 bg-slate-300" />
                      <ArrowRight className="absolute right-0 top-1/2 h-5 w-5 -translate-y-1/2 text-red-700" />
                      <motion.div className="absolute top-[calc(50%-4px)] h-2 w-2 rounded-full bg-red-600" animate={{ left: ["0%", "68%", "0%"], opacity: [0.25, 1, 0.25] }} transition={{ duration: 1.7, repeat: Infinity, delay: index * 0.28 }} />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </GlassCard>

        <div className="grid gap-4 md:grid-cols-[1.15fr_0.85fr]">
          <GlassCard className="p-4">
            <p className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-500">The Hybrid RAG deployment includes</p>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
              {components.map((component) => <div key={component} className="flex min-h-12 items-center justify-center rounded-md border border-slate-200 bg-slate-50 px-2 py-2 text-center text-xs font-bold text-slate-700">{component}</div>)}
            </div>
          </GlassCard>
          <GlassCard className="grid content-center border-red-200 bg-red-50 p-5">
            <div className="flex items-center gap-3"><Workflow className="h-8 w-8 flex-none text-red-700" /><div><p className="text-xs font-bold uppercase tracking-wide text-red-700">Project orchestrator</p><h2 className="text-2xl font-black text-red-950">Red Hat OpenShift</h2></div></div>
            <p className="mt-3 text-sm leading-6 text-slate-700">OpenShift automatically manages scheduling, restart, networking, storage, and security for the containerized workloads.</p>
            <p className="mt-2 text-xs font-semibold text-slate-500">OpenShift is built on Kubernetes.</p>
          </GlassCard>
        </div>
      </div>
    </SlideShell>
  )
}

function OpenShiftValueSummary() {
  const values = [
    ["High Availability", "Keeps the system running when a pod or node fails.", ShieldCheck],
    ["Horizontal Scaling", "Scales the orchestrator service as user demand increases.", Layers3],
    ["Resource Control", "Manages CPU, memory, storage, and scheduling for Neo4j and Qdrant.", Cpu],
    ["Security", "Protects services and credentials with RBAC, SCC, Secrets, and NetworkPolicies.", Lock],
    ["Enterprise Deployment", "Supports on-premise operation, controlled access, persistence, and stability.", Server],
  ] as const

  return (
    <SlideShell eyebrow="OpenShift Deployment" title="Why OpenShift Matters for This Project" subtitle="From a containerized prototype to an enterprise-ready service">
      <div className="mx-auto grid h-full w-full max-w-[1200px] content-center gap-5">
        <div className="flex items-center justify-between gap-4">
          <p className="max-w-4xl text-xl font-semibold leading-8 text-slate-700">OpenShift is the production layer that allows the Hybrid RAG system to run securely, reliably, and maintainably in an enterprise environment.</p>
          <div className="hidden flex-none gap-2 md:flex"><TechBadge label="Red Hat OpenShift" icon={Workflow} concept="deploy" /><TechBadge label="Enterprise Kubernetes Platform" icon={Server} concept="data" /></div>
        </div>

        <div className="grid gap-4 md:grid-cols-5">
          {values.map(([title, text, Icon], index) => (
            <GlassCard key={title} className="min-h-[230px] border-red-200 bg-white p-5">
              <motion.div animate={{ y: [0, -3, 0] }} transition={{ duration: 2.6, repeat: Infinity, delay: index * 0.22 }} className="inline-flex rounded-md bg-red-50 p-2.5">
                <Icon className="h-7 w-7 text-red-700" />
              </motion.div>
              <h2 className="mt-4 text-lg font-black leading-6 text-slate-950">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
            </GlassCard>
          ))}
        </div>

        <GlassCard className="border-red-200 bg-red-50 px-6 py-4 text-center">
          <p className="text-xl font-black leading-8 text-red-950">OpenShift turns the assistant from a working prototype into a secure, scalable, and maintainable enterprise service.</p>
        </GlassCard>
      </div>
    </SlideShell>
  )
}

function WhyOpenShiftProject() {
  const cards = [
    ["High availability", "3 converged nodes and etcd quorum.", ShieldCheck],
    ["Horizontal scaling", "Workloads can scale using OpenShift mechanisms.", Layers3],
    ["Resource management", "CPU, memory, quotas, scheduling, and persistent storage.", Cpu],
    ["Security", "RBAC, SCC, Secrets, NetworkPolicies, no-root containers.", Lock],
    ["Enterprise readiness", "On-premise deployment, controlled access, stable services, PVCs.", Server],
  ] as const
  return (
    <SlideShell eyebrow="OpenShift Deployment" title="Why OpenShift for This Project?">
      <div className="grid h-full content-center gap-5">
        <div className="grid gap-4 md:grid-cols-5">
          {cards.map(([title, text, Icon]) => (
            <GlassCard key={title} className="min-h-48">
              <Icon className="h-8 w-8 text-red-300" />
              <h2 className="mt-3 text-xl font-bold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-300">{text}</p>
            </GlassCard>
          ))}
        </div>
        <GlassCard className="text-center">
          <p className="text-lg font-semibold text-slate-200">Important because the RAG system includes stateful services such as Neo4j and Qdrant.</p>
        </GlassCard>
      </div>
    </SlideShell>
  )
}

function OpenShiftComponents() {
  return (
    <SlideShell eyebrow="OpenShift Deployment" title="OpenShift Main Components and Communication" backup>
      <div className="mx-auto grid h-full w-full max-w-[1180px] content-center gap-6">
        <GlassCard className="overflow-hidden">
          <PipelineRow nodeClassName="w-40" steps={[
            { label: "External User", icon: Globe2 },
            { label: "OpenShift Route", icon: Route },
            { label: "Service", icon: Network },
            { label: "Pod", icon: Server },
            { label: "Container", icon: Cpu },
          ]} />
        </GlassCard>
        <div className="grid gap-6 md:grid-cols-3">
          <Zone title="Supporting Resources" className="min-w-0">
            <div className="grid gap-3 pt-2">
              <MiniFlow steps={[{ label: "Secret", icon: KeyRound }, { label: "ConfigMap", icon: FileCode2 }, { label: "Pod reads\nconfiguration", icon: Server }]} />
              <MiniFlow steps={[{ label: "PVC", icon: Database }, { label: "Mounted\nvolume", icon: Layers3 }, { label: "Stateful data", icon: Database }]} />
            </div>
          </Zone>
          <Zone title="Network Control" className="min-w-0">
            <div className="pt-2">
              <MiniFlow steps={[{ label: "NetworkPolicy", icon: ShieldCheck }, { label: "Allowed\ntraffic", icon: Route }, { label: "Isolation", icon: Lock }]} />
            </div>
          </Zone>
          <Zone title="Control Plane" className="min-w-0">
            <div className="pt-2">
              <MiniFlow steps={[{ label: "API Server", icon: Workflow }, { label: "Scheduler", icon: GitBranch }, { label: "Nodes", icon: Server }]} />
            </div>
          </Zone>
        </div>
      </div>
    </SlideShell>
  )
}

function Deployment() {
  return (
    <SlideShell eyebrow="OpenShift Deployment Pipeline" title="Enterprise Deployment Map" backup>
      <div className="mx-auto grid h-full w-full max-w-[1220px] grid-rows-[minmax(0,1fr)_auto] gap-4">
        <Zone title="3 converged OpenShift nodes" className="grid min-h-0 content-center p-4">
          <div className="grid gap-5 md:grid-cols-3">
            {["Node 1", "Node 2", "Node 3"].map((node, i) => (
              <GlassCard key={node} className="min-h-[25rem] p-7">
                <h3 className="text-lg font-bold">{node}</h3>
                <p className="text-xs text-slate-400">master + worker</p>
                <div className="mt-6 grid gap-4">
                  {i === 0 && ["Orchestrator Pod", "Service", "Route"].map((x) => <FlowNode key={x} step={{ label: x, icon: x === "Route" ? Route : Server }} delay={i * 0.2} />)}
                  {i === 1 && ["Neo4j Pod", "Neo4j PVC 30Gi", "Qdrant PVC 50Gi"].map((x) => <FlowNode key={x} step={{ label: x, icon: x.includes("PVC") ? Database : Network }} delay={i * 0.2} />)}
                  {i === 2 && ["Qdrant Pod", "Ollama Pod", "Ollama PVC 10Gi"].map((x) => <FlowNode key={x} step={{ label: x, icon: x.includes("Qdrant") ? Database : Bot }} delay={i * 0.2} />)}
                </div>
              </GlassCard>
            ))}
          </div>
        </Zone>
        <div className="grid gap-4 md:grid-cols-[1fr_0.8fr_1fr]">
          <Zone title="Traffic">
            <MiniFlow steps={[{ label: "External User", icon: Globe2 }, { label: "HTTPS Route", icon: Route }, { label: "Orchestrator\nService", icon: Server }, { label: "ClusterIP\nservices", icon: Network }]} />
          </Zone>
          <Zone title="External inference">
            <MiniFlow steps={[{ label: "Groq external\nAPI", icon: Cloud }, { label: "Ollama\nfallback", icon: Bot }]} />
          </Zone>
          <Zone title="Security boundary">
            <div className="grid grid-cols-3 gap-2 text-sm">
              {["Restricted SCC", "RBAC", "Secrets", "NetworkPolicies", "ClusterIP internal", "No root containers", "No hostPath mounts"].map((x) => (
                <GlassCard key={x} className="flex min-h-14 items-center gap-2 px-3 py-2"><Lock className="h-4 w-4 flex-none text-red-300" /><span className="text-xs font-semibold leading-4">{x}</span></GlassCard>
              ))}
            </div>
          </Zone>
        </div>
      </div>
    </SlideShell>
  )
}

function SecurityPersistence() {
  const values = [
    ["High Availability", "Multi-node cluster reduces the impact of node or pod failures.", ShieldCheck],
    ["Horizontal Scaling", "Orchestrator and supporting services can scale as query load increases.", Layers3],
    ["Resource Control", "CPU, memory, storage, quotas, and scheduling manage heavy RAG workloads.", Cpu],
    ["Security by Design", "RBAC, SCC, Secrets, NetworkPolicies, and no-root containers protect services.", Lock],
    ["Enterprise Deployment", "On-premise deployment keeps documentation and operational data under company control.", Server],
  ] as const

  return (
    <SlideShell eyebrow="OpenShift Deployment" title="OpenShift Value for the Hybrid RAG System">
      <div className="grid h-full content-center gap-5">
        <GlassCard className="border-red-300/30 bg-red-950/20 text-center">
          <p className="text-xl font-semibold leading-8 text-red-100">OpenShift provides the production foundation needed to deploy the system securely, reliably, and scalably in an enterprise environment.</p>
        </GlassCard>
        <div className="grid gap-4 md:grid-cols-5">
          {values.map(([title, text, Icon]) => (
            <GlassCard key={title} className="min-h-56 border-red-300/20 bg-slate-900/70 p-5 shadow-[0_0_24px_rgba(220,38,38,0.10)]">
              <Icon className="h-8 w-8 text-red-300" />
              <h2 className="mt-4 text-lg font-bold leading-6 text-white">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
            </GlassCard>
          ))}
        </div>
        <GlassCard className="border-emerald-200 bg-emerald-50/80 text-center">
          <p className="text-2xl font-bold leading-8 text-emerald-900">OpenShift transforms the assistant into a secure, scalable, and maintainable enterprise service.</p>
        </GlassCard>
      </div>
    </SlideShell>
  )
}

function BenchmarkOverview() {
  return (
    <SlideShell eyebrow="Benchmark Results" title="Evaluation Overview">
      <div className="mx-auto grid h-full w-full max-w-[1080px] content-center gap-6">
        <div className="grid items-stretch gap-5 md:grid-cols-[1.18fr_0.82fr]">
          <GlassCard className="flex flex-col justify-center border-blue-200 bg-blue-50 p-8">
            <div className="flex items-center gap-4"><div className="rounded-lg bg-white p-3 shadow-sm"><GitBranch className="h-10 w-10 text-blue-700" /></div><div><p className="text-base font-bold uppercase tracking-wide text-blue-700">Agentic router benchmark</p><h2 className="mt-1 text-5xl font-black text-blue-950">91.5% accuracy</h2></div></div>
            <p className="mt-6 text-xl leading-8 text-slate-700">The router selects the appropriate retrieval path for every question: GRAPH, VECTOR, or HYBRID.</p>
          </GlassCard>
          <div className="grid grid-cols-2 gap-4">
            <GlassCard className="flex flex-col justify-center p-5"><p className="text-sm font-bold uppercase text-slate-500">Dataset</p><p className="mt-2 text-4xl font-black text-slate-950">200</p><p className="mt-1 text-base text-slate-600">hand-labelled queries</p></GlassCard>
            <GlassCard className="flex flex-col justify-center p-5"><p className="text-sm font-bold uppercase text-slate-500">Keyword baseline</p><p className="mt-2 text-4xl font-black text-slate-950">74.0%</p><p className="mt-1 text-base text-slate-600">classifier accuracy</p></GlassCard>
            <GlassCard className="col-span-2 p-5"><p className="text-sm font-bold uppercase text-slate-500">Router labels</p><div className="mt-4 grid grid-cols-3 gap-3"><span className="rounded-md border border-green-300 bg-green-50 px-3 py-3 text-center text-lg font-black text-green-900">GRAPH</span><span className="rounded-md border border-cyan-300 bg-cyan-50 px-3 py-3 text-center text-lg font-black text-cyan-900">VECTOR</span><span className="rounded-md border border-purple-300 bg-purple-50 px-3 py-3 text-center text-lg font-black text-purple-900">HYBRID</span></div></GlassCard>
          </div>
        </div>
      </div>
    </SlideShell>
  )
}

function RouterEvaluation() {
  return (
    <SlideShell eyebrow="Benchmark Results" title="Router Performance and Confusion Matrix" backup>
      <div className="mx-auto grid h-full w-full max-w-[1160px] content-center gap-5">
        <div className="grid grid-cols-3 gap-3">
          <GlassCard className="border-green-200 bg-green-50 p-3 text-center"><p className="font-black text-green-900">GRAPH</p><p className="mt-1 text-sm text-green-800">62 queries</p></GlassCard>
          <GlassCard className="border-cyan-200 bg-cyan-50 p-3 text-center"><p className="font-black text-cyan-900">VECTOR</p><p className="mt-1 text-sm text-cyan-800">78 queries</p></GlassCard>
          <GlassCard className="border-purple-200 bg-purple-50 p-3 text-center"><p className="font-black text-purple-900">HYBRID</p><p className="mt-1 text-sm text-purple-800">60 queries</p></GlassCard>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-wide text-slate-600">Per-class performance</p>
            <Table headers={["Class", "Precision", "Recall", "F1"]} highlight="VECTOR" rows={[
              ["GRAPH", "0.85", "0.94", "0.89"],
              ["VECTOR", "0.95", "0.95", "0.95"],
              ["HYBRID", "0.94", "0.85", "0.89"],
            ]} />
          </div>
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-wide text-slate-600">Confusion matrix</p>
            <Table headers={["Actual / Predicted", "GRAPH", "VECTOR", "HYBRID"]} highlight="Actual VECTOR" rows={[
              ["Actual GRAPH", "58", "2", "2"],
              ["Actual VECTOR", "3", "74", "1"],
              ["Actual HYBRID", "7", "2", "51"],
            ]} />
          </div>
        </div>
        <GlassCard className="border-blue-200 bg-blue-50 px-5 py-3 text-center"><p className="text-base font-bold text-blue-950">Overall accuracy: 91.5% on 200 hand-labelled queries, compared with 74.0% for the keyword baseline.</p></GlassCard>
      </div>
    </SlideShell>
  )
}

function RetrievalBenchmarks() {
  return (
    <SlideShell eyebrow="Benchmark Results" title="Retrieval and Reranker Method Comparison">
      <div className="mx-auto grid h-full w-full max-w-[1200px] content-center gap-4">
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Detailed values from final report evaluation</p>
        <div className="grid items-start gap-5 md:grid-cols-[1.04fr_0.96fr]">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-wide text-green-700">Graph retrieval</p>
            <CompactTable headers={["Method", "Hit@10", "MRR@10", "Recall@10"]} highlight="CONTAINS 2-hop" rows={[
              ["Full-text BM25", "71.3%", "0.421", "0.394"],
              ["LLM expansion + BM25", "78.4%", "0.508", "0.461"],
              ["Vector node search", "68.7%", "0.387", "0.362"],
              ["CONTAINS 1-hop", "80.3%", "0.619", "0.648"],
              ["CONTAINS 2-hop", "90.5%", "0.779", "0.726"],
            ]} />
          </div>
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-wide text-cyan-700">Vector retrieval</p>
            <CompactTable headers={["Method", "Description", "Selected"]} highlight="Selected" rows={[
              ["Dense only - BGE-large + Qdrant", "Query embedding + cosine similarity", "No"],
              ["Sparse only - BM25", "Exact technical terms, commands, parameters", "No"],
              ["Selected - weighted fusion", "BGE-large + Qdrant + BM25, α = 0.6", "Yes"],
            ]} />
          </div>
        </div>
        <div className="mx-auto w-full max-w-[900px]">
          <p className="mb-2 text-sm font-bold uppercase tracking-wide text-amber-700">Reranker comparison</p>
          <CompactTable headers={["Configuration", "nDCG@10", "MRR@10", "Status"]} highlight="BGE-reranker-large" rows={[
            ["No reranking", "0.762", "0.730", "Baseline"],
            ["Jina-reranker-v2", "-", "-", "Context overflow"],
            ["mxbai-rerank-large-v1", "0.793", "0.761", "Stable"],
            ["BGE-reranker-large", "0.811", "0.798", "Selected"],
          ]} />
        </div>
      </div>
    </SlideShell>
  )
}

function SystemBenchmarks() {
  const metrics: Metric[] = [
    { label: "Router accuracy", value: "91.5%", note: "keyword baseline 74.0%" },
    { label: "Best system Context Recall", value: "0.70" },
    { label: "Best system Faithfulness", value: "0.92" },
    { label: "Best system HR@5", value: "0.86" },
    { label: "Self-correction success", value: "84%" },
    { label: "Hybrid p50", value: "5.1s" },
    { label: "Speed improvement", value: "~24x", note: "120s / 5.1s ~= 23.5x" },
  ]

  return (
    <SlideShell eyebrow="Benchmark Results" title="Final Hybrid System Results">
      <div className="grid h-full content-center gap-4">
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Values from final report evaluation</p>
        <div className="grid grid-cols-3 gap-2 md:grid-cols-4">
          {metrics.map((metric) => (
            <GlassCard key={metric.label} className="min-h-[78px] p-2.5">
              <p className="text-[11px] font-semibold uppercase leading-4 tracking-wide text-slate-500">{metric.label}</p>
              <p className="mt-1 text-2xl font-bold leading-none text-slate-950">{metric.value}</p>
              {metric.note && <p className="mt-1 text-[10px] leading-4 text-slate-600">{metric.note}</p>}
            </GlassCard>
          ))}
        </div>
        <CompactTable headers={["System", "CR", "Faith", "AR", "F1", "HR@5"]} highlight="llama3.3" rows={[
          ["Baseline MiniLM + Qdrant", "0.22", "0.75", "0.69", "0.31", "0.40"],
          ["Vector only BGE + Qdrant", "0.49", "0.80", "0.76", "0.43", "0.69"],
          ["Graph only Neo4j", "0.41", "0.83", "0.64", "0.32", "0.59"],
          ["Hybrid no judge", "0.61", "0.85", "0.78", "0.62", "0.81"],
          ["Hybrid + Judge", "0.65", "0.90", "0.81", "0.68", "0.83"],
          ["Hybrid + Judge + llama3.3:70b KG", "0.70", "0.92", "0.84", "0.71", "0.86"],
        ]} />
        <GlassCard className="border-emerald-200 bg-emerald-50 px-5 py-3 text-center"><p className="text-base font-bold text-emerald-950">The improved llama3.3:70b knowledge graph configuration provides the strongest overall benchmark performance.</p></GlassCard>
      </div>
    </SlideShell>
  )
}

function LimitationsFuture() {
  const limitations = [
    ["Static documentation version", "Updates require the new documentation version to be ingested again.", FileText],
    ["Limited supervised data", "No dedicated referenced dataset exists for OpenShift model specialization.", Database],
    ["Self-correction adds latency", "A refinement requires extra judge and generation inference time.", Workflow],
  ] as const
  const future = [
    ["Automated documentation updates", "Detect new OpenShift versions and re-ingest changes automatically.", FileCode2],
    ["Improved entity extraction", "Use the future dataset to evaluate or fine-tune specialized models.", Network],
    ["Operational monitoring", "Track latency, answer quality, retrieval quality, and judge scores.", Cpu],
  ] as const

  return (
    <SlideShell eyebrow="Limitations & Future Work" title="What Remains to Improve">
      <div className="mx-auto grid h-full w-full max-w-[1200px] gap-5 md:grid-cols-[0.95fr_1.05fr]">
        <div className="grid content-center gap-3">
          <div className="flex items-center gap-3"><XCircle className="h-8 w-8 text-rose-700" /><h2 className="text-2xl font-black text-slate-950">Limitations</h2></div>
          <div className="grid gap-3">
            {limitations.map(([title, text, Icon]) => (
              <GlassCard key={title} className="min-h-[105px] border-rose-200 p-4">
                <div className="flex items-center gap-3"><Icon className="h-6 w-6 flex-none text-rose-700" /><h3 className="text-base font-black leading-5 text-slate-950">{title}</h3></div>
                <p className="mt-2 text-sm leading-5 text-slate-600">{text}</p>
              </GlassCard>
            ))}
          </div>
        </div>
        <div className="grid content-center gap-3">
          <div className="flex items-center gap-3"><Sparkles className="h-8 w-8 text-blue-700" /><h2 className="text-2xl font-black text-slate-950">Future Work</h2></div>
          <GlassCard className="border-red-200 bg-red-50 p-4">
            <div className="flex items-center gap-3"><Cloud className="h-8 w-8 flex-none text-red-700" /><div><p className="text-xs font-bold uppercase tracking-wide text-red-700">Main direction</p><h3 className="text-xl font-black text-red-950">OpenShift AI migration</h3></div></div>
            <p className="mt-3 text-sm leading-6 text-slate-700">Move the RAG and model-serving workflow to Red Hat OpenShift AI to better manage model deployment, pipelines, monitoring, and enterprise AI operations.</p>
          </GlassCard>
          <div className="grid gap-3">
            {future.map(([title, text, Icon]) => (
              <GlassCard key={title} className="min-h-[90px] border-blue-200 p-3">
                <div className="flex items-center gap-2"><Icon className="h-5 w-5 flex-none text-blue-700" /><h3 className="text-sm font-black leading-5 text-slate-950">{title}</h3></div>
                <p className="mt-2 text-sm leading-5 text-slate-600">{text}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </SlideShell>
  )
}

function Conclusion() {
  const summary = [
    ["Real operational challenge", "Faster access to large and complex OpenShift documentation.", FileText, "data" as Concept],
    ["Hybrid retrieval", "Graph relationships and semantic procedures are retrieved together.", GitBranch, "processing" as Concept],
    ["Neo4j structure", "Captures topology between OpenShift components.", Network, "graph" as Concept],
    ["Qdrant evidence", "Retrieves semantic and procedural documentation.", Database, "vector" as Concept],
    ["Grounded self-correction", "The judge and refinement loop improve trust in the answer.", ShieldCheck, "security" as Concept],
  ]

  return (
    <SlideShell eyebrow="Final Message" title="Conclusion">
      <div className="mx-auto grid h-full w-full max-w-[1180px] content-center gap-5">
        <div className="grid gap-4 md:grid-cols-5">
          {summary.map(([title, text, Icon, concept], index) => {
            const tone = conceptColors[concept as Concept]
            return (
              <GlassCard key={title as string} className={`min-h-[220px] ${tone.border} ${tone.bg} p-4`}>
                <motion.div animate={{ y: [0, -3, 0] }} transition={{ duration: 2.5, repeat: Infinity, delay: index * 0.2 }} className="inline-flex rounded-md bg-white p-2 shadow-sm"><Icon className={`h-6 w-6 ${tone.icon}`} /></motion.div>
                <h2 className={`mt-4 text-lg font-black leading-6 ${tone.text}`}>{title as string}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{text as string}</p>
              </GlassCard>
            )
          })}
        </div>
        <GlassCard className="border-red-200 bg-red-50 px-7 py-5 text-center">
          <p className="text-2xl font-black leading-9 text-red-950">The result is a documentation assistant that is grounded, topology-aware, self-correcting, and deployable in an enterprise OpenShift environment.</p>
        </GlassCard>
      </div>
    </SlideShell>
  )
}

function ThankYou() {
  return (
    <SlideShell>
      <div className="relative grid h-full place-items-center overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <svg className="h-full w-full" viewBox="0 0 1000 520" preserveAspectRatio="none">
            {[[150,100,360,220],[360,220,590,115],[360,220,650,355],[590,115,830,220],[650,355,850,390]].map(([x1,y1,x2,y2], index) => <motion.line key={index} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(0,125,170,.32)" strokeWidth="2" animate={{ opacity: [0.2, 0.65, 0.2] }} transition={{ repeat: Infinity, duration: 2.5, delay: index * 0.25 }} />)}
            {[[150,100],[360,220],[590,115],[650,355],[830,220],[850,390]].map(([cx,cy], index) => <motion.circle key={index} cx={cx} cy={cy} r="7" fill="rgba(185,28,28,.65)" animate={{ r: [6, 10, 6] }} transition={{ repeat: Infinity, duration: 2.4, delay: index * 0.18 }} />)}
          </svg>
        </div>
        <div className="relative z-10 grid w-full max-w-5xl place-items-center text-center">
          <div className="mb-8 flex items-center gap-8 rounded-lg border border-slate-200 bg-white/95 px-6 py-4 shadow-lg shadow-slate-200/70">
            <div className="relative h-16 w-36"><Image src={schoolLogoImage} alt="ESSAI logo" fill className="object-contain" /></div>
            <div className="h-12 w-px bg-slate-200" />
            <div className="relative h-16 w-36"><Image src={companyLogoImage} alt="Linsoft logo" fill className="object-contain" /></div>
          </div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-700">Graduation Project Defense</p>
          <h1 className="mt-4 text-6xl font-black tracking-normal text-slate-950">Thank You for Your Attention</h1>
          <p className="mt-5 text-2xl font-semibold text-slate-600">I am ready for your questions.</p>
          <div className="mt-8 flex gap-2"><TechBadge label="Red Hat OpenShift" icon={Workflow} concept="deploy" /><TechBadge label="Hybrid RAG" icon={GitBranch} concept="processing" /></div>
        </div>
      </div>
    </SlideShell>
  )
}

function ZeroShotKgBackup() {
  const constraints = [
    ["No labeled OpenShift KG dataset", "No ready-made ground-truth entities, relations, or triples were available for supervised training.", Database],
    ["Complex documentation", "PDF and AsciiDoc sources mix resources, procedures, commands, configuration, and implicit relationships.", FileText],
    ["Rules have limited reach", "Patterns miss synonyms, long-range context, and relationships that are not stated in a fixed format.", Code2],
  ] as const
  const benefits = [
    ["Context-aware extraction", "A zero-shot LLM can infer entities and relationships directly from each documentation chunk.", BrainCircuit],
    ["Grounded by sources", "Extracted graph facts remain connected to official document chunks rather than becoming a separate source of truth.", ShieldCheck],
  ] as const

  return (
    <SlideShell eyebrow="Knowledge Graph Q&A" title="Why Zero-Shot LLMs for KG Creation?" backup>
      <div className="mx-auto grid h-full w-full max-w-[1160px] content-center gap-4">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="grid content-start gap-3">
            <h2 className="text-xl font-black text-rose-900">Why not supervised or rule-based?</h2>
            {constraints.map(([title, text, Icon]) => (
              <GlassCard key={title} className="border-rose-200 p-4">
                <div className="flex items-center gap-3"><Icon className="h-6 w-6 flex-none text-rose-700" /><h3 className="text-base font-black text-slate-950">{title}</h3></div>
                <p className="mt-2 text-sm leading-5 text-slate-600">{text}</p>
              </GlassCard>
            ))}
          </div>
          <div className="grid content-start gap-3">
            <h2 className="text-xl font-black text-blue-900">Why zero-shot LLM extraction?</h2>
            {benefits.map(([title, text, Icon]) => (
              <GlassCard key={title} className="min-h-[142px] border-blue-200 bg-blue-50 p-5">
                <div className="flex items-center gap-3"><Icon className="h-7 w-7 flex-none text-blue-700" /><h3 className="text-lg font-black text-blue-950">{title}</h3></div>
                <p className="mt-3 text-base leading-6 text-slate-700">{text}</p>
              </GlassCard>
            ))}
          </div>
        </div>
        <GlassCard className="border-emerald-200 bg-emerald-50 px-6 py-4 text-center">
          <p className="text-lg font-black leading-7 text-emerald-950">Zero-shot extraction enables domain-specific KG construction without requiring a manually labeled OpenShift dataset.</p>
        </GlassCard>
      </div>
    </SlideShell>
  )
}

function KnowledgeGraphStructureBackup() {
  return (
    <SlideShell eyebrow="Knowledge Graph Q&A" title="Knowledge Graph Structure" subtitle="Nodes, relationships, and extracted evidence" backup>
      <div className="mx-auto grid h-full w-full max-w-[1160px] content-center gap-4">
        <div className="grid gap-4 md:grid-cols-2">
          <GlassCard className="border-blue-200 bg-blue-50 p-5">
            <div className="flex items-center gap-3"><Layers3 className="h-7 w-7 text-blue-700" /><h2 className="text-xl font-black text-blue-950">Node features</h2></div>
            <p className="mt-2 text-sm leading-5 text-slate-700">Each node represents an entity or concept extracted from documentation.</p>
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {["name: Route", "type: OpenShift resource", "description", "source / chunk_id", "aliases / keywords", "linked evidence"].map((feature) => <span key={feature} className="rounded-md border border-blue-200 bg-white px-3 py-2 font-semibold text-blue-950">{feature}</span>)}
            </div>
          </GlassCard>
          <GlassCard className="border-green-200 bg-green-50 p-5">
            <div className="flex items-center gap-3"><GitBranch className="h-7 w-7 text-green-700" /><h2 className="text-xl font-black text-green-950">Relationship features</h2></div>
            <p className="mt-2 text-sm leading-5 text-slate-700">Each relationship connects two nodes and records how the concepts are related.</p>
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {["source node", "target node", "relationship type", "description", "source chunk", "evidence text"].map((feature) => <span key={feature} className="rounded-md border border-green-200 bg-white px-3 py-2 font-semibold text-green-950">{feature}</span>)}
            </div>
          </GlassCard>
        </div>
        <GlassCard className="border-teal-200 p-5">
          <p className="mb-4 text-sm font-bold uppercase tracking-wide text-teal-700">Relationship-aware retrieval example</p>
          <div className="grid items-center gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
            <ConceptNode label="Route" note="name / type / source" icon={Route} concept="data" />
            <div className="grid place-items-center gap-1"><span className="text-xs font-bold text-green-700">targets</span><AnimatedArrow /></div>
            <ConceptNode label="Service" note="name / description / chunk_id" icon={Network} concept="graph" />
            <div className="grid place-items-center gap-1"><span className="text-xs font-bold text-green-700">selects</span><AnimatedArrow delay={0.25} /></div>
            <ConceptNode label="Pod" note="name / type / evidence" icon={Server} concept="processing" />
          </div>
        </GlassCard>
        <GlassCard className="border-emerald-200 bg-emerald-50 px-5 py-3 text-center"><p className="text-base font-black text-emerald-950">Nodes store concepts; relationships store their connections, enabling retrieval of connected evidence instead of isolated chunks.</p></GlassCard>
      </div>
    </SlideShell>
  )
}

function LangChainStyleBackup() {
  return (
    <SlideShell eyebrow="RAG Architecture Q&A" title="Why a LangChain-Style RAG Orchestrator?" subtitle="A modular layer for retrieval, prompts, LLM calls, and answer control" backup>
      <div className="mx-auto grid h-full w-full max-w-[1180px] content-center gap-4">
        <GlassCard className="border-blue-200 bg-blue-50 p-4">
          <PipelineRow steps={[
            { label: "User Query", icon: Globe2 },
            { label: "Retriever", icon: Search },
            { label: "Prompt Builder", icon: FileCode2 },
            { label: "LLM", icon: Bot },
            { label: "Output Parser", icon: Code2 },
            { label: "Answer", icon: CheckCircle2 },
          ]} />
        </GlassCard>
        <div className="grid gap-4 md:grid-cols-3">
          <GlassCard className="border-rose-200 p-4"><h2 className="text-lg font-black text-rose-900">Why not one custom script?</h2><p className="mt-3 text-sm leading-6 text-slate-600">Retrieval, prompts, reranking, generation, and validation become tightly mixed and harder to maintain or swap.</p></GlassCard>
          <GlassCard className="border-amber-200 p-4"><h2 className="text-lg font-black text-amber-900">Why not a heavy agent framework?</h2><p className="mt-3 text-sm leading-6 text-slate-600">The core flow is controlled and mostly deterministic: route, retrieve, rerank, generate, then judge.</p></GlassCard>
          <GlassCard className="border-blue-200 bg-blue-50 p-4"><h2 className="text-lg font-black text-blue-950">Why this approach?</h2><p className="mt-3 text-sm leading-6 text-slate-700">Modular interfaces, easier integrations, faster experiments, and clear separation between each RAG step.</p></GlassCard>
        </div>
        <GlassCard className="border-cyan-200 bg-cyan-50 px-5 py-3 text-center"><p className="text-base font-black text-cyan-950">LangChain-style orchestration structures the workflow; intelligence comes from the LLMs and knowledge comes from official documentation.</p><p className="mt-1 text-sm font-bold text-cyan-800">Orchestration glue, not the AI model.</p></GlassCard>
      </div>
    </SlideShell>
  )
}

function WhyBgeBackup() {
  const reasons = [
    ["Designed for retrieval", "Semantic retrieval, ranking, clustering, and QA align directly with documentation search.", Search],
    ["Strong benchmark foundation", "The C-Pack paper reports strong C-MTEB results and state-of-the-art English MTEB performance at release.", CheckCircle2],
    ["Rich semantic representation", "bge-large-en-v1.5 produces 1024-dimensional embeddings for technical concepts and procedures.", BrainCircuit],
    ["Practical for enterprise RAG", "Open-weight, locally deployable, and easy to integrate with Qdrant without a closed embedding API.", Database],
  ] as const

  return (
    <SlideShell eyebrow="Model Choice Q&A" title="Why BGE Embeddings?" subtitle="A strong embedding model for technical retrieval" backup>
      <div className="mx-auto grid h-full w-full max-w-[1200px] content-center gap-4">
        <div className="grid gap-4 md:grid-cols-[0.95fr_1.05fr]">
          <div className="grid grid-cols-2 gap-3">
            {reasons.map(([title, text, Icon]) => <GlassCard key={title} className="min-h-[128px] border-cyan-200 bg-cyan-50 p-3"><div className="flex items-center gap-2"><Icon className="h-5 w-5 flex-none text-cyan-700" /><h2 className="text-sm font-black text-cyan-950">{title}</h2></div><p className="mt-2 text-xs leading-5 text-slate-700">{text}</p></GlassCard>)}
          </div>
          <div className="grid content-start gap-3">
            <GlassCard className="border-blue-200 bg-blue-50 p-3"><PipelineRow steps={[{ label: "Question", icon: Globe2 }, { label: "BGE Embedding", icon: BrainCircuit }, { label: "Qdrant Search", icon: Database }, { label: "Relevant Chunks", icon: CheckCircle2 }]} /></GlassCard>
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-cyan-700">BGE benchmark evidence</p>
              <CompactTable headers={["Model", "Dim", "Retrieval", "Re-rank", "Average"]} highlight="BGE-finetune" rows={[
                ["OpenAI-Ada-002", "1536", "52.00", "54.28", "53.02"],
                ["M3E-large", "1024", "54.75", "59.66", "57.66"],
                ["BGE-finetune", "1024", "71.53", "65.11", "63.96"],
              ]} />
              <p className="mt-1 text-[10px] font-semibold text-slate-500">Source: Xiao et al., SIGIR 2024 — C-Pack / BGE, Table 3.</p>
            </div>
          </div>
        </div>
        <GlassCard className="border-emerald-200 bg-emerald-50 px-5 py-3 text-center"><p className="text-base font-black text-emerald-950">BGE improves semantic retrieval while remaining deployable in a controlled RAG architecture.</p><p className="mt-1 text-xs font-semibold text-emerald-800">Dense retrieval understands meaning; BM25 protects exact OpenShift terminology.</p></GlassCard>
      </div>
    </SlideShell>
  )
}

function WhyLlamaBackup() {
  const reasons = [
    ["Open-weight and deployable", "Local or controlled deployment with Ollama keeps documentation, prompts, and queries under organizational control.", Lock],
    ["Multiple sizes", "8B supports fast online work; 70B supports quality-sensitive judging and extraction.", Layers3],
    ["Strong general capabilities", "The Llama 3 paper evaluates knowledge, coding, math, reasoning, and tool use.", BrainCircuit],
    ["Grounded RAG role", "Llama consumes Neo4j and Qdrant evidence; official OpenShift documentation remains the knowledge source.", ShieldCheck],
  ] as const

  return (
    <SlideShell eyebrow="Model Choice Q&A" title="Why Llama Models?" subtitle="Open-weight models for routing, generation, judging, and KG extraction" backup>
      <div className="mx-auto grid h-full w-full max-w-[1200px] content-center gap-3">
        <div className="grid gap-3 md:grid-cols-[0.78fr_1.22fr]">
          <div className="grid grid-cols-2 gap-2">
            {reasons.map(([title, text, Icon]) => <GlassCard key={title} className="min-h-[115px] border-purple-200 bg-purple-50 p-3"><div className="flex items-center gap-2"><Icon className="h-5 w-5 flex-none text-purple-700" /><h2 className="text-sm font-black text-purple-950">{title}</h2></div><p className="mt-2 text-[11px] leading-4 text-slate-700">{text}</p></GlassCard>)}
          </div>
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-purple-700">Selected Llama 3 benchmark evidence</p>
            <CompactTable headers={["Benchmark", "Llama 3 8B", "Llama 3 70B", "Why it matters"]} rows={[
              ["MMLU", "69.4", "83.6", "Knowledge and reasoning"],
              ["HumanEval", "72.6", "80.5", "Code understanding"],
              ["GSM8K", "84.5", "95.1", "Step-by-step reasoning"],
              ["ARC Challenge", "83.4", "94.8", "Scientific reasoning"],
              ["BFCL", "76.1", "84.8", "Tool/function use"],
            ]} />
            <p className="mt-1 text-[10px] font-semibold text-slate-500">Source: Meta AI, 2024 — The Llama 3 Herd of Models, Table 2. These values support the family-size tradeoff, not project benchmark results.</p>
          </div>
        </div>
        <GlassCard className="p-3">
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">Role in this project</p>
          <div className="grid grid-cols-4 gap-2 text-center text-xs">
            {[['Router','llama3.1:8b','Fast path classification'],['Generator','llama3.1:8b','Low-latency answers'],['Judge','llama3.3:70b','Stronger groundedness review'],['KG extraction','llama3.3:70b','Better entity and relation extraction']].map(([task, model, reason]) => <div key={task} className="rounded-md border border-slate-200 bg-slate-50 p-2"><p className="font-black text-slate-950">{task}</p><p className="mt-1 font-bold text-purple-700">{model}</p><p className="mt-1 leading-4 text-slate-500">{reason}</p></div>)}
          </div>
        </GlassCard>
        <GlassCard className="border-emerald-200 bg-emerald-50 px-5 py-3 text-center"><p className="text-base font-black text-emerald-950">The choice was not one model for everything: 8B handles real-time interaction, while 70B handles quality-sensitive reasoning and extraction.</p></GlassCard>
      </div>
    </SlideShell>
  )
}

function MetricDefinitionCard({ title, definition, example, concept = "data" }: { title: string; definition: string; example?: string; concept?: Concept }) {
  const tone = conceptColors[concept]
  return <GlassCard className={`${tone.border} ${tone.bg} p-4`}><h2 className={`text-lg font-black ${tone.text}`}>{title}</h2><p className="mt-2 text-sm leading-5 text-slate-700">{definition}</p>{example && <p className="mt-2 text-xs font-semibold leading-5 text-slate-500">Example: {example}</p>}</GlassCard>
}

function VectorScoringBackup() {
  return (
    <SlideShell eyebrow="Vector Retrieval Q&A" title="How Vector Retrieval Scoring Works" subtitle="Dense similarity + BM25 exact match + weighted fusion" backup>
      <div className="mx-auto grid h-full w-full max-w-[1180px] content-center gap-5">
        <div className="grid gap-4 md:grid-cols-3">
          <MetricDefinitionCard title="Dense similarity" concept="vector" definition="Embeddings capture semantic meaning; cosine similarity measures how close query and chunk vectors are." example="S_dense(q,d) = cos(E(q), E(d)) = E(q) · E(d) / (||E(q)|| ||E(d)||)" />
          <MetricDefinitionCard title="BM25 exact match" concept="scoring" definition="Important rare terms, commands, resource names, and parameters receive stronger lexical scores." example="BM25(q,d) = Σ IDF(t) × [f(t,d)(k1+1) / (f(t,d)+k1(1-b+b|d|/avgdl))]" />
          <MetricDefinitionCard title="Weighted fusion" concept="processing" definition="Dense meaning and sparse exact matching contribute to one ranking score." example="S_fused(d) = αS_dense(q,d) + (1-α)S_BM25(q,d)" />
        </div>
        <div className="grid items-center gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
          <ConceptNode label="Dense semantic score" icon={BrainCircuit} concept="vector" centered /><AnimatedArrow /><ConceptNode label="BM25 exact-term score" icon={Search} concept="scoring" centered /><AnimatedArrow delay={0.2} /><ConceptNode label="Fused ranking" note="α = 0.6" icon={GitBranch} concept="success" centered />
        </div>
        <GlassCard className="border-cyan-200 bg-cyan-50 px-5 py-3 text-center"><p className="text-base font-black text-cyan-950">α = 0.6 gives semantic retrieval slightly more influence while preserving exact OpenShift terminology.</p></GlassCard>
      </div>
    </SlideShell>
  )
}

function AlphaSelectionBackup() {
  const steps: Step[] = [
    { label: "Labelled questions", icon: FileText }, { label: "Try α = 0.0 ... 1.0", icon: Sparkles }, { label: "Dense + BM25", icon: Search }, { label: "Fuse scores", icon: GitBranch }, { label: "Evaluate ranking", icon: CheckCircle2 }, { label: "Select α = 0.6", icon: ShieldCheck },
  ]
  return (
    <SlideShell eyebrow="Vector Retrieval Q&A" title="Why α = 0.6?" subtitle="Grid search on the project evaluation dataset" backup>
      <div className="mx-auto grid h-full w-full max-w-[1200px] content-center gap-5">
        <GlassCard className="border-blue-200 bg-blue-50 p-5"><PipelineRow steps={steps} /></GlassCard>
        <div className="grid gap-4 md:grid-cols-3">
          <MetricDefinitionCard title="Evaluation subset" concept="data" definition="Use labelled VECTOR and HYBRID questions from the 200-question dataset, because α controls dense-versus-sparse retrieval." />
          <MetricDefinitionCard title="Selection metrics" concept="scoring" definition="Compare ranking quality with Hit@10, MRR@10, Recall@10, and nDCG@10 for each candidate weight." />
          <MetricDefinitionCard title="Interpretation" concept="success" definition="Near 1 favors semantic similarity; near 0 favors exact BM25 terms. The selected 0.6 keeps both signals useful." />
        </div>
        <GlassCard className="border-emerald-200 bg-emerald-50 p-4"><p className="text-center text-lg font-black text-emerald-950">α was selected by evaluation, not chosen randomly. No unsupported per-weight result values are asserted here.</p></GlassCard>
      </div>
    </SlideShell>
  )
}

function GoldenEvidenceDatasetBackup() {
  const baseFields = [
    ["question_id", "Unique question ID"],
    ["question", "User question"],
    ["reference_answer", "Expected answer"],
    ["type_label", "GRAPH / VECTOR / HYBRID"],
  ]
  const evidenceFields = [
    ["gold_chunk_ids", "Relevant documentation chunks"],
    ["gold_graph_triples", "Relevant KG triples"],
    ["relevance_grade", "0 irrelevant to 3 highly relevant"],
    ["source_document / section", "Official evidence location"],
  ]

  return (
    <SlideShell eyebrow="Evaluation Dataset Q&A" title="LLM-Assisted Golden Evidence Dataset" subtitle="How retrieval and reranking metrics were evaluated" backup>
      <div className="mx-auto grid h-full w-full max-w-[1200px] content-center gap-3">
        <div className="grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
          <GlassCard className="border-blue-200 bg-blue-50 p-3">
            <div className="flex items-center gap-2"><Database className="h-5 w-5 text-blue-700" /><h2 className="font-black text-blue-950">1. Base dataset</h2></div>
            <p className="mt-2 text-sm leading-5 text-slate-700">200 questions, reference answers, and GRAPH / VECTOR / HYBRID labels for router and answer-quality evaluation.</p>
          </GlassCard>
          <div className="grid place-items-center"><AnimatedArrow /></div>
          <GlassCard className="border-purple-200 bg-purple-50 p-3">
            <div className="flex items-center gap-2"><BrainCircuit className="h-5 w-5 text-purple-700" /><h2 className="font-black text-purple-950">2. Golden evidence generation</h2></div>
            <p className="mt-2 text-sm leading-5 text-slate-700">Claude reviewed the question, reference answer, and candidate official chunks or KG triples to propose supporting evidence and relevance grades.</p>
          </GlassCard>
          <div className="grid place-items-center"><AnimatedArrow delay={0.2} /></div>
          <GlassCard className="border-emerald-200 bg-emerald-50 p-3">
            <div className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-emerald-700" /><h2 className="font-black text-emerald-950">3. Metric calculation</h2></div>
            <p className="mt-2 text-sm leading-5 text-slate-700">Scripts compare ranked retrieved chunks or triples with golden evidence to calculate Hit@10, MRR@10, Recall@10, and nDCG@10.</p>
          </GlassCard>
        </div>

        <div className="grid min-h-0 gap-3 md:grid-cols-[0.9fr_1.1fr]">
          <div className="grid gap-3">
            <GlassCard className="p-3">
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">Dataset schema</p>
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-md border border-blue-200 bg-blue-50 p-2">
                  <p className="mb-1 text-xs font-black text-blue-900">Base fields</p>
                  {baseFields.map(([field, meaning]) => <p key={field} className="border-t border-blue-100 py-1 text-[11px] leading-4 text-slate-600"><code className="font-bold text-blue-900">{field}</code> — {meaning}</p>)}
                </div>
                <div className="rounded-md border border-amber-200 bg-amber-50 p-2">
                  <p className="mb-1 text-xs font-black text-amber-900">Evidence fields</p>
                  {evidenceFields.map(([field, meaning]) => <p key={field} className="border-t border-amber-100 py-1 text-[11px] leading-4 text-slate-600"><code className="font-bold text-amber-900">{field}</code> — {meaning}</p>)}
                </div>
              </div>
            </GlassCard>
            <GlassCard className="border-rose-200 bg-rose-50 p-3">
              <p className="text-xs font-black uppercase tracking-wide text-rose-800">Important clarification</p>
              <p className="mt-1 text-xs leading-5 text-slate-700">Claude was an annotation assistant, not the source of truth and not the final evaluator. Official OpenShift chunks and graph triples remained the evidence; scripts calculated the metrics.</p>
            </GlassCard>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <GlassCard className="border-slate-300 bg-slate-950 p-3 text-slate-100">
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-cyan-300">Compact example</p>
              <pre className="whitespace-pre-wrap text-[10px] leading-4 text-slate-100">{`{
  "question_id": "q_001",
  "question": "How does a Route reach a Pod?",
  "type_label": "GRAPH",
  "reference_answer": "Route → Service → Pod",
  "gold_graph_triples": [
    ["Route", "targets", "Service"],
    ["Service", "selects", "Pod"]
  ],
  "gold_chunk_ids": ["routes_034", "services_012"],
  "relevance_grade": 3
}`}</pre>
            </GlassCard>
            <GlassCard className="border-purple-200 bg-purple-50 p-3">
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-purple-800">Annotation prompt summary</p>
              <div className="rounded-md border border-purple-200 bg-white p-3 text-xs leading-5 text-slate-700">
                <p className="font-bold text-purple-950">Given:</p>
                <p>Question + reference answer + candidate official chunks or KG triples.</p>
                <p className="mt-2 font-bold text-purple-950">Task:</p>
                <p>Select direct supporting evidence, invent nothing, grade relevance from 0 to 3, and return JSON with IDs, triples, grade, and justification.</p>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </SlideShell>
  )
}

function JudgeThresholdBackup() {
  return (
    <SlideShell eyebrow="Self-Correction Q&A" title="Why the Judge Threshold Is 7" subtitle="Balancing reliability and unnecessary regeneration" backup>
      <div className="mx-auto grid h-full w-full max-w-[1180px] content-center gap-5">
        <div className="grid gap-4 md:grid-cols-3">
          <MetricDefinitionCard title="Why not lower?" concept="security" definition="A low boundary can accept weakly supported or partially hallucinated answers." />
          <MetricDefinitionCard title="Why 7/10?" concept="success" definition="The answer must be mostly grounded, relevant, and citation-supported before acceptance." />
          <MetricDefinitionCard title="Why not higher?" concept="scoring" definition="An overly strict boundary causes unnecessary correction loops and added latency." />
        </div>
        <GlassCard className="p-5"><PipelineRow steps={[{ label: "Question + Context + Answer", icon: FileText }, { label: "70B Judge JSON", icon: ShieldCheck }, { label: "Score ≥ 7: Accept", icon: CheckCircle2 }, { label: "Score < 7: Hint", icon: AlertTriangle }, { label: "Regenerate", icon: Workflow }]} /></GlassCard>
        <div className="grid gap-3 md:grid-cols-2"><GlassCard className="border-rose-200 bg-rose-50 p-4"><p className="font-black text-rose-950">Judge output</p><p className="mt-2 text-sm text-slate-700">groundedness_score, reasoning, and citations_found</p></GlassCard><GlassCard className="border-blue-200 bg-blue-50 p-4"><p className="font-black text-blue-950">Stop rule</p><p className="mt-2 text-sm text-slate-700">Accept at score ≥ 7, or stop after a maximum of 2 refinement attempts.</p></GlassCard></div>
      </div>
    </SlideShell>
  )
}

function RouterMetricsBackup() {
  return (
    <SlideShell eyebrow="Evaluation Metrics Q&A" title="Router Evaluation Metrics" subtitle="Evaluating GRAPH / VECTOR / HYBRID classification" backup>
      <div className="mx-auto grid h-full w-full max-w-[1180px] content-center gap-4">
        <GlassCard className="border-purple-200 bg-purple-50 p-4"><PipelineRow steps={[{ label: "User Question", icon: Globe2 }, { label: "Router", icon: GitBranch }, { label: "GRAPH", icon: Network }, { label: "VECTOR", icon: Database }, { label: "HYBRID", icon: Workflow }]} /></GlassCard>
        <div className="grid gap-3 md:grid-cols-3">
          <MetricDefinitionCard title="Accuracy" concept="llm" definition="How often the router chooses the correct path." example="91 correct choices out of 100 gives 91% accuracy." />
          <MetricDefinitionCard title="Precision" concept="llm" definition="When a class is predicted, how often that prediction is correct?" example="Of all predicted GRAPH queries, how many truly are GRAPH?" />
          <MetricDefinitionCard title="Recall" concept="llm" definition="Among all real examples of a class, how many did the router find?" example="Of all true GRAPH queries, how many were routed to GRAPH?" />
          <MetricDefinitionCard title="F1-score" concept="llm" definition="One balanced score combining precision and recall." />
          <MetricDefinitionCard title="Confusion matrix" concept="llm" definition="Shows correct decisions and which classes are confused." example="HYBRID questions sometimes predicted as GRAPH." />
        </div>
      </div>
    </SlideShell>
  )
}

function RetrievalMetricsBackup() {
  return (
    <SlideShell eyebrow="Evaluation Metrics Q&A" title="Retrieval Evaluation Metrics" subtitle="Checking whether the system retrieved useful evidence" backup>
      <div className="mx-auto grid h-full w-full max-w-[1180px] content-center gap-4">
        <div className="grid gap-4 md:grid-cols-2">
          <MetricDefinitionCard title="Hit@10" concept="graph" definition="Did at least one relevant result appear in the first 10?" example="Relevant evidence at rank 7 means a successful hit." />
          <MetricDefinitionCard title="MRR@10" concept="vector" definition="How early did the first relevant result appear? Earlier ranks receive higher reciprocal-rank scores." example="Rank 1 scores higher than rank 9." />
          <MetricDefinitionCard title="Recall@10" concept="graph" definition="How much of all relevant evidence appeared in the top 10?" example="3 retrieved relevant chunks out of 5 gives recall 3/5." />
          <MetricDefinitionCard title="nDCG@10" concept="scoring" definition="Are the most useful results ranked near the top, accounting for graded relevance and position?" example="A highly relevant chunk at rank 1 is better than at rank 8." />
        </div>
        <GlassCard className="p-4"><div className="grid grid-cols-10 gap-2">{Array.from({ length: 10 }, (_, index) => <div key={index} className={`rounded-md border px-2 py-4 text-center text-sm font-black ${[0, 3, 6].includes(index) ? "border-emerald-300 bg-emerald-50 text-emerald-900" : "border-slate-200 bg-slate-50 text-slate-500"}`}>{index + 1}</div>)}</div><p className="mt-3 text-center text-sm font-semibold text-slate-600">Applied to graph, vector, and hybrid retrieval.</p></GlassCard>
      </div>
    </SlideShell>
  )
}

function RerankerMetricsBackup() {
  return (
    <SlideShell eyebrow="Evaluation Metrics Q&A" title="Reranker Evaluation Metrics" subtitle="Checking whether the best context is placed first" backup>
      <div className="mx-auto grid h-full w-full max-w-[1120px] content-center gap-5">
        <GlassCard className="border-amber-200 bg-amber-50 p-5"><PipelineRow steps={[{ label: "Candidate Pool", icon: Layers3 }, { label: "BGE Reranker", icon: Search }, { label: "Top-10 Context Chunks", icon: CheckCircle2 }]} /></GlassCard>
        <div className="grid gap-4 md:grid-cols-2"><MetricDefinitionCard title="MRR@10" concept="scoring" definition="Checks the position of the first useful candidate after reranking." example="A useful chunk moving from rank 8 to rank 1 greatly improves the score." /><MetricDefinitionCard title="nDCG@10" concept="scoring" definition="Checks whether the most useful candidates are collectively moved toward the top." example="Highly relevant evidence should precede partially relevant evidence." /></div>
        <GlassCard className="border-blue-200 bg-blue-50 px-6 py-4 text-center"><p className="text-lg font-black text-blue-950">The generator sees limited context, so the strongest evidence must be ranked first.</p></GlassCard>
      </div>
    </SlideShell>
  )
}

function AnswerQualityMetricsBackup() {
  const metrics = [
    ["Context Recall", "Did retrieval provide enough evidence to answer?", "data"], ["Faithfulness", "Did the answer avoid claims unsupported by context?", "security"], ["Answer Relevancy", "Does the response directly answer the question?", "llm"], ["F1-score", "How closely does the generated answer match the reference?", "scoring"], ["HR@5", "Did useful evidence appear within the first five results?", "success"],
  ] as const
  return (
    <SlideShell eyebrow="Evaluation Metrics Q&A" title="Answer Quality Metrics" subtitle="Evaluating the generated response" backup>
      <div className="mx-auto grid h-full w-full max-w-[1180px] content-center gap-4">
        <GlassCard className="border-purple-200 bg-purple-50 p-4"><PipelineRow steps={[{ label: "Retrieved Context", icon: Layers3 }, { label: "Generator", icon: Bot }, { label: "Final Answer", icon: CheckCircle2 }]} /></GlassCard>
        <div className="grid gap-3 md:grid-cols-5">{metrics.map(([title, text, concept]) => <MetricDefinitionCard key={title} title={title} definition={text} concept={concept as Concept} />)}</div>
        <div className="grid grid-cols-3 gap-3 text-center"><GlassCard className="p-3"><p className="font-black text-rose-800">Grounded?</p></GlassCard><GlassCard className="p-3"><p className="font-black text-purple-800">Relevant?</p></GlassCard><GlassCard className="p-3"><p className="font-black text-emerald-800">Complete?</p></GlassCard></div>
      </div>
    </SlideShell>
  )
}

function AnswerQualityCalculationBackup() {
  const comparisons = [
    { title: "Answer Relevancy", left: "Question", right: "Generated Answer", definition: "Is the answer on-topic and useful for the question?", example: "A Route-to-Pod question should receive a Route-to-Pod explanation.", concept: "data" as Concept },
    { title: "Faithfulness", left: "Generated Answer", right: "Retrieved Contexts", definition: "Are the answer's claims supported by retrieved documentation?", example: "Unsupported claims reduce faithfulness.", concept: "security" as Concept },
    { title: "Context Recall", left: "Reference Answer", right: "Retrieved Contexts", definition: "Did retrieval bring enough evidence to reconstruct the expected answer?", example: "Missing one of three required facts lowers recall.", concept: "graph" as Concept },
    { title: "Token F1", left: "Generated Answer", right: "Reference Answer", definition: "How closely do generated and expected answers overlap at token level?", example: "Higher shared word-level content raises Token F1.", concept: "scoring" as Concept },
  ]

  return (
    <SlideShell eyebrow="Answer Quality Q&A" title="How Answer Quality Metrics Are Calculated" subtitle="Which elements are compared during evaluation" backup>
      <div className="mx-auto grid h-full w-full max-w-[1180px] content-center gap-4">
        <GlassCard className="border-blue-200 bg-blue-50 p-4">
          <PipelineRow steps={[
            { label: "Question", icon: Globe2 },
            { label: "Retrieved Contexts", icon: Search },
            { label: "Generated Answer", icon: Bot },
            { label: "Reference Answer", icon: FileText },
          ]} />
        </GlassCard>

        <div className="grid gap-3 md:grid-cols-2">
          {comparisons.map(({ title, left, right, definition, example, concept }) => {
            const tone = conceptColors[concept]
            return (
              <GlassCard key={title} className={`${tone.border} ${tone.bg} p-4`}>
                <div className="flex items-center justify-between gap-3">
                  <h2 className={`text-lg font-black ${tone.text}`}>{title}</h2>
                  <span className="rounded-md border border-rose-200 bg-white px-2 py-1 text-xs font-bold text-rose-700">Metric</span>
                </div>
                <div className="mt-3 flex items-center justify-center gap-3 rounded-md border border-white bg-white/80 px-3 py-2 text-center text-sm font-black text-slate-900 shadow-sm">
                  <span>{left}</span><ArrowRight className="h-5 w-5 flex-none text-rose-600" /><span>{right}</span>
                </div>
                <p className="mt-3 text-sm font-semibold leading-5 text-slate-700">{definition}</p>
                <p className="mt-1 text-xs leading-5 text-slate-500">{example}</p>
              </GlassCard>
            )
          })}
        </div>

        <GlassCard className="border-slate-200 px-5 py-3">
          <div className="grid gap-2 text-sm md:grid-cols-2">
            <p className="text-slate-700"><span className="font-black text-slate-950">Dataset fields:</span> Question, reference answer, and GRAPH / VECTOR / HYBRID type label.</p>
            <p className="text-slate-700"><span className="font-black text-slate-950">Pipeline outputs:</span> Retrieved contexts and generated answer.</p>
          </div>
        </GlassCard>
      </div>
    </SlideShell>
  )
}

function CorrectionLatencyMetricsBackup() {
  return (
    <SlideShell eyebrow="Evaluation Metrics Q&A" title="Self-Correction and Latency Metrics" subtitle="Evaluating reliability and response time" backup>
      <div className="mx-auto grid h-full w-full max-w-[1180px] content-center gap-5">
        <GlassCard className="border-rose-200 bg-rose-50 p-5"><PipelineRow steps={[{ label: "Answer", icon: Bot }, { label: "Judge", icon: ShieldCheck }, { label: "≥ 7 Accept", icon: CheckCircle2 }, { label: "< 7 Correct", icon: Workflow }]} /></GlassCard>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <MetricDefinitionCard title="Groundedness score" concept="security" definition="Judge score from 0 to 10 estimating support from retrieved context. ≥ 7 accepts; < 7 corrects." />
          <MetricDefinitionCard title="Self-correction success" concept="success" definition="How often initially weak answers improve after the correction loop." />
          <MetricDefinitionCard title="p50 latency" concept="data" definition="Median response time: half of queries finish faster and half slower." />
          <MetricDefinitionCard title="p95 latency" concept="scoring" definition="Near worst-case time: 95% of queries finish faster than this value." />
        </div>
      </div>
    </SlideShell>
  )
}

function PipelineMetricsMapBackup() {
  const stages = [
    ["Router", "Accuracy · Precision · Recall · F1 · Confusion matrix", "llm"], ["Retrieval", "Hit@10 · MRR@10 · Recall@10 · nDCG@10", "graph"], ["Reranker", "nDCG@10 · MRR@10", "scoring"], ["Generator / Answer", "Context Recall · Faithfulness · Relevancy · F1 · HR@5", "vector"], ["Judge / Correction", "Groundedness · Self-correction success", "security"], ["Performance", "p50 latency · p95 latency", "success"],
  ] as const
  return (
    <SlideShell eyebrow="Evaluation Metrics Q&A" title="Where Each Metric Fits in the Pipeline" backup>
      <div className="mx-auto grid h-full w-full max-w-[1200px] content-center gap-5">
        <GlassCard className="p-4"><PipelineRow steps={[{ label: "User Question", icon: Globe2 }, { label: "Router", icon: GitBranch }, { label: "Retrieval", icon: Search }, { label: "Reranker", icon: Layers3 }, { label: "Generator", icon: Bot }, { label: "Judge", icon: ShieldCheck }, { label: "Final Answer", icon: CheckCircle2 }]} /></GlassCard>
        <div className="grid gap-3 md:grid-cols-3">{stages.map(([title, metrics, concept]) => <MetricDefinitionCard key={title} title={title} definition={metrics} concept={concept as Concept} />)}</div>
        <GlassCard className="border-blue-200 bg-blue-50 px-5 py-3 text-center"><p className="text-lg font-black text-blue-950">Each metric evaluates one specific stage, from routing decision to final grounded answer.</p></GlassCard>
      </div>
    </SlideShell>
  )
}

export default function PresentationPage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const onStart = () => setCurrentSlide(1)
  const onNavigate = (slide: number) => setCurrentSlide(slide)

  const slides = useMemo(() => [
    <Hero key="hero" onStart={onStart} />,
    <LinsoftCompanySlide key="linsoft-company" />,
    <Outline key="outline" onNavigate={onNavigate} />,
    <SectionDivider key="section-problem" number="02" title="Problem and Proposed Solution" subtitle="Why OpenShift documentation needs topology-aware retrieval and grounded answer verification." />,
    <ProblemSlides key="problem" />,
    <StructureExample key="example" />,
    <ProposedSolution key="solution" />,
    <SectionDivider key="section-data" number="03" title="Data and Ingestion" subtitle="From official OpenShift documentation to a structured hybrid knowledge base." />,
    <DataSources key="data" />,
    <PdfComplexity key="pdf-complexity" />,
    <DocumentExtraction key="document-extraction" />,
    <PdfExtractionBeforeAfter key="pdf-before-after" />,
    <AsciiDocSource key="adoc-source" />,
    <AsciiDocBeforeAfter key="adoc-before-after" />,
    <IngestionPipeline key="ingestion" />,
    <WhatIsLightRag key="what-is-lightrag" />,
    <LightRagPipeline key="lightrag" />,
    <KnowledgeGraphStats key="graph-stats" />,
    <VectorStoreStats key="vector-stats" />,
    <SectionDivider key="section-orchestrator" number="04" title="Hybrid RAG Architecture" subtitle="How online questions are routed, retrieved, reranked, generated, and judged." />,
    <OrchestratorPipeline key="orchestrator" />,
    <GraphRetrieval key="graph" />,
    <VectorRetrieval key="vector" />,
    <RerankerSlide key="reranker" />,
    <Generation key="generation" />,
    <SelfCorrection key="self-correction" />,
    <SectionDivider key="section-deployment" number="05" title="OpenShift Deployment" subtitle="Containerized microservices deployed on an enterprise OpenShift cluster." />,
    <VmToContainers key="vm-to-containers" />,
    <WhyOrchestration key="why-orchestration" />,
    <OpenShiftValueSummary key="openshift-value-summary" />,
    <SectionDivider key="section-benchmarks" number="06" title="Benchmark Results" subtitle="Measured routing, retrieval, reranking, answer quality, and latency outcomes." />,
    <BenchmarkOverview key="benchmark-overview" />,
    <RetrievalBenchmarks key="retrieval-benchmarks" />,
    <SystemBenchmarks key="system-benchmarks" />,
    <FinalSectionDivider key="section-limitations-conclusion" />,
    <LimitationsFuture key="limits" />,
    <Conclusion key="conclusion" />,
    <ThankYou key="thank-you" />,
    <ZeroShotKgBackup key="zero-shot-kg-backup" />,
    <KnowledgeGraphStructureBackup key="kg-structure-backup" />,
    <LangChainStyleBackup key="langchain-style-backup" />,
    <WhyBgeBackup key="why-bge-backup" />,
    <WhyLlamaBackup key="why-llama-backup" />,
    <VectorScoringBackup key="vector-scoring-backup" />,
    <AlphaSelectionBackup key="alpha-selection-backup" />,
    <GoldenEvidenceDatasetBackup key="golden-evidence-dataset-backup" />,
    <JudgeThresholdBackup key="judge-threshold-backup" />,
    <RouterMetricsBackup key="router-metrics-backup" />,
    <RetrievalMetricsBackup key="retrieval-metrics-backup" />,
    <RerankerMetricsBackup key="reranker-metrics-backup" />,
    <AnswerQualityMetricsBackup key="answer-quality-metrics-backup" />,
    <AnswerQualityCalculationBackup key="answer-quality-calculation-backup" />,
    <CorrectionLatencyMetricsBackup key="correction-latency-metrics-backup" />,
    <PipelineMetricsMapBackup key="pipeline-metrics-map-backup" />,
    <RouterEvaluation key="router-evaluation-backup" />,
    <OpenShiftComponents key="openshift-components-backup" />,
    <Deployment key="deployment-backup" />,
  ], [])

  const slideTitles = useMemo(() => [
    "Title",
    "Host Company: Linsoft",
    "Table of Contents",
    "02 Problem and Proposed Solution",
    "Problem",
    "Topology Example",
    "Proposed Solution",
    "03 Data and Ingestion",
    "Data Sources",
    "PDF Documentation Complexity",
    "Document Extraction",
    "PDF Extraction Before and After",
    "AsciiDoc Source Files",
    "AsciiDoc Conversion Before and After",
    "Data Extraction & Ingestion",
    "What is LightRAG?",
    "LightRAG Internal Pipeline",
    "Knowledge Graph Statistics",
    "Vector Store Statistics",
    "04 Hybrid RAG Architecture",
    "Complete Project Pipeline",
    "Graph Retrieval",
    "Vector Retrieval",
    "BGE Reranker",
    "Generation",
    "Self-Correction Loop",
    "05 OpenShift Deployment",
    "From Virtual Machines to Containers",
    "Why an Orchestrator Is Needed",
    "Why OpenShift Matters for This Project",
    "06 Benchmark Results",
    "Evaluation Overview",
    "Retrieval and Reranker Benchmarks",
    "Final Hybrid System Results",
    "07 Limitations and Conclusion",
    "Limitations & Future Work",
    "Conclusion",
    "Thank You for Your Attention",
    "Backup Q&A - Why Zero-Shot LLMs for KG Creation?",
    "Backup Q&A - Knowledge Graph Structure",
    "Backup Q&A - Why a LangChain-Style RAG Orchestrator?",
    "Backup Q&A - Why BGE Embeddings?",
    "Backup Q&A - Why Llama Models?",
    "Backup Q&A - How Vector Retrieval Scoring Works",
    "Backup Q&A - Why Alpha = 0.6?",
    "Backup Q&A - LLM-Assisted Golden Evidence Dataset",
    "Backup Q&A - Why the Judge Threshold Is 7",
    "Backup Q&A - Router Evaluation Metrics",
    "Backup Q&A - Retrieval Evaluation Metrics",
    "Backup Q&A - Reranker Evaluation Metrics",
    "Backup Q&A - Answer Quality Metrics",
    "Backup Q&A - How Answer Quality Metrics Are Calculated",
    "Backup Q&A - Self-Correction and Latency Metrics",
    "Backup Q&A - Where Each Metric Fits in the Pipeline",
    "Backup Q&A - Router Performance and Confusion Matrix",
    "Backup Q&A - OpenShift Components",
    "Backup Q&A - Enterprise Deployment Map",
  ], [])

  const mainSlideCount = slides.length - 19

  return <PresentationLayout slides={slides} currentSlide={currentSlide} setCurrentSlide={setCurrentSlide} totalSlides={slides.length} mainSlideCount={mainSlideCount} slideTitles={slideTitles} />
}
