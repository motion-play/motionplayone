const STEPS = [
  {
    title: 'Stand in frame',
    body: 'Open a game and allow camera access. Line yourself up 6–8 feet from the screen so your whole body fits in view.',
    tag: 'Takes about five seconds',
  },
  {
    title: 'The model reads your pose',
    body: 'On-device pose detection locates 17 body keypoints — shoulders, elbows, wrists, hips, knees, ankles — many times a second.',
    tag: 'TensorFlow.js · 17 keypoints',
  },
  {
    title: 'Move and the game answers',
    body: 'Throw a punch, jump, squat or wave. Each keypoint becomes an input, and your score lands on the leaderboard.',
    tag: 'Live input · Leaderboard sync',
  },
]

const SPECS = [
  { label: 'Camera', value: 'Front-facing webcam' },
  { label: 'Room', value: '6–8 ft of space' },
  { label: 'Lighting', value: 'Even, front-lit' },
  { label: 'Install', value: 'None — runs in browser' },
]

const NOTES = [
  'Light your face and body from the front. Avoid sitting with a bright window behind you.',
  'Stand 6–8 feet (about 2 m) back so your head and ankles both stay in frame.',
  'Fitted clothing gives the model cleaner joints to read.',
  'Clear a little space around you before you start swinging.',
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 border-b border-border">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="label-mono text-primary">01 / How it works</p>
            <h2 className="mt-4 font-serif text-4xl font-bold uppercase leading-[0.95] tracking-[-0.03em] text-balance md:text-5xl">
              Three steps.
              <br />
              Zero gear.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
              Pose detection runs on your own device inside the browser, so there is nothing to plug in,
              download or pair before you play.
            </p>

            <dl className="mt-8 max-w-md border-t border-border">
              {SPECS.map((spec) => (
                <div key={spec.label} className="flex items-baseline justify-between gap-6 border-b border-border py-3">
                  <dt className="label-mono text-muted-foreground">{spec.label}</dt>
                  <dd className="text-right text-sm text-foreground">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <ol className="border-t border-border">
            {STEPS.map((step, index) => (
              <li
                key={step.title}
                className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 border-b border-border py-8 md:gap-8 md:py-10"
              >
                <span className="font-serif text-2xl font-bold leading-none tracking-tight text-primary md:text-3xl">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-serif text-xl font-bold uppercase tracking-tight md:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">{step.body}</p>
                  <p className="label-mono mt-4 text-muted-foreground/80">{step.tag}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 border-t border-border pt-8 md:mt-24">
          <h3 className="label-mono text-muted-foreground">Field notes — for clean tracking</h3>
          <ul className="mt-5 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {NOTES.map((note, index) => (
              <li key={note} className="flex flex-col gap-3 bg-background p-5">
                <span className="label-mono text-primary">N-{String(index + 1).padStart(2, '0')}</span>
                <span className="text-sm leading-relaxed text-muted-foreground">{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
