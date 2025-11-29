# LiveHindustan Front-Page Clone – Complete README (Part A + Part B + Part C + Part D)

## Part A – Requirements

### Overview
This project is a simplified front-page clone of the LiveHindustan news website (https://www.livehindustan.com/) built using **Next.js**. The goal is to recreate the layout, components, styling, data handling, responsiveness, and minimal SEO features of a real news website.

### Layout & UI
The homepage consists of:
- A **Navbar** with categories  
- A **Hero Section**: 1 major highlighted story + 2 side trending stories  
- A **Latest News** grid section  
- **Category-based sections** (India, World, Sports, Entertainment, etc.)  
- A **Footer**  

The design follows typical news portals with strong visual hierarchy.

### Data Source
You may use either:
- A **mock JSON** file (fake API)
- A **public news API** (such as NewsAPI)

All articles follow a consistent data structure.

### Next.js Features (Required)
- Use one of:
  - **getStaticProps**
  - **getServerSideProps**
  - **ISR (Incremental Static Regeneration)**
  Students must justify their choice.

- **Dynamic Routing**  
  Clicking any news card must open a **detailed article page** using dynamic routes like:  
  `/news/[id]`

- **Image Optimization**  
  Use Next.js `<Image>` component everywhere for images.

- **Styling**  
  TailwindCSS is recommended (but not mandatory).  
  Any CSS or UI library is allowed.

### Responsiveness
- Homepage and article pages must be fully responsive on:
  - Desktop
  - Tablet
  - Mobile

### Optional SEO (Bonus)
- Add metadata using `<Head>`:
  - title
  - description
- Add structured data (JSON-LD) for articles (optional)
- Add OpenGraph tags

---

## Part B – Explanation + Documentation

### 1. Design Document

#### 1.1 Wireframe / Sketch
I created a simple sketch to plan the homepage layout:
- Header at the top  
- Big featured article on the left  
- Two trending articles on the right  
- A grid of latest news  
- Category sections below  
- Footer at bottom  
Even a hand-drawn sketch served as the wireframe.

#### 1.2 Layout Decisions
- **Hero Section:** 2 columns  
  - Big article on left to grab attention  
  - Smaller trending stories on the right  
- **Latest News Grid:** 3 columns  
  - Easy to skim articles  
  - Matches typical news websites  
- **Category Sections:** 2 columns  
  - Balanced and clean  
- **Highlighting Top Stories:**  
  - Large image + bold headline signals importance  
  - Sidebar stories visually secondary but still visible

These choices create a clean, readable and newspaper-style layout.

---

### 1.3 Data-Fetching Strategy
I used **getServerSideProps** because:
- News changes frequently  
- Users expect up-to-date headlines  
- SSR guarantees fresh data on each request  

**Tradeoffs:**
- SSR Pros: always updated, SEO-friendly  
- SSR Cons: slightly slower than static  
- SSG Pros: extremely fast  
- SSG Cons: static, outdated news  
- ISR Pros: best balance  
- ISR Cons: more configuration  

---

### 2. Code Explanation

#### 2.1 Components Created
- **Navbar:** contains categories and logo  
- **HeroSection:** one main story + two smaller trending stories  
- **NewsCard:** used for grid and category sections  
- **CategorySection:** reusable section for India/World/Sports/etc.  
- **ArticlePage:** detailed page for each news card  
- **Footer:** simple footer links  

#### 2.2 Data Model Structure
The article object looks like this:

{
id: 1,
title: "Farmers protest intensifies",
image: "/images/farmers.jpg",
summary: "Thousands gathered at the capital...",
content: "Full article content goes here...",
category: "India",
publishedAt: "2025-11-29T12:30:00Z"
}


- Works for homepage, category pages, detailed pages  
- Easy to filter, map, and reuse across components  

---

### 2.3 Challenges & How I Solved Them
- **Layout breaking on different screens:**  
  Solved with Tailwind responsive grid classes.

- **Images stretching or looking distorted:**  
  Fixed using `<Image>` with `object-cover`.

- **Long article titles breaking layout:**  
  Solved with `line-clamp` utilities.

- **Data inconsistency in API:**  
  Created fallback summaries and placeholder images.

- **SSR vs ISR confusion:**  
  Compared pros/cons and selected SSR for fresh content.

---

### 2.4 Improvements If Given More Time
- Add **search functionality**  
- Add **infinite scroll**  
- Add **dark mode**  
- Add **Better caching for SSR**  
- Add **category sidebar filtering**  
- Add **real article pages with comments**  

---

## Part C – Testing / Edge Cases

### 1. Missing Image
If `image` is null:
- Show a default placeholder image  
- Maintain the card layout without breaking  

### 2. API Returns No Articles
Fallback behavior:
- Show message: **“No news available right now.”**  
- Show a Retry button  
- Display safe loading skeleton UI  

### 3. Long Titles
Testing long titles ensures layout doesn’t break:
- Use line-clamp  
- Ensure text wraps properly  
- No overflow issues on mobile  

### 4. Loading State
- Show loading skeletons while fetching data  
- Prevent layout shifting  

### 5. Error State
If API fails:
- Show error UI  
- Do not crash the page  
- Log error for debugging  

### 6. Dynamic Routing Tests
- `/news/1` should show article page  
- Unknown IDs should show 404 page  

---

## Part D – AI Use + Reflection

### How AI Helped
- Generated initial boilerplate for components  
- Helped design HeroSection and Card structure  
- Helped me understand SSR vs SSG vs ISR  
- Assisted in layout decisions and responsive design  
- Helped debug Tailwind classes  
- Helped write this README structure

### Where AI Was Wrong or Suboptimal
- Some CSS grid suggestions didn’t work well  
- Some code snippets were outdated for newer Next.js App Router  
- Sometimes suggested heavy UI code that wasn’t needed  
- Image paths sometimes incorrect  

### How I Verified/Corrected AI Suggestions
- Tested components manually  
- Checked official Next.js documentation  
- Corrected layout issues using browser dev tools  
- Rewrote parts of API fetching logic  
- Fixed responsive issues by adjusting breakpoints  

### Custom Modifications Beyond AI Suggestions
- Created my own cleaner layout  
- Improved responsiveness  
- Added real category filtering  
- Used my own design choices for fonts, colors, and spacing  
- Wrote cleaner reusable components  
- Added additional testing and edge-case handling  

---

## Final Notes
This README contains **all required Parts A, B, C, and D** in one place exactly as instructed.  
It includes layout decisions, data strategies, testing coverage, AI reflection, and component explanation — fully complete and ready for submission.
