'use client'

import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

type Point = readonly [number, number]

const KEYPOINTS = [
  'nose',
  'leftEye',
  'rightEye',
  'leftEar',
  'rightEar',
  'leftShoulder',
  'rightShoulder',
  'leftElbow',
  'rightElbow',
  'leftWrist',
  'rightWrist',
  'leftHip',
  'rightHip',
  'leftKnee',
  'rightKnee',
  'leftAnkle',
  'rightAnkle',
] as const

const BONES: readonly (readonly [number, number])[] = [
  [1, 2],
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 4],
  [5, 7],
  [7, 9],
  [6, 8],
  [8, 10],
  [5, 6],
  [5, 11],
  [6, 12],
  [11, 12],
  [11, 13],
  [13, 15],
  [12, 14],
  [14, 16],
]

const HAND_AND_FOOT = new Set([9, 10, 15, 16])

interface Pose {
  label: string
  points: readonly Point[]
}

const POSES: readonly Pose[] = [
  {
    label: 'Ready',
    points: [
      [150, 96],
      [142, 88],
      [158, 88],
      [131, 94],
      [169, 94],
      [114, 136],
      [186, 136],
      [94, 184],
      [206, 184],
      [128, 128],
      [172, 128],
      [124, 242],
      [176, 242],
      [116, 310],
      [184, 310],
      [110, 380],
      [190, 380],
    ],
  },
  {
    label: 'Reach',
    points: [
      [150, 94],
      [142, 86],
      [158, 86],
      [131, 92],
      [169, 92],
      [114, 134],
      [186, 134],
      [76, 146],
      [224, 146],
      [34, 138],
      [266, 138],
      [124, 240],
      [176, 240],
      [110, 306],
      [190, 306],
      [98, 376],
      [202, 376],
    ],
  },
  {
    label: 'Punch',
    points: [
      [162, 96],
      [154, 88],
      [170, 88],
      [144, 94],
      [180, 94],
      [126, 138],
      [196, 134],
      [110, 184],
      [244, 140],
      [140, 132],
      [288, 132],
      [132, 244],
      [182, 240],
      [112, 308],
      [196, 310],
      [92, 378],
      [212, 378],
    ],
  },
  {
    label: 'Squat',
    points: [
      [150, 138],
      [142, 130],
      [158, 130],
      [131, 136],
      [169, 136],
      [122, 174],
      [178, 174],
      [98, 202],
      [202, 202],
      [124, 228],
      [176, 228],
      [124, 268],
      [176, 268],
      [96, 304],
      [204, 304],
      [116, 380],
      [184, 380],
    ],
  },
]

const EASE: [number, number, number, number] = [0.33, 1, 0.68, 1]
const HOLD_MS = 1900

export function TrackingStage() {
  const reduceMotion = useReducedMotion()
  const [poseIndex, setPoseIndex] = useState(0)

  useEffect(() => {
    if (reduceMotion) return
    const timer = window.setInterval(() => {
      setPoseIndex((index) => (index + 1) % POSES.length)
    }, HOLD_MS)
    return () => window.clearInterval(timer)
  }, [reduceMotion])

  const pose = POSES[poseIndex]
  const transition = reduceMotion ? { duration: 0 } : { duration: 0.85, ease: EASE }

  return (
    <figure className="relative w-full">
      <div className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-2.5">
          <span className="label-mono flex items-center gap-2 text-foreground">
            <span className="size-1.5 rounded-full bg-primary animate-blink" aria-hidden="true" />
            Live track
          </span>
          <span className="label-mono text-muted-foreground">CAM_01 · 30 FPS</span>
        </div>

        <div className="relative aspect-[4/5] w-full overflow-hidden bg-background">
          <div className="hud-grid absolute inset-0" aria-hidden="true" />
          <div className="animate-sweep absolute inset-x-0 h-px bg-primary" aria-hidden="true" />

          <span className="absolute left-3 top-3 size-3 border-l border-t border-foreground/40" aria-hidden="true" />
          <span className="absolute right-3 top-3 size-3 border-r border-t border-foreground/40" aria-hidden="true" />
          <span className="absolute bottom-3 left-3 size-3 border-b border-l border-foreground/40" aria-hidden="true" />
          <span className="absolute bottom-3 right-3 size-3 border-b border-r border-foreground/40" aria-hidden="true" />

          <div
            className="label-mono absolute inset-y-12 left-3 hidden flex-col justify-between text-[9px] text-muted-foreground/70 sm:flex"
            aria-hidden="true"
          >
            {['1.0', '0.8', '0.6', '0.4', '0.2', '0.0'].map((tick) => (
              <span key={tick}>{tick}</span>
            ))}
          </div>

          <svg
            viewBox="0 0 300 400"
            className="absolute inset-0 h-full w-full"
            role="img"
            aria-label={`Illustrative 17-point pose-tracking skeleton in the ${pose.label.toLowerCase()} position`}
          >
            <line
              x1="30"
              y1="390"
              x2="270"
              y2="390"
              stroke="var(--border)"
              strokeWidth="1"
              strokeDasharray="2 6"
            />

            {BONES.map(([start, end]) => (
              <motion.line
                key={`${start}-${end}`}
                initial={false}
                animate={{
                  x1: pose.points[start][0],
                  y1: pose.points[start][1],
                  x2: pose.points[end][0],
                  y2: pose.points[end][1],
                }}
                transition={transition}
                stroke="var(--foreground)"
                strokeOpacity={0.45}
                strokeWidth={2}
                strokeLinecap="round"
              />
            ))}

            {[9, 10].map((index) => (
              <motion.circle
                key={`halo-${index}`}
                initial={false}
                animate={{ cx: pose.points[index][0], cy: pose.points[index][1] }}
                transition={transition}
                r={13}
                fill="none"
                stroke="var(--primary)"
                strokeOpacity={0.4}
                strokeWidth={1}
              />
            ))}

            {pose.points.map(([x, y], index) => {
              const active = HAND_AND_FOOT.has(index)
              return (
                <motion.circle
                  key={KEYPOINTS[index]}
                  initial={false}
                  animate={{ cx: x, cy: y }}
                  transition={transition}
                  r={active ? 5 : 3.5}
                  fill={active ? 'var(--primary)' : 'var(--background)'}
                  stroke={active ? 'var(--primary)' : 'var(--foreground)'}
                  strokeWidth={1.5}
                />
              )
            })}
          </svg>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-border px-4 py-2.5">
          <span className="label-mono text-foreground" aria-live="off">
            Pose {String(poseIndex + 1).padStart(2, '0')} — {pose.label}
          </span>
          <span className="label-mono text-muted-foreground">KP 17/17</span>
        </div>
      </div>

      <figcaption className="label-mono mt-3 flex items-center justify-between gap-4 text-muted-foreground">
        <span>Fig. 01 — simulated rig</span>
        <span>17 landmarks</span>
      </figcaption>
    </figure>
  )
}
