"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { ArrowDown, ArrowUpRight, CirclePlay, Github, Linkedin, Mail, MapPin, Moon, Sun, TreeDeciduous, X } from "lucide-react";
import { motion, useReducedMotion, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { branches, profile } from "@/data/catalog";
import type { BranchId } from "@/data/types";

const MangoTree3D = dynamic(() => import("@/components/MangoTree3D"), { ssr: false });

type TreeProps = {
  branchCounts: Record<BranchId, number>;
  night: boolean;
  season: string;
  bangla: boolean;
  onSelectBranch: (branch: BranchId) => void;
};

function PortfolioTree({ branchCounts, night, season, bangla, onSelectBranch }: TreeProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState<"closed" | "poster" | "interactive">("closed");
  const [hoveredBranch, setHoveredBranch] = useState<BranchId | null>(null);
  const [treeReady, setTreeReady] = useState(false);
  const reduce = useReducedMotion() ?? false;
  const treeBranches = branches.map((branch) => ({
    id: branch.id,
    label: bangla ? branch.bangla : branch.label,
    count: branchCounts[branch.id],
  }));

  function selectBranch(branch: BranchId) {
    dialog.current?.close();
    onSelectBranch(branch);
  }

  function openTree() {
    const device = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    const preferPoster = reduce || device.connection?.saveData || (device.deviceMemory ?? 4) < 4;
    const webgl = preferPoster ? null : document.createElement("canvas").getContext("webgl2");
    setMode(webgl ? "interactive" : "poster");
    webgl?.getExtension("WEBGL_lose_context")?.loseContext();
    dialog.current?.showModal();
  }

  const canAnimate = mode === "interactive" && !reduce;

  return (
    <>
      <button
        type="button"
        className="explore-tree"
        aria-haspopup="dialog"
        onClick={openTree}
      >
        <TreeDeciduous size={18} aria-hidden="true" /> Explore tree
      </button>
      <dialog
        ref={dialog}
        className="tree-dialog"
        aria-labelledby="tree-dialog-title"
        onClose={() => {
          setMode("closed");
          setTreeReady(false);
          setHoveredBranch(null);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="tree-dialog-heading">
          <h2 id="tree-dialog-title">Explore my work</h2>
          <button type="button" className="icon-button" aria-label="Close tree" onClick={() => dialog.current?.close()}>
            <X size={20} />
          </button>
        </div>
        {mode !== "closed" && (
          <div className={`home-tree-stage${treeReady && canAnimate ? " home-tree-stage-ready" : ""}`}>
            <picture className="home-tree-poster">
              <source
                media="(max-width: 760px)"
                srcSet="/assets/images/mango-tree-poster-mobile.webp 380w"
                sizes="calc(100vw - 28px)"
                type="image/webp"
              />
              <Image
                src="/assets/images/mango-tree-poster-desktop.webp"
                alt="A mango tree with a leafy canopy and ripe fruit."
                fill
                loading="eager"
                sizes="(max-width: 760px) calc(100vw - 28px), (max-width: 900px) calc(100vw - 40px), 50vw"
              />
            </picture>
            {canAnimate && (
              <div className="home-tree-canvas">
                <MangoTree3D
                  branches={treeBranches}
                  hoveredBranch={hoveredBranch}
                  onHoverBranch={setHoveredBranch}
                  onSelectBranch={selectBranch}
                  onFirstFrame={() => setTreeReady(true)}
                  night={night}
                  season={season}
                  reducedMotion={reduce}
                />
              </div>
            )}
            <nav className="poster-branch-links" aria-label="Open a portfolio branch">
              {treeBranches.map((branch) => (
                <button
                  key={branch.id}
                  type="button"
                  className={`poster-branch-link poster-branch-${branch.id}${hoveredBranch === branch.id ? " is-active" : ""}`}
                  onPointerEnter={() => setHoveredBranch(branch.id)}
                  onPointerLeave={() => setHoveredBranch(null)}
                  onClick={() => selectBranch(branch.id)}
                  aria-label={`${branch.label}, ${branch.count} items`}
                >
                  <span>{branch.label}</span><small>{branch.count}</small>
                </button>
              ))}
            </nav>
          </div>
        )}
      </dialog>
    </>
  );
}

export default function HomeHero({
  onJump,
  onTryOjogor,
  night: defaultNight,
  ...treeProps
}: TreeProps & { onJump: (sectionId: string) => void; onTryOjogor: () => void }) {
  const [nightOverride, setNightOverride] = useState<boolean | null>(null);
  const [nightImage, setNightImage] = useState<"idle" | "ready" | "failed">("idle");
  const wantsNight = nightOverride ?? defaultNight;
  const night = wantsNight && nightImage === "ready";
  const loading = wantsNight && nightImage === "idle";
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 65, damping: 18 });
  const y = useSpring(0, { stiffness: 65, damping: 18 });

  return (
    <section
      className="home-hero"
      data-scene={night ? "night" : "day"}
      aria-labelledby="hero-title"
      onPointerMove={(event) => {
        if (reduce || event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        x.set(14 * (0.5 - (event.clientX - rect.left) / rect.width));
        y.set(10 * (0.5 - (event.clientY - rect.top) / rect.height));
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <div className="hero-landscape">
        <motion.div className="scene-art" style={{ x, y }}>
          <picture>
            <source media="(max-width: 760px)" srcSet="/assets/images/portfolio/dhaka-mobile.webp" />
            <Image
              src="/assets/images/portfolio/dhaka.webp"
              alt="Illustration of Ratul Hasan Ruhan coding under a mango tree overlooking Dhaka"
              fill
              loading="eager"
              fetchPriority="high"
              sizes="100vw"
            />
          </picture>
          {(wantsNight || nightImage === "ready") && (
            <picture className="night-art">
              <source media="(max-width: 760px)" srcSet="/assets/images/portfolio/dhaka-night-mobile.webp" />
              <Image
                src="/assets/images/portfolio/dhaka-night.webp"
                alt=""
                fill
                loading="eager"
                sizes="100vw"
                onLoad={() => setNightImage("ready")}
                onError={() => {
                  setNightImage("failed");
                  setNightOverride(false);
                }}
              />
            </picture>
          )}
        </motion.div>
      </div>
      {night && (
        <div className="fireflies" aria-hidden="true">
          <i /><i /><i /><i /><i /><i />
        </div>
      )}
      <div className="hero-inner">
        <div className="hero-intro">
          <a className="hero-availability" href={profile.booking} target="_blank" rel="noreferrer">
            <span aria-hidden="true" /> Book a call
          </a>
          <h1 id="hero-title">
            Hi, I’m <span>Ratul<svg aria-hidden="true" viewBox="0 0 240 23" preserveAspectRatio="none">
              <path fill="currentColor" d="M2 16Q94 -4 202 5Q232 7 238 14Q211 11 197 13Q99 9 28 21L34 18L4 22Z" />
            </svg></span><span className="visually-hidden"> Hasan Ruhan</span>.
          </h1>
          <p>
            Software engineer and founder of <a href={profile.appibrium} target="_blank" rel="noreferrer">Appibrium</a>.<br />
            I built <button type="button" className="ojogor-link" aria-haspopup="dialog" aria-label="Try Ojogor" onClick={onTryOjogor}>
              Ojogor <CirclePlay aria-hidden="true" />
            </button> so you can code in Bangla.
          </p>
          <div className="hero-actions">
            <button type="button" className="hero-work" onClick={() => onJump("featured")}>
              View my work <ArrowDown size={18} aria-hidden="true" />
            </button>
            <button type="button" className="hero-contact" onClick={() => onJump("contact")}>
              Let’s talk <ArrowUpRight size={19} aria-hidden="true" />
            </button>
          </div>
          <div className="hero-profiles">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email Ratul"><Mail /></a>
            <span><MapPin size={16} aria-hidden="true" /> {profile.location}</span>
          </div>
        </div>
        <button
          type="button"
          className="scene-toggle"
          aria-busy={loading}
          onClick={() => {
            if (nightImage === "failed") setNightImage("idle");
            setNightOverride(!wantsNight);
          }}
        >
          {night ? <Sun size={18} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
          {loading ? "Loading…" : night ? "Day view" : "Night view"}
        </button>
        {nightImage === "failed" && (
          <span className="scene-error" role="status">Couldn’t load night view. Try again.</span>
        )}
        <PortfolioTree {...treeProps} night={night} />
      </div>
    </section>
  );
}
