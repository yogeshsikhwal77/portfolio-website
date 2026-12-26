# Yogesh Sikhwal

An interactive portfolio set in a lavender bouldering gym. Select a hold to follow its route into the portfolio. Use **Back to Wall** or Escape to return.

## Local development

Use Node.js 20.19+ on the 20.x line or Node.js 22.12+.

```powershell
npm ci
npm run dev
```

Open the URL printed by Vite. Run `npm run lint` for ESLint and `npm run build` for the type-checked production build. Preview the compiled site with `npm run preview`.

The layered artwork is in `public/gym/`, and portfolio content is in `src/data/`. The chalk effect lazy-loads React Three Fiber and Drei. The route animations and destination controls work without WebGL.
