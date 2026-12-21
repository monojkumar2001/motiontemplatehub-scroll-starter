# MotionTemplateHub Scroll Starter

Free Next.js scroll-reveal starter by [MotionTemplateHub](https://www.motiontemplatehub.com/) — premium Next.js scroll, 3D & video templates with living demos and downloadable source code. New templates added regularly.

## What's inside

- `components/ui/MotionScrollReveal.tsx` — a small scroll-reveal wrapper. Fades and rises content as it enters the viewport, respects `prefers-reduced-motion`, no animation library required.
- `app/page.tsx` — a dark demo landing section using the component.

Also available on 21st.dev: https://21st.dev/@motiontemplatehub/components/motion-scroll-reveal

## Usage

```tsx
import { MotionScrollReveal } from "@/components/ui/MotionScrollReveal";

<MotionScrollReveal delay={140}>
  <h1>Build sites that inspire.</h1>
</MotionScrollReveal>
```

Props: `delay` (ms), `y` (rise distance in px), `once` (reveal only first time).

## Full templates

This starter is free under the MIT licence. Full tested templates — scroll, 3D and video, with complete source — are at [motiontemplatehub.com](https://www.motiontemplatehub.com/).
