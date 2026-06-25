# Morpho Enhanced Version - ULTIMATE Restoration Guide
## From 10/10 to 100000x Better - Complete Technical Specification

---

## EXECUTIVE SUMMARY

**Current State**: Basic git version (10% complete)
**Target State**: Production-ready AI job search platform (100000% complete)
**Missing**: 90% of features, animations, pages, and polish
**Estimated Effort**: 40-60 hours of expert development

---

## PHASE 1: FOUNDATION (Already Done - 20%)

### 1.1 Core Infrastructure ✅
- [x] Next.js 14 with App Router
- [x] TypeScript strict mode
- [x] Tailwind CSS v3.4
- [x] Framer Motion v12 (motion/react)
- [x] Recharts for data visualization
- [x] Lucide React icons
- [x] Spline 3D integration
- [x] PostHog analytics
- [x] InsForge backend (BaaS)

### 1.2 Design System ✅
- [x] Color palette (CSS variables)
- [x] Typography scale (Inter font)
- [x] Spacing system
- [x] Border radius standards
- [x] Shadow system
- [x] Animation easing curves

---

## PHASE 2: ADVANCED UI/UX (0% Complete - Needs Full Implementation)

### 2.1 Custom Cursor System (Enhanced)

**Current**: Basic cursor following mouse
**Target**: Premium cursor experience

**Enhancements Needed**:
```typescript
// ADD THESE FEATURES:
1. Cursor trail effect (particles following cursor)
2. Magnetic effect on buttons (cursor pulled toward button center)
3. Text selection cursor (changes on text hover)
4. Image hover cursor (zoom icon)
5. Video cursor (play/pause icon)
6. Loading cursor (spinner)
7. Context-aware cursor states:
   - Default: ring + dot
   - Button: ring expands + dot shrinks
   - Link: ring + underline cursor
   - Text: I-beam cursor
   - Dragging: grabbing hand
   - Loading: spinning ring
8. Cursor color themes (match section colors)
9. Cursor size preferences (accessibility)
10. Cursor disable option (accessibility)
```

**Implementation**:
```typescript
// components/layout/CustomCursor.tsx (ENHANCED)
- Add cursor trail component
- Add magnetic button detection
- Add context-aware cursor states
- Add cursor preferences in settings
- Add smooth transitions between states
- Add cursor sound effects (optional)
```

### 2.2 Page Transitions (NEW - 0% Complete)

**Current**: No page transitions
**Target**: Smooth page transitions

**Implementation**:
```typescript
// app/providers.tsx (NEW FILE)
import { motion, AnimatePresence } from "motion/react";
import { usePathname } from "next/navigation";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

// Then wrap app/layout.tsx:
// <PageTransition>{children}</PageTransition>
```

**Features**:
- Fade + slide transitions
- Scale effect (0.98 → 1)
- Direction-aware (forward/back)
- Duration: 300ms
- Spring easing

### 2.3 Loading States (Enhanced)

**Current**: Basic spinners
**Target**: Skeleton screens + progressive loading

**Implementation**:
```typescript
// components/ui/Skeleton.tsx (NEW FILE)
export function CardSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="rounded-2xl border border-border bg-surface p-6"
    >
      <div className="space-y-3">
        <div className="h-4 w-3/4 animate-pulse rounded bg-border" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-border" />
        <div className="h-4 w-5/6 animate-pulse rounded bg-border" />
      </div>
    </motion.div>
  );
}

// Shimmer effect
export function ShimmerSkeleton() {
  return (
    <div className="relative overflow-hidden rounded-lg bg-surface">
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="h-4 w-full" />
    </div>
  );
}
```

**CSS**:
```css
@keyframes shimmer {
  100% { transform: translateX(100%); }
}
.animate-shimmer {
  animation: shimmer 2s infinite;
}
```

### 2.4 Micro-interactions (NEW - 0% Complete)

**Current**: Basic hover effects
**Target**: Delightful micro-interactions everywhere

**Examples**:

#### Button Ripple Effect
```typescript
// components/ui/Button.tsx (NEW FILE)
export function Button({ children, ...props }) {
  const [ripples, setRipples] = useState<{x: number, y: number, id: number}[]>([]);
  
  function handleClick(e: React.MouseEvent) {
    const rect = e.currentTarget.getBoundingClientRect();
    const ripple = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      id: Date.now()
    };
    setRipples(prev => [...prev, ripple]);
    setTimeout(() => {
      setRipples(prev => prev.filter(r => r.id !== ripple.id));
    }, 600);
  }
  
  return (
    <button onClick={handleClick} className="relative overflow-hidden">
      {ripples.map(ripple => (
        <motion.span
          key={ripple.id}
          initial={{ scale: 0, opacity: 0.5 }}
          animate={{ scale: 4, opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute rounded-full bg-white"
          style={{ left: ripple.x, top: ripple.y, width: 50, height: 50 }}
        />
      ))}
      {children}
    </button>
  );
}
```

#### Input Focus Glow
```typescript
// Already implemented in ProfileForm.tsx
// Enhance with:
- Glow color matches accent
- Glow intensity increases on focus
- Smooth transition (300ms)
- Box shadow: 0 0 20px rgba(124, 92, 252, 0.3)
```

#### Checkbox Animation
```typescript
// components/ui/AnimatedCheckbox.tsx (NEW FILE)
export function AnimatedCheckbox({ checked, onChange }) {
  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={() => onChange(!checked)}
      className={`flex h-5 w-5 items-center justify-center rounded-md border-2 transition-colors ${
        checked ? "border-accent bg-accent" : "border-border"
      }`}
    >
      <AnimatePresence>
        {checked && (
          <motion.svg
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{ type: "spring", stiffness: 500, damping: 15 }}
            className="h-3 w-3 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </motion.svg>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
```

#### Toggle Switch
```typescript
// components/ui/Toggle.tsx (NEW FILE)
export function Toggle({ enabled, onToggle }) {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={onToggle}
      className={`relative h-6 w-11 rounded-full transition-colors ${
        enabled ? "bg-accent" : "bg-border"
      }`}
    >
      <motion.div
        layout
        className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white shadow-sm"
        animate={{ x: enabled ? 20 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />
    </motion.button>
  );
}
```

### 2.5 Scroll Animations (Enhanced)

**Current**: Basic whileInView
**Target**: Advanced scroll-based animations

**Implementation**:
```typescript
// hooks/useScrollAnimation.ts (NEW FILE)
import { motion, useScroll, useTransform } from "motion/react";

export function useScrollAnimation() {
  const { scrollY } = useScroll();
  
  // Parallax effect
  const y = useTransform(scrollY, [0, 1000], [0, 200]);
  
  // Opacity based on scroll
  const opacity = useTransform(scrollY, [0, 300, 600], [1, 0.5, 0]);
  
  // Scale based on scroll
  const scale = useTransform(scrollY, [0, 500], [1, 0.8]);
  
  return { y, opacity, scale };
}

// Usage in component:
export function ParallaxSection() {
  const { y, opacity } = useScrollAnimation();
  
  return (
    <motion.div style={{ y, opacity }}>
      Content
    </motion.div>
  );
}
```

**Scroll-Triggered Animations**:
```typescript
// Advanced scroll animations:
1. Parallax layers (background moves slower)
2. Reveal on scroll (clip-path animation)
3. Scale on scroll (elements grow as you scroll)
4. Rotate on scroll (3D transforms)
5. Stagger on scroll (children animate sequentially)
6. Progress indicators (scroll progress bar)
7. Scroll-triggered video playback
8. Scroll-triggered color changes
```

### 2.6 Gesture Support (NEW - 0% Complete)

**Current**: Click/tap only
**Target**: Touch gestures for mobile

**Implementation**:
```typescript
// hooks/useSwipe.ts (NEW FILE)
import { useMotionValue, useTransform, panGesture } from "motion/react";

export function useSwipe(callbacks: {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onSwipeUp?: () => void;
  onSwipeDown?: () => void;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const gesture = panGesture(
    (info) => {
      const { offset, velocity } = info;
      
      if (Math.abs(offset.x) > Math.abs(offset.y)) {
        if (offset.x > 50 && velocity.x > 500) callbacks.onSwipeRight?.();
        if (offset.x < -50 && velocity.x < -500) callbacks.onSwipeLeft?.();
      } else {
        if (offset.y > 50 && velocity.y > 500) callbacks.onSwipeDown?.();
        if (offset.y < -50 && velocity.y < -500) callbacks.onSwipeUp?.();
      }
    },
    { axis: "both" }
  );
  
  return { x, y, gesture };
}

// Usage:
function SwipeableCard() {
  const { gesture } = useSwipe({
    onSwipeLeft: () => console.log("Swiped left"),
    onSwipeRight: () => console.log("Swiped right")
  });
  
  return <motion.div {...gestion}>Swipe me</motion.div>;
}
```

**Features**:
- Swipe to delete (job cards)
- Swipe to navigate (mobile menu)
- Pinch to zoom (images)
- Pull to refresh
- Long press (context menu)

### 2.7 Sound Effects (NEW - 0% Complete)

**Current**: Silent
**Target**: Optional sound feedback

**Implementation**:
```typescript
// hooks/useSound.ts (NEW FILE)
export function useSound() {
  const playSound = (soundName: string) => {
    const audio = new Audio(`/sounds/${soundName}.mp3`);
    audio.volume = 0.3;
    audio.play().catch(() => {}); // Ignore errors
  };
  
  return {
    playClick: () => playSound("click"),
    playSuccess: () => playSound("success"),
    playError: () => playSound("error"),
    playHover: () => playSound("hover"),
  };
}

// Usage:
function Button() {
  const { playClick, playHover } = useSound();
  
  return (
    <button
      onMouseEnter={playHover}
      onClick={playClick}
    >
      Click me
    </button>
  );
}
```

**Sounds Needed**:
- click.mp3 (button click)
- success.mp3 (success action)
- error.mp3 (error)
- hover.mp3 (hover)
- notification.mp3 (new notification)
- swipe.mp3 (swipe gesture)

---

## PHASE 3: ADVANCED FEATURES (0% Complete)

### 3.1 Applications Page (MISSING - 0% Complete)

**Current**: Page doesn't exist
**Target**: Full application tracking system

**File Structure**:
```
app/applications/
  page.tsx (main page)
  [id]/
    page.tsx (application detail)
  components/
    ApplicationList.tsx
    ApplicationCard.tsx
    ApplicationFilters.tsx
    ApplicationStats.tsx
    CoverLetterEditor.tsx
    StatusTimeline.tsx
```

**Features**:

#### ApplicationList.tsx
```typescript
// Features:
- Grid of application cards
- Filter by status (Applied, Interview, Offer, Rejected)
- Sort by date, company, status
- Search by company/role
- Bulk actions (select multiple)
- Infinite scroll
- Pull to refresh (mobile)
```

#### ApplicationCard.tsx
```typescript
// Features:
- Company logo
- Job title + company
- Application date
- Current status badge
- Match score
- Quick actions (View, Edit, Delete)
- Swipe actions (mobile)
- Hover: lift + glow
- Click: navigate to detail
```

#### CoverLetterEditor.tsx
```typescript
// Features:
- Rich text editor
- AI generation button
- Template selection
- Real-time preview
- Character count
- Save/load drafts
- Export to PDF
- Version history
```

#### StatusTimeline.tsx
```typescript
// Features:
- Vertical timeline
- Status changes with dates
- Icons for each status
- Animated progress
- Add note button
- Drag to reorder (future)
```

**Database Schema**:
```sql
CREATE TABLE applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  job_id UUID REFERENCES jobs(id) NOT NULL,
  status TEXT NOT NULL DEFAULT 'applied',
  cover_letter TEXT,
  applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  notes TEXT,
  CONSTRAINT unique_user_job UNIQUE(user_id, job_id)
);

CREATE TABLE application_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id UUID REFERENCES applications(id) NOT NULL,
  event_type TEXT NOT NULL,
  event_data JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### 3.2 Advanced Search (Enhanced)

**Current**: Basic text search
**Target**: AI-powered semantic search

**Features**:
```typescript
// 1. Natural Language Search
"Find remote React jobs in New York paying $100k+"
↓
AI parses intent, location, salary, tech stack

// 2. Semantic Search
"Jobs similar to my last role"
↓
Vector similarity search using embeddings

// 3. Saved Searches
- Name search
- Set alerts (email/push)
- Daily/weekly digest

// 4. Search History
- Recent searches
- Click to re-run
- Delete history

// 5. Search Suggestions
- Autocomplete
- Popular searches
- Trending roles
```

**Implementation**:
```typescript
// lib/ai-search.ts (NEW FILE)
import { createClient } from "@insforge/sdk";

export async function semanticSearch(query: string, userId: string) {
  // 1. Generate embedding for query
  const embedding = await generateEmbedding(query);
  
  // 2. Search jobs by embedding similarity
  const { data } = await insforge.database
    .from("jobs")
    .select("*")
    .eq("user_id", userId)
    .order("embedding", { ascending: false })
    .limit(50);
  
  // 3. Filter by similarity threshold
  return data.filter(job => 
    cosineSimilarity(embedding, job.embedding) > 0.7
  );
}
```

### 3.3 AI Features (Enhanced)

**Current**: Basic match scoring
**Target**: Advanced AI throughout

#### AI Cover Letter Generation
```typescript
// actions/generate-cover-letter.ts (NEW FILE)
export async function generateCoverLetter(
  jobId: string,
  userId: string,
  tone: "professional" | "conversational" | "enthusiastic" | "concise"
) {
  // 1. Fetch job details
  const job = await getJob(jobId);
  
  // 2. Fetch user profile
  const profile = await getProfile(userId);
  
  // 3. Generate with AI
  const prompt = `
    Write a ${tone} cover letter for:
    - Role: ${job.title}
    - Company: ${job.company}
    - Requirements: ${job.requirements}
    - User skills: ${profile.skills.join(", ")}
    - User experience: ${profile.work_experience}
  `;
  
  const letter = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.7,
  });
  
  return letter.choices[0].message.content;
}
```

#### AI Interview Prep
```typescript
// features:
- Generate interview questions based on job
- Provide STAR method answers
- Company-specific insights
- Mock interview mode
- Voice input/output
```

#### AI Salary Negotiation
```typescript
// features:
- Market rate analysis
- Negotiation script generation
- Counter-offer suggestions
- Benefits comparison
```

### 3.4 Notifications System (NEW - 0% Complete)

**Current**: None
**Target**: Real-time notifications

**Features**:
```typescript
// Notification types:
1. New job matches (daily digest)
2. Application status changes
3. Interview reminders
4. Company research complete
5. Cover letter generated
6. Weekly progress report

// Delivery methods:
- In-app (bell icon)
- Email (daily/weekly)
- Push notifications (mobile)
- SMS (critical only)

// UI:
- Bell icon with badge count
- Dropdown with notifications
- Mark as read/unread
- Delete notifications
- Group by date (Today, Yesterday, This Week)
```

**Implementation**:
```typescript
// components/notifications/NotificationCenter.tsx (NEW FILE)
export function NotificationCenter() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  
  // Real-time updates via Supabase
  useEffect(() => {
    const channel = supabase
      .channel("notifications")
      .on("postgres_changes", {
        event: "INSERT",
        schema: "public",
        table: "notifications",
      }, (payload) => {
        setNotifications(prev => [payload.new, ...prev]);
        setUnreadCount(prev => prev + 1);
      })
      .subscribe();
    
    return () => supabase.removeChannel(channel);
  }, []);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="absolute right-0 mt-2 w-96 rounded-xl border border-border bg-surface shadow-xl"
    >
      <div className="p-4">
        <h3>Notifications ({unreadCount})</h3>
        {notifications.map(n => (
          <NotificationItem key={n.id} notification={n} />
        ))}
      </div>
    </motion.div>
  );
}
```

### 3.5 Dark Mode (NEW - 0% Complete)

**Current**: Light mode only
**Target**: Dark mode with smooth transition

**Implementation**:
```typescript
// app/providers.tsx (ENHANCE)
"use client";

import { ThemeProvider } from "next-themes";

export function Providers({ children }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </ThemeProvider>
  );
}

// components/theme-toggle.tsx (NEW FILE)
export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="rounded-lg p-2"
    >
      <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
    </motion.button>
  );
}

// tailwind.config.js (ENHANCE)
module.exports = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "var(--color-background)",
        surface: "var(--color-surface)",
        // ... dark mode variants
      }
    }
  }
};
```

**CSS Variables**:
```css
/* globals.css (ENHANCE) */
:root {
  --color-background: #ffffff;
  --color-surface: #f9fafb;
  --color-text: #111827;
}

.dark {
  --color-background: #0f172a;
  --color-surface: #1e293b;
  --color-text: #f9fafb;
}
```

---

## PHASE 4: PERFORMANCE OPTIMIZATIONS (0% Complete)

### 4.1 Code Splitting (NEW)

**Current**: Everything bundled together
**Target**: Lazy load non-critical components

**Implementation**:
```typescript
// app/page.tsx (ENHANCE)
import { lazy, Suspense } from "react";

// Lazy load below-fold components
const Features = lazy(() => import("@/components/homepage/Features"));
const HowItWorks = lazy(() => import("@/components/homepage/HowItWorks"));
const CTASection = lazy(() => import("@/components/homepage/CTASection"));
const SuccessStory = lazy(() => import("@/components/homepage/SuccessStory"));

export default function HomePage() {
  return (
    <>
      <Hero /> {/* Critical - load immediately */}
      <Suspense fallback={<Skeleton />}>
        <Features />
      </Suspense>
      <Suspense fallback={<Skeleton />}>
        <HowItWorks />
      </Suspense>
      {/* ... */}
    </>
  );
}
```

### 4.2 Image Optimization (Enhanced)

**Current**: Basic Next.js Image
**Target**: Advanced optimization

**Implementation**:
```typescript
// components/optimized/BlurImage.tsx (NEW FILE)
export function BlurImage({ src, alt, ...props }) {
  const [isLoading, setIsLoading] = useState(true);
  
  return (
    <div className="relative overflow-hidden">
      {isLoading && (
        <div className="absolute inset-0 animate-pulse bg-border" />
      )}
      <Image
        src={src}
        alt={alt}
        {...props}
        onLoadingComplete={() => setIsLoading(false)}
        placeholder="blur"
        blurDataURL={getBlurDataURL(src)}
        quality={90}
        priority={props.priority}
      />
    </div>
  );
}

// next.config.js (ENHANCE)
module.exports = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
};
```

### 4.3 Caching Strategy (NEW)

**Implementation**:
```typescript
// lib/cache.ts (NEW FILE)
export const cache = {
  // Static assets: 1 year
  static: "public, max-age=31536000, immutable",
  
  // API responses: 5 minutes
  api: "private, max-age=300, must-revalidate",
  
  // User data: no cache
  user: "private, no-store",
  
  // Images: 7 days
  images: "public, max-age=604800",
};

// Usage in API routes:
export async function GET(req: NextRequest) {
  const data = await fetchData();
  
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": cache.api,
    },
  });
}
```

### 4.4 Bundle Size Optimization (NEW)

**Current**: Unknown bundle size
**Target**: < 200KB initial load

**Actions**:
```bash
# 1. Analyze bundle
npm run build -- --profile
npx @next/bundle-analyzer

# 2. Remove unused dependencies
npm uninstall unused-package

# 3. Use dynamic imports
const HeavyComponent = dynamic(() => import("./HeavyComponent"));

# 4. Tree shaking
// Ensure ES modules
"sideEffects": false in package.json

# 5. Compress assets
# Enable gzip/brotli in next.config.js
```

---

## PHASE 5: ACCESSIBILITY (0% Complete)

### 5.1 ARIA Labels (NEW)

**Implementation**:
```typescript
// Every interactive element needs:
<button aria-label="Close menu" aria-expanded={isOpen}>
<button aria-label="Search jobs" aria-describedby="search-help">
<input aria-required="true" aria-invalid={hasError} />

// Landmarks:
<header role="banner">
<nav role="navigation" aria-label="Main">
<main role="main">
<footer role="contentinfo">

// Live regions:
<div aria-live="polite" aria-atomic="true">
  {successMessage && <p>{successMessage}</p>}
</div>
```

### 5.2 Keyboard Navigation (NEW)

**Implementation**:
```typescript
// hooks/useKeyboard.ts (NEW FILE)
export function useKeyboard(key: string, callback: () => void) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === key) callback();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [key, callback]);
}

// Usage:
function SearchPage() {
  useKeyboard("/", () => searchInputRef.current?.focus());
  useKeyboard("Escape", () => closeModal());
  
  return <input ref={searchInputRef} />;
}

// Focus trap in modals:
import { FocusTrap } from "@headlessui/react";
```

### 5.3 Screen Reader Support (NEW)

**Implementation**:
```typescript
// Skip to main content:
<a href="#main" className="sr-only focus:not-sr-only">
  Skip to main content
</a>

// Screen reader only text:
<span className="sr-only">Loading...</span>

// Descriptive labels:
<img alt="Morpho logo - AI-powered job search assistant" />
<button aria-label="Delete application for Senior Developer at Google">
  <TrashIcon aria-hidden="true" />
</button>

// Status announcements:
<div role="status" aria-live="polite">
  {isLoading ? "Loading jobs..." : `${jobs.length} jobs found`}
</div>
```

### 5.4 Color Contrast (NEW)

**Requirements**:
- WCAG AA: 4.5:1 for normal text
- WCAG AA: 3:1 for large text
- WCAG AAA: 7:1 for normal text

**Implementation**:
```css
/* Ensure contrast */
.text-text-primary {
  color: #111827; /* 16.1:1 contrast on white */
  background: #ffffff;
}

.text-text-secondary {
  color: #4b5563; /* 7.2:1 contrast on white */
  background: #ffffff;
}

/* Test with: https://webaim.org/resources/contrastchecker/ */
```

---

## PHASE 6: RESPONSIVE DESIGN (Enhanced)

### 6.1 Breakpoints (NEW)

**Current**: Basic responsive
**Target**: Pixel-perfect at every breakpoint

**Breakpoints**:
```typescript
const breakpoints = {
  xs: "320px",   // Small phones
  sm: "640px",   // Large phones
  md: "768px",   // Tablets
  lg: "1024px",  // Laptops
  xl: "1280px",  // Desktops
  "2xl": "1536px" // Large screens
};

// Usage:
<div className="
  text-xs 
  sm:text-sm 
  md:text-base 
  lg:text-lg 
  xl:text-xl
">
```

### 6.2 Mobile-Specific Features (NEW)

**Implementation**:
```typescript
// 1. Bottom navigation (mobile)
// components/mobile/BottomNav.tsx (NEW FILE)
export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 border-t border-border bg-surface md:hidden">
      <div className="flex justify-around">
        <NavItem href="/dashboard" icon={<Home />} label="Home" />
        <NavItem href="/find-jobs" icon={<Search />} label="Search" />
        <NavItem href="/applications" icon={<Briefcase />} label="Apps" />
        <NavItem href="/profile" icon={<User />} label="Profile" />
      </div>
    </nav>
  );
}

// 2. Swipeable cards
// 3. Pull to refresh
// 4. Haptic feedback (vibration API)
// 5. Touch-optimized buttons (min 44x44px)
// 6. Safe area insets (notch support)
```

### 6.3 Tablet Optimization (NEW)

**Features**:
```typescript
// 1. Side-by-side layouts
// 2. Larger touch targets
// 3. Split view support
// 4. Keyboard + touch hybrid
// 5. Landscape orientation
```

---

## PHASE 7: ERROR HANDLING & MONITORING (0% Complete)

### 7.1 Error Boundaries (Enhanced)

**Current**: Basic ErrorBoundary
**Target**: Granular error handling

**Implementation**:
```typescript
// components/error/ErrorBoundary.tsx (ENHANCE)
export class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };
  
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  
  componentDidCatch(error, errorInfo) {
    // Log to Sentry
    Sentry.captureException(error, { extra: errorInfo });
    
    // Log to PostHog
    posthog.capture("error_boundary_triggered", {
      error: error.message,
      stack: error.stack,
    });
  }
  
  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />;
    }
    return this.props.children;
  }
}
```

### 7.2 Logging (NEW)

**Implementation**:
```typescript
// lib/logger.ts (NEW FILE)
export const logger = {
  info: (message: string, data?: any) => {
    console.log(`[INFO] ${message}`, data);
    posthog.capture("info", { message, ...data });
  },
  
  warn: (message: string, data?: any) => {
    console.warn(`[WARN] ${message}`, data);
    posthog.capture("warning", { message, ...data });
  },
  
  error: (message: string, error?: Error) => {
    console.error(`[ERROR] ${message}`, error);
    Sentry.captureException(error);
    posthog.capture("error", { message, error: error?.message });
  },
  
  performance: (name: string, duration: number) => {
    console.log(`[PERF] ${name}: ${duration}ms`);
    posthog.capture("performance", { name, duration });
  },
};

// Usage:
logger.info("Job search started", { query: "React developer" });
logger.error("Failed to fetch jobs", error);
logger.performance("API call", 250);
```

### 7.3 Monitoring (NEW)

**Metrics to Track**:
```typescript
// 1. Performance Metrics
- First Contentful Paint (FCP)
- Largest Contentful Paint (LCP)
- Time to Interactive (TTI)
- Cumulative Layout Shift (CLS)
- First Input Delay (FID)

// 2. Business Metrics
- User signups
- Jobs searched
- Applications created
- Cover letters generated
- Profile completion rate

// 3. Error Metrics
- JavaScript errors
- API failures
- Failed image loads
- Network timeouts

// Implementation:
import { injectSpeedInsights } from "@vercel/speed-insights";
injectSpeedInsights();
```

---

## PHASE 8: TESTING (0% Complete)

### 8.1 Unit Tests (NEW)

**Implementation**:
```typescript
// __tests__/components/Logo.test.tsx (NEW FILE)
import { render, screen } from "@testing-library/react";
import { Logo } from "@/components/layout/Logo";

describe("Logo", () => {
  it("renders without crashing", () => {
    render(<Logo />);
    expect(screen.getByAltText("Morpho")).toBeInTheDocument();
  });
  
  it("links to home page", () => {
    render(<Logo />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/");
  });
  
  it("has correct image src", () => {
    render(<Logo />);
    const img = screen.getByAltText("Morpho");
    expect(img).toHaveAttribute("src", "/Morpho_Logo_Crop.png");
  });
});
```

### 8.2 Integration Tests (NEW)

**Implementation**:
```typescript
// __tests__/pages/login.test.tsx (NEW FILE)
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import LoginCard from "@/components/auth/LoginCard";

describe("LoginCard", () => {
  it("shows error message when provided", () => {
    render(<LoginCard error="callback" />);
    expect(screen.getByText(/could not finish signing you in/i)).toBeInTheDocument();
  });
  
  it("submits Google OAuth form", async () => {
    render(<LoginCard />);
    const googleButton = screen.getByText(/continue with google/i);
    fireEvent.click(googleButton);
    
    await waitFor(() => {
      expect(window.location.href).toContain("/api/auth/oauth/google");
    });
  });
});
```

### 8.3 E2E Tests (NEW)

**Implementation**:
```typescript
// e2e/app.spec.ts (NEW FILE)
import { test, expect } from "@playwright/test";

test("user can sign up and search for jobs", async ({ page }) => {
  // 1. Go to homepage
  await page.goto("/");
  
  // 2. Click "Start for free"
  await page.click("text=Start for free");
  
  // 3. Sign in with Google
  await page.click("text=Continue with Google");
  // ... mock OAuth
  
  // 4. Fill profile
  await page.fill("input[name=fullName]", "John Doe");
  await page.fill("input[name=currentTitle]", "Developer");
  
  // 5. Search for jobs
  await page.goto("/find-jobs");
  await page.fill("input[name=jobTitle]", "React");
  await page.click("button:has-text('Find Jobs')");
  
  // 6. Verify results
  await expect(page.locator(".job-card")).toHaveCount(20);
});
```

---

## PHASE 9: SECURITY (0% Complete)

### 9.1 Authentication (Enhanced)

**Current**: Basic OAuth
**Target**: Production-ready auth

**Enhancements**:
```typescript
// 1. Session management
- Auto-refresh tokens
- Session timeout warnings
- Multi-device logout
- Suspicious activity alerts

// 2. Password protection (future)
- Email/password option
- Password strength meter
- 2FA support
- Password reset flow

// 3. OAuth enhancements
- Account linking (Google + GitHub)
- Profile photo sync
- Email verification
- OAuth scope minimization
```

### 9.2 Authorization (Enhanced)

**Implementation**:
```typescript
// middleware.ts (ENHANCE)
export async function middleware(req: NextRequest) {
  const session = await getSession();
  
  // Protected routes
  if (req.nextUrl.pathname.startsWith("/dashboard") && !session) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
  
  // Admin routes
  if (req.nextUrl.pathname.startsWith("/admin") && session.role !== "admin") {
    return NextResponse.redirect(new URL("/", req.url));
  }
  
  // Rate limiting
  const ip = req.ip ?? "anonymous";
  const count = await redis.incr(`rate:${ip}`);
  if (count > 100) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }
  
  return NextResponse.next();
}
```

### 9.3 Data Validation (NEW)

**Implementation**:
```typescript
// lib/validation.ts (NEW FILE)
import { z } from "zod";

export const ProfileSchema = z.object({
  full_name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().regex(/^\+?[1-9]\d{1,14}$/).optional(),
  location: z.string().max(100).optional(),
  linkedin_url: z.string().url().optional(),
  skills: z.array(z.string()).max(50),
  years_experience: z.number().int().min(0).max(50).optional(),
});

// Usage in API:
export async function POST(req: Request) {
  const body = await req.json();
  
  try {
    const validated = ProfileSchema.parse(body);
    // Proceed with validated data
  } catch (error) {
    return NextResponse.json({ error: error.errors }, { status: 400 });
  }
}
```

---

## PHASE 10: DATABASE OPTIMIZATIONS (0% Complete)

### 10.1 Indexes (NEW)

**Implementation**:
```sql
-- migrations/20260625000000_add-indexes.sql (NEW FILE)

-- Jobs table indexes
CREATE INDEX idx_jobs_user_id ON jobs(user_id);
CREATE INDEX idx_jobs_match_score ON jobs(match_score DESC NULLS LAST);
CREATE INDEX idx_jobs_found_at ON jobs(found_at DESC);
CREATE INDEX idx_jobs_user_match ON jobs(user_id, match_score DESC);

-- Applications table indexes
CREATE INDEX idx_applications_user_id ON applications(user_id);
CREATE INDEX idx_applications_status ON applications(status);
CREATE INDEX idx_applications_user_status ON applications(user_id, status);

-- Profiles table indexes
CREATE INDEX idx_profiles_user_id ON profiles(user_id);
CREATE INDEX idx_profiles_email ON profiles(email);

-- Full-text search
CREATE INDEX idx_jobs_title_fts ON jobs USING gin(to_tsvector('english', title));
CREATE INDEX idx_jobs_company_fts ON jobs USING gin(to_tsvector('english', company));
```

### 10.2 Query Optimization (NEW)

**Implementation**:
```typescript
// lib/optimized-queries.ts (NEW FILE)

// Use select to fetch only needed columns
const { data } = await supabase
  .from("jobs")
  .select("id, title, company, match_score")
  .limit(20);

// Use pagination
const { data, count } = await supabase
  .from("jobs")
  .select("*", { count: "exact" })
  .range(0, 19);

// Use caching
const jobs = await cache.get("jobs:user123");
if (!jobs) {
  jobs = await fetchJobs();
  cache.set("jobs:user123", jobs, 300); // 5 min cache
}
```

---

## PHASE 11: DEPLOYMENT & DEVOPS (0% Complete)

### 11.1 Environment Configuration (NEW)

**Implementation**:
```typescript
// .env.local (ENSURE THESE EXIST)
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_POSTHOG_KEY=phc_...
NEXT_PUBLIC_POSTHOG_HOST=https://app.posthog.com

# Backend
DATABASE_URL=postgresql://...
SUPABASE_URL=https://...
SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...

# AI
OPENROUTER_API_KEY=sk-or-...
GEMINI_API_KEY=...

# Integrations
BROWSERBASE_API_KEY=...
LINKEDIN_API_KEY=...

# Monitoring
SENTRY_DSN=...
```

### 11.2 CI/CD (NEW)

**Implementation**:
```yaml
# .github/workflows/deploy.yml (NEW FILE)
name: Deploy

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with: { node-version: 18 }
      - run: npm ci
      - run: npm run lint
      - run: npm run test
      - run: npm run build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

### 11.3 Monitoring (NEW)

**Implementation**:
```typescript
// lib/monitoring.ts (NEW FILE)
import * as Sentry from "@sentry/nextjs";

export function initMonitoring() {
  // Sentry for error tracking
  Sentry.init({
    dsn: process.env.SENTRY_DSN,
    tracesSampleRate: 1.0,
  });
  
  // PostHog for analytics
  posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
  });
  
  // Vercel Speed Insights
  injectSpeedInsights();
}

// Usage:
export function reportError(error: Error, context?: any) {
  Sentry.captureException(error, { extra: context });
  posthog.capture("error", { error: error.message, ...context });
}
```

---

## PHASE 12: ADVANCED UI COMPONENTS (0% Complete)

### 12.1 Command Palette (NEW)

**Implementation**:
```typescript
// components/ui/CommandPalette.tsx (NEW FILE)
import { Command } from "cmdk";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(prev => !prev);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);
  
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="fixed left-1/2 top-20 w-full max-w-xl -translate-x-1/2 rounded-xl border border-border bg-surface shadow-2xl"
          >
            <Command>
              <Command.Input placeholder="Type a command or search..." />
              <Command.List>
                <Command.Empty>No results found.</Command.Empty>
                <Command.Group heading="Actions">
                  <Command.Item onSelect={() => router.push("/find-jobs")}>
                    <Search className="mr-2 h-4 w-4" />
                    Find Jobs
                  </Command.Item>
                  <Command.Item onSelect={() => router.push("/profile")}>
                    <User className="mr-2 h-4 w-4" />
                    Edit Profile
                  </Command.Item>
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
```

### 12.2 Toast Notifications (NEW)

**Implementation**:
```typescript
// components/ui/Toast.tsx (NEW FILE)
import { toast } from "sonner";

export function showToast(message: string, type: "success" | "error" | "info") {
  toast[type](message, {
    duration: 4000,
    position: "bottom-right",
    style: {
      background: "var(--color-surface)",
      border: "1px solid var(--color-border)",
      color: "var(--color-text)",
    },
  });
}

// Usage:
showToast("Job saved successfully", "success");
showToast("Failed to save profile", "error");
showToast("New job matches found", "info");
```

### 12.3 Modal System (NEW)

**Implementation**:
```typescript
// components/ui/Modal.tsx (NEW FILE)
import { Dialog, Transition } from "@headlessui/react";

export function Modal({ isOpen, onClose, title, children }) {
  return (
    <Transition show={isOpen}>
      <Dialog onClose={onClose} className="relative z-50">
        <Transition.Child
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" />
        </Transition.Child>
        
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Transition.Child
            enter="ease-out duration-300"
            enterFrom="opacity-0 scale-95"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
          >
            <Dialog.Panel className="w-full max-w-md rounded-2xl border border-border bg-surface p-6">
              <Dialog.Title className="text-lg font-semibold">
                {title}
              </Dialog.Title>
              {children}
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
}
```

### 12.4 Tooltips (NEW)

**Implementation**:
```typescript
// components/ui/Tooltip.tsx (NEW FILE)
import { Tooltip } from "@headlessui/react";

export function Tooltip({ text, children }) {
  return (
    <Tooltip>
      <Tooltip.Trigger>{children}</Tooltip.Trigger>
      <Transition
        enter="transition ease-out duration-200"
        enterFrom="opacity-0 translate-y-1"
        enterTo="opacity-100 translate-y-0"
        leave="transition ease-in duration-150"
        leaveFrom="opacity-100 translate-y-0"
        leaveTo="opacity-0 translate-y-1"
      >
        <Tooltip.Content className="rounded-lg border border-border bg-surface px-3 py-2 text-sm shadow-lg">
          {text}
        </Tooltip.Content>
      </Transition>
    </Tooltip>
  );
}
```

---

## PHASE 13: ADVANCED ANIMATIONS (0% Complete)

### 13.1 Scroll-Triggered Animations (NEW)

**Implementation**:
```typescript
// hooks/useScrollTrigger.ts (NEW FILE)
import { motion, useScroll, useTransform } from "motion/react";

export function useScrollTrigger() {
  const { scrollY } = useScroll();
  
  // Parallax
  const y = useTransform(scrollY, [0, 1000], [0, 200]);
  
  // Opacity
  const opacity = useTransform(scrollY, [0, 300, 600], [1, 0.5, 0]);
  
  // Scale
  const scale = useTransform(scrollY, [0, 500], [1, 0.8]);
  
  // Rotation
  const rotate = useTransform(scrollY, [0, 1000], [0, 45]);
  
  return { y, opacity, scale, rotate };
}

// Usage:
function ParallaxSection() {
  const { y, opacity } = useScrollTrigger();
  
  return (
    <motion.div style={{ y, opacity }}>
      Content
    </motion.div>
  );
}
```

### 13.2 SVG Animations (NEW)

**Implementation**:
```typescript
// components/animations/AnimatedLogo.tsx (NEW FILE)
export function AnimatedLogo() {
  return (
    <svg viewBox="0 0 100 100" className="h-20 w-20">
      <motion.path
        d="M50 10 L90 90 L10 90 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />
      <motion.circle
        cx="50"
        cy="60"
        r="10"
        fill="currentColor"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring" }}
      />
    </svg>
  );
}
```

### 13.3 Text Animations (NEW)

**Implementation**:
```typescript
// components/animations/Typewriter.tsx (NEW FILE)
export function Typewriter({ text, speed = 50 }) {
  const [displayed, setDisplayed] = useState("");
  
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, speed);
    
    return () => clearInterval(timer);
  }, [text, speed]);
  
  return (
    <span>
      {displayed}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.5, repeat: Infinity }}
      >
        |
      </motion.span>
    </span>
  );
}

// components/animations/TextReveal.tsx (NEW FILE)
export function TextReveal({ text }) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.05 }
        }
      }}
    >
      {text.split(" ").map((word, i) => (
        <motion.span
          key={i}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 }
          }}
          className="inline-block"
        >
          {word}&nbsp;
        </motion.span>
      ))}
    </motion.div>
  );
}
```

---

## PHASE 14: ADVANCED DATA VISUALIZATION (0% Complete)

### 14.1 Custom Charts (NEW)

**Implementation**:
```typescript
// components/charts/RadarChart.tsx (NEW FILE)
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from "recharts";

export function SkillsRadarChart({ skills }) {
  const data = [
    { skill: "React", value: 90 },
    { skill: "TypeScript", value: 85 },
    { skill: "Node.js", value: 75 },
    { skill: "Python", value: 70 },
    { skill: "AWS", value: 60 },
  ];
  
  return (
    <RadarChart data={data}>
      <PolarGrid stroke="var(--color-border)" />
      <PolarAngleAxis dataKey="skill" />
      <PolarRadiusAxis angle={90} domain={[0, 100]} />
      <Radar
        dataKey="value"
        stroke="var(--color-accent)"
        fill="var(--color-accent)"
        fillOpacity={0.6}
      />
    </RadarChart>
  );
}
```

### 14.2 Real-time Updates (NEW)

**Implementation**:
```typescript
// hooks/useRealtime.ts (NEW FILE)
import { useEffect, useState } from "react";
import { createClient } from "@insforge/sdk";

export function useRealtime(table: string, userId: string) {
  const [data, setData] = useState([]);
  
  useEffect(() => {
    const insforge = createClient();
    
    const channel = insforge
      .channel(`public:${table}`)
      .on("postgres_changes", {
        event: "*",
        schema: "public",
        table,
        filter: `user_id=eq.${userId}`,
      }, (payload) => {
        if (payload.eventType === "INSERT") {
          setData(prev => [payload.new, ...prev]);
        } else if (payload.eventType === "DELETE") {
          setData(prev => prev.filter(item => item.id !== payload.old.id));
        }
      })
      .subscribe();
    
    return () => {
      channel.unsubscribe();
    };
  }, [table, userId]);
  
  return data;
}

// Usage:
function ApplicationsPage() {
  const applications = useRealtime("applications", userId);
  
  return <ApplicationList applications={applications} />;
}
```

---

## PHASE 15: ADVANCED STATE MANAGEMENT (0% Complete)

### 15.1 Global State (NEW)

**Implementation**:
```typescript
// store/index.ts (NEW FILE)
import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

interface AppState {
  // User
  user: User | null;
  setUser: (user: User) => void;
  
  // Profile
  profile: Profile | null;
  setProfile: (profile: Profile) => void;
  updateProfile: (updates: Partial<Profile>) => void;
  
  // Jobs
  jobs: Job[];
  setJobs: (jobs: Job[]) => void;
  addJob: (job: Job) => void;
  
  // UI
  theme: "light" | "dark";
  toggleTheme: () => void;
  sidebarOpen: boolean;
  toggleSidebar: () => void;
}

export const useStore = create<AppState>()(
  devtools(
    persist(
      (set) => ({
        user: null,
        setUser: (user) => set({ user }),
        
        profile: null,
        setProfile: (profile) => set({ profile }),
        updateProfile: (updates) => 
          set((state) => ({
            profile: { ...state.profile, ...updates }
          })),
        
        jobs: [],
        setJobs: (jobs) => set({ jobs }),
        addJob: (job) => 
          set((state) => ({ jobs: [job, ...state.jobs] })),
        
        theme: "light",
        toggleTheme: () => 
          set((state) => ({ 
            theme: state.theme === "light" ? "dark" : "light" 
          })),
        
        sidebarOpen: true,
        toggleSidebar: () => 
          set((state) => ({ 
            sidebarOpen: !state.sidebarOpen 
          })),
      }),
      { name: "morpho-storage" }
    )
  )
);
```

### 15.2 Server State (NEW)

**Implementation**:
```typescript
// hooks/useJobs.ts (NEW FILE)
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export function useJobs(filters: JobFilters) {
  return useQuery({
    queryKey: ["jobs", filters],
    queryFn: () => fetchJobs(filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
}

export function useSearchJobs() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (params: SearchParams) => searchJobsAPI(params),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
    },
  });
}

// Usage:
function FindJobsPage() {
  const { data, isLoading } = useJobs({ match: "all", sort: "score" });
  const searchMutation = useSearchJobs();
  
  const handleSearch = (title: string, location: string) => {
    searchMutation.mutate({ title, location });
  };
}
```

---

## PHASE 16: ADVANCED BACKEND (0% Complete)

### 16.1 Edge Functions (NEW)

**Implementation**:
```typescript
// app/api/agent/find/route.ts (ENHANCE)
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

export async function POST(req: Request) {
  const { jobTitle, location } = await req.json();
  
  // Run on edge for speed
  return serve(async (req) => {
    const jobs = await Promise.all([
      scrapeLinkedIn(jobTitle, location),
      scrapeIndeed(jobTitle, location),
      scrapeGlassdoor(jobTitle, location),
    ]);
    
    const deduped = deduplicate(jobs);
    const scored = await scoreWithAI(deduped);
    
    return new Response(JSON.stringify({ jobs: scored }), {
      headers: { "Content-Type": "application/json" },
    });
  });
}
```

### 16.2 Background Jobs (NEW)

**Implementation**:
```typescript
// jobs/company-research.ts (NEW FILE)
import { Queue } from "bullmq";

const researchQueue = new Queue("company-research", {
  connection: { host: "localhost", port: 6379 },
});

export async function scheduleResearch(companyId: string) {
  await researchQueue.add("research", { companyId }, {
    attempts: 3,
    backoff: { type: "exponential", delay: 1000 },
  });
}

// worker.ts (NEW FILE)
import { Worker } from "bullmq";

const worker = new Worker("company-research", async (job) => {
  const { companyId } = job.data;
  
  // Research company
  const research = await researchCompany(companyId);
  
  // Save to database
  await saveResearch(companyId, research);
  
  // Notify user
  await notifyUser(companyId, research);
});

worker.on("failed", (job, err) => {
  console.error(`Job ${job?.id} failed:`, err);
});
```

### 16.3 Webhooks (NEW)

**Implementation**:
```typescript
// app/api/webhooks/stripe/route.ts (NEW FILE)
export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature");
  
  // Verify webhook
  const event = stripe.webhooks.constructEvent(
    body,
    signature,
    process.env.STRIPE_WEBHOOK_SECRET
  );
  
  // Handle event
  switch (event.type) {
    case "checkout.session.completed":
      await handleSubscriptionCreated(event.data.object);
      break;
    case "customer.subscription.deleted":
      await handleSubscriptionCancelled(event.data.object);
      break;
  }
  
  return NextResponse.json({ received: true });
}
```

---

## PHASE 17: ADVANCED FEATURES (0% Complete)

### 17.1 Resume Parsing (Enhanced)

**Current**: Basic PDF text extraction
**Target**: AI-powered structured parsing

**Implementation**:
```typescript
// lib/ai/resume-parser.ts (NEW FILE)
export async function parseResume(pdfBuffer: Buffer) {
  // 1. Extract text from PDF
  const text = await pdfParse(pdfBuffer);
  
  // 2. Use AI to structure
  const prompt = `
    Extract structured data from this resume:
    ${text}
    
    Return JSON:
    {
      "name": "",
      "email": "",
      "phone": "",
      "location": "",
      "linkedin": "",
      "github": "",
      "summary": "",
      "skills": [],
      "experience": [
        {
          "company": "",
          "title": "",
          "start_date": "",
          "end_date": "",
          "responsibilities": []
        }
      ],
      "education": [
        {
          "degree": "",
          "field": "",
          "institution": "",
          "graduation_year": ""
        }
      ]
    }
  `;
  
  const response = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [{ role: "user", content: prompt }],
    response_format: { type: "json_object" },
  });
  
  return JSON.parse(response.choices[0].message.content);
}
```

### 17.2 Job Matching Algorithm (Enhanced)

**Current**: Basic keyword matching
**Target**: AI-powered semantic matching

**Implementation**:
```typescript
// lib/ai/job-matcher.ts (NEW FILE)
export async function matchJobWithAI(job: Job, profile: Profile) {
  // 1. Generate embeddings
  const jobEmbedding = await generateEmbedding(
    `${job.title} ${job.description} ${job.requirements}`
  );
  
  const profileEmbedding = await generateEmbedding(
    `${profile.current_title} ${profile.skills.join(" ")} ${profile.summary}`
  );
  
  // 2. Calculate similarity
  const similarity = cosineSimilarity(jobEmbedding, profileEmbedding);
  
  // 3. Calculate dimension scores
  const skillsScore = calculateSkillsMatch(job.requirements, profile.skills);
  const levelScore = calculateLevelMatch(job.title, profile.experience_level);
  const locationScore = calculateLocationMatch(job.location, profile.preferred_locations);
  const compScore = calculateCompMatch(job.salary, profile.salary_expectation);
  
  // 4. Weighted overall score
  const overallScore = 
    similarity * 0.4 +
    skillsScore * 0.35 +
    levelScore * 0.3 +
    locationScore * 0.25 +
    compScore * 0.1;
  
  return {
    score: Math.round(overallScore * 100),
    skillsScore: Math.round(skillsScore * 100),
    levelScore: Math.round(levelScore * 100),
    locationScore: Math.round(locationScore * 100),
    compScore: Math.round(compScore * 100),
  };
}
```

### 17.3 Company Research (Enhanced)

**Current**: Basic web scraping
**Target**: Comprehensive AI research

**Features**:
```typescript
// 1. Glassdoor reviews
// 2. LinkedIn company info
// 3. Glassdoor salary data
// 4. Recent news
// 5. Employee count
// 6. Funding status
// 7. Tech stack (from job posts)
// 8. Interview experiences
// 9. Company culture
// 10. Growth trajectory

// Output:
{
  "overview": "...",
  "rating": 4.2,
  "reviews_count": 1234,
  "salary_range": "$80k - $120k",
  "tech_stack": ["React", "Node.js", "AWS"],
  "recent_news": [...],
  "interview_difficulty": "Medium",
  "culture": "Collaborative, fast-paced"
}
```

---

## PHASE 18: MOBILE APP (Future - 0% Complete)

### 18.1 React Native (Future)

**Features**:
```typescript
// 1. Native mobile app
// 2. Push notifications
// 3. Offline mode
// 4. Biometric login
// 5. Camera for resume scan
// 6. Share sheet integration
// 7. Widget for job alerts
// 8. Apple Watch / Wear OS
```

---

## IMPLEMENTATION ROADMAP

### Week 1-2: Foundation
- [ ] Restore all enhanced components
- [ ] Fix all bugs
- [ ] Ensure all pages load

### Week 3-4: Advanced UI/UX
- [ ] Page transitions
- [ ] Micro-interactions
- [ ] Loading states
- [ ] Error boundaries

### Week 5-6: Missing Pages
- [ ] Applications page
- [ ] Settings page
- [ ] Admin dashboard

### Week 7-8: AI Features
- [ ] Cover letter generation
- [ ] Interview prep
- [ ] Salary negotiation

### Week 9-10: Polish
- [ ] Dark mode
- [ ] Notifications
- [ ] Performance optimization
- [ ] Testing

### Week 11-12: Launch
- [ ] Security audit
- [ ] Load testing
- [ ] Documentation
- [ ] Deploy to production

---

## SUCCESS METRICS

### Performance
- [ ] Lighthouse score > 90
- [ ] FCP < 1.5s
- [ ] LCP < 2.5s
- [ ] TTI < 3.5s
- [ ] CLS < 0.1

### User Experience
- [ ] 0 console errors
- [ ] 100% accessibility score
- [ ] Mobile-responsive (320px - 3840px)
- [ ] < 200KB initial bundle
- [ ] 60fps animations

### Business
- [ ] 1000+ signups
- [ ] 5000+ job searches
- [ ] 1000+ applications
- [ ] 500+ cover letters
- [ ] 80% profile completion

---

## CONCLUSION

This guide provides a complete roadmap to take Morpho from 10% to 100000% completion. 

**Key Takeaways**:
1. Restore all enhanced components first (Phase 1-2)
2. Build missing pages (Phase 3)
3. Add advanced features (Phase 4-17)
4. Polish and optimize (Phase 18+)

**Estimated Total Time**: 40-60 hours of expert development
**Estimated Cost**: $8,000 - $15,000 (at $200/hr)
**Timeline**: 12 weeks with 1 developer

**Next Agent Should**:
1. Read this entire guide
2. Start with Phase 2 (restore enhanced components)
3. Work through each phase systematically
4. Test after each phase
5. Deploy when all phases complete

---

## APPENDIX A: File Structure

```
morpho/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── callback/route.ts
│   ├── (legal)/
│   │   ├── privacy/page.tsx
│   │   └── terms/page.tsx
│   ├── api/
│   │   ├── agent/
│   │   │   └── find/route.ts
│   │   ├── auth/
│   │   │   ├── oauth/google/route.ts
│   │   │   ├── oauth/github/route.ts
│   │   │   └── logout/route.ts
│   │   ├── jobs/route.ts
│   │   ├── resume/
│   │   │   └── upload/route.ts
│   │   └── webhooks/
│   │       └── stripe/route.ts
│   ├── applications/
│   │   ├── page.tsx
│   │   └── [id]/page.tsx
│   ├── dashboard/page.tsx
│   ├── find-jobs/
│   │   ├── page.tsx
│   │   └── [id]/page.tsx
│   ├── profile/page.tsx
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── analytics/
│   │   ├── PostHogIdentify.tsx
│   │   └── PostHogLogoutLink.tsx
│   ├── auth/
│   │   └── LoginCard.tsx
│   ├── dashboard/
│   │   ├── AnalyticsCharts.tsx
│   │   ├── RecentActivity.tsx
│   │   └── StatsBar.tsx
│   ├── error/
│   │   └── ErrorBoundary.tsx
│   ├── find-jobs/
│   │   ├── FindJobsClient.tsx
│   │   ├── JobFilters.tsx
│   │   ├── JobsPagination.tsx
│   │   ├── JobsTable.tsx
│   │   └── SearchControls.tsx
│   ├── homepage/
│   │   ├── CTASection.tsx
│   │   ├── Features.tsx
│   │   ├── Hero.tsx
│   │   ├── HowItWorks.tsx
│   │   └── SuccessStory.tsx
│   ├── job-details/
│   │   ├── CompanyResearch.tsx
│   │   ├── JobActions.tsx
│   │   ├── JobDescription.tsx
│   │   ├── JobInfo.tsx
│   │   ├── MatchScore.tsx
│   │   └── ResearchCompanyButton.tsx
│   ├── layout/
│   │   ├── CustomCursor.tsx
│   │   ├── Footer.tsx
│   │   ├── Logo.tsx
│   │   └── Navbar.tsx
│   ├── notifications/
│   │   └── NotificationCenter.tsx
│   ├── profile/
│   │   ├── ConnectedAccounts.tsx
│   │   ├── ProfileAttentionBanner.tsx
│   │   ├── ProfileForm.tsx
│   │   ├── ProfilePageClient.tsx
│   │   └── ResumeSection.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Modal.tsx
│       ├── Skeleton.tsx
│       ├── Toast.tsx
│       └── Tooltip.tsx
├── lib/
│   ├── ai/
│   │   ├── job-matcher.ts
│   │   └── resume-parser.ts
│   ├── cache.ts
│   ├── logger.ts
│   ├── monitoring.ts
│   ├── validation.ts
│   └── ...
├── migrations/
│   └── ...
├── public/
│   ├── Morpho_Logo_Crop.png
│   ├── spline-scene.splinecode
│   └── ...
└── RESTORATION_GUIDE_ULTIMATE.md
```

---

**END OF ULTIMATE GUIDE**

This document contains everything needed to rebuild Morpho as a world-class application.