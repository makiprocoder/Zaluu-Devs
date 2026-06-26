export interface Checkpoint {
  label: string
  done: boolean
}

export interface ResourceLink {
  label: string
  desc: string
  href: string
}

export interface Topic {
  id: string
  label: string
  done: boolean
  /** Detailed lesson content. When present, the topic opens a full lesson view. */
  detail?: {
    intro: string
    checkpoints: Checkpoint[]
    links: ResourceLink[]
  }
}

export interface Track {
  id: string
  name: string
  topics: Topic[]
}

export const tracks: Track[] = [
  {
    id: 'fullstack',
    name: 'Full-Stack Web Dev',
    topics: [
      {
        id: 'html-css',
        label: 'HTML, CSS & Responsive Design',
        done: true,
        detail: {
          intro:
            'Layout systems are the backbone of every interface — they decide how content flows, aligns, and adapts. Master responsiveness and your sites will feel native on any screen, from a 320px phone to an ultrawide monitor.',
          checkpoints: [
            { label: 'Semantic HTML & document structure', done: true },
            { label: 'Flexbox & CSS Grid layouts', done: true },
            { label: 'Media queries & fluid units', done: false },
          ],
          links: [
            {
              label: 'MDN: Flexbox Guide',
              desc: 'The definitive reference for flex layouts',
              href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox',
            },
            {
              label: 'Kevin Powell: Responsive Design',
              desc: 'YouTube crash course on modern CSS',
              href: 'https://www.youtube.com/watch?v=srvUrASNj0s',
            },
            {
              label: 'CSS Grid Garden',
              desc: 'Learn Grid by playing an interactive game',
              href: 'https://cssgridgarden.com/',
            },
          ],
        },
      },
      {
        id: 'js-ts',
        label: 'JavaScript & TypeScript',
        done: true,
        detail: {
          intro:
            'JavaScript runs the web, and TypeScript adds the safety net of static types so you catch bugs before they ship. Together they power everything from tiny interactions to full applications.',
          checkpoints: [
            { label: 'Variables, functions & scope', done: true },
            { label: 'Async/await & the event loop', done: false },
            { label: 'Types, interfaces & generics', done: false },
          ],
          links: [
            {
              label: 'MDN: JavaScript Guide',
              desc: 'From basics to advanced concepts',
              href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
            },
            {
              label: 'TypeScript Handbook',
              desc: 'Official deep-dive into the type system',
              href: 'https://www.typescriptlang.org/docs/handbook/intro.html',
            },
          ],
        },
      },
      {
        id: 'react-next',
        label: 'React & Next.js',
        done: false,
        detail: {
          intro:
            'React lets you build UIs from reusable components, and Next.js wraps it with routing, rendering, and server features for production. This is the stack most modern product teams ship with.',
          checkpoints: [
            { label: 'Components, props & state', done: false },
            { label: 'Hooks & effects', done: false },
            { label: 'App Router & Server Components', done: false },
          ],
          links: [
            {
              label: 'React: Learn',
              desc: 'The official interactive tutorial',
              href: 'https://react.dev/learn',
            },
            {
              label: 'Next.js Docs',
              desc: 'App Router fundamentals',
              href: 'https://nextjs.org/docs',
            },
          ],
        },
      },
      {
        id: 'db-apis',
        label: 'Databases & APIs',
        done: false,
        detail: {
          intro:
            'Real apps need to store and serve data. Learn how relational databases model information and how APIs expose it securely to your frontend.',
          checkpoints: [
            { label: 'SQL & schema design', done: false },
            { label: 'REST & route handlers', done: false },
            { label: 'Auth & data validation', done: false },
          ],
          links: [
            {
              label: 'MDN: HTTP Overview',
              desc: 'How clients and servers talk',
              href: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview',
            },
            {
              label: 'PostgreSQL Tutorial',
              desc: 'Hands-on SQL fundamentals',
              href: 'https://www.postgresqltutorial.com/',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'python-ai',
    name: 'Python & AI',
    topics: [
      {
        id: 'python-fundamentals',
        label: 'Python Fundamentals',
        done: true,
        detail: {
          intro:
            'Python is the most approachable language for data and AI work, with clean syntax and a massive ecosystem. Solid fundamentals here unlock everything from automation to machine learning.',
          checkpoints: [
            { label: 'Data types & control flow', done: true },
            { label: 'Functions & modules', done: false },
            { label: 'Comprehensions & idioms', done: false },
          ],
          links: [
            {
              label: 'Official Python Tutorial',
              desc: 'The canonical starting point',
              href: 'https://docs.python.org/3/tutorial/',
            },
            {
              label: 'Real Python',
              desc: 'Practical, beginner-friendly guides',
              href: 'https://realpython.com/',
            },
          ],
        },
      },
      {
        id: 'numpy-pandas',
        label: 'NumPy & Pandas',
        done: false,
        detail: {
          intro:
            'NumPy and Pandas are the workhorses of data analysis in Python. They let you manipulate arrays and tables at speed, forming the foundation for any ML pipeline.',
          checkpoints: [
            { label: 'Arrays & vectorized ops', done: false },
            { label: 'DataFrames & indexing', done: false },
            { label: 'Cleaning & aggregation', done: false },
          ],
          links: [
            {
              label: 'Pandas: Getting Started',
              desc: 'Official 10-minute intro',
              href: 'https://pandas.pydata.org/docs/getting_started/index.html',
            },
            {
              label: 'NumPy Quickstart',
              desc: 'Array programming essentials',
              href: 'https://numpy.org/doc/stable/user/quickstart.html',
            },
          ],
        },
      },
      {
        id: 'ml-basics',
        label: 'Machine Learning Basics',
        done: false,
        detail: {
          intro:
            'Machine learning teaches systems to find patterns in data instead of following hand-written rules. Start with the core concepts: features, models, training, and evaluation.',
          checkpoints: [
            { label: 'Supervised vs unsupervised', done: false },
            { label: 'Train/test splits & metrics', done: false },
            { label: 'Scikit-learn workflows', done: false },
          ],
          links: [
            {
              label: 'scikit-learn: Getting Started',
              desc: 'Your first models in Python',
              href: 'https://scikit-learn.org/stable/getting_started.html',
            },
            {
              label: 'Google ML Crash Course',
              desc: 'Free, visual fundamentals',
              href: 'https://developers.google.com/machine-learning/crash-course',
            },
          ],
        },
      },
      {
        id: 'llms-ai-sdk',
        label: 'LLMs & AI SDK',
        done: false,
        detail: {
          intro:
            'Large language models let you build chatbots, agents, and copilots with a few lines of code. The AI SDK gives you a unified, type-safe way to stream responses and call tools.',
          checkpoints: [
            { label: 'Prompting & streaming', done: false },
            { label: 'Tool calling & structured output', done: false },
            { label: 'Building agents', done: false },
          ],
          links: [
            {
              label: 'AI SDK Docs',
              desc: 'Build AI apps with Vercel’s SDK',
              href: 'https://sdk.vercel.ai/docs',
            },
            {
              label: 'AI SDK: Foundations',
              desc: 'Core concepts explained',
              href: 'https://sdk.vercel.ai/docs/foundations/overview',
            },
          ],
        },
      },
    ],
  },
]
