## 1) Репозиторная структура (MVP)

```
poembook-engine/
├── assets/ # общие ресурсы: шрифты, тексты, примеры (пока пусто)
├── docs/
│ ├── ARCHITECTURE.md (пока пусто)
│ └── API.md (пока пусто)
├── packages/
│ ├── core/
│ | ├── src/
│ │ | ├── events/
│ │ | | ├── AppEvents.ts
│ │ | | └── EventBus.ts
│ │ | ├── page/
│ │ | | └── PageManeger.ts
│ │ | ├── services/
│ │ | | └── LogService.ts
│ │ | ├── utils/
│ │ | | └── EventEmmiter.ts
│ │ | ├── BookEngine.ts
│ │ | ├── index.ts
│ │ | └── types.ts
│ │ ├── tests/
│ │ | ├── BookEngine.test.ts
│ │ | └── PageManeger.test.ts
│ | ├── README.md
│ | ├── package.json
│ | ├── tsconfig.json
│ | └── tsup.config.ts
│ ├── renderer-core/
│ | ├── src/
│ │ | ├── index.ts
│ │ | └── PageFlipController.ts
│ | ├── package.json
│ | ├── tsconfig.json
│ | └── tsup.config.ts
│ └── renderer-react/
│ | ├── src/
│ │ | ├── components/
│ │ | | ├── BookViewer.tsx
│ │ | | └── UnityViewer.tsx
│ │ | ├── context/
│ │ | | └── BookContext.tsx
│ │ | ├── page/
│ │ | | └── PageManeger.ts
│ │ | ├── hooks/
│ │ | | └── useBookEngine.ts
│ │ | ├── types/
│ │ | | └── react-unity-webgl.d.ts
│ │ | └── index.ts
│ | ├── package.json
│ | ├── tsconfig.json
│ | └── tsup.config.ts
├── unity/ # место для Unity проекта (src/Assets/...)
│ └── README-UNITY.md # инструкции по сборке WebGL (пока пусто)
├── web/ # React demo (Next.js)
│ ├── public/
│ │ └── unity-build/ # сюда кладётся билд Unity WebGL (пока пусто)
│ ├── src/
│ | ├── app/
│ │ | ├── unity/
│ │ | | └── page.tsx
│ │ | ├── layout.tsx
│ │ | └── page.tsx
│ | ├── components/
│ │ | └── UnityViewer.tsx
│ ├── package.json
│ └── tsconfig.json
├── package.json
├── README.md # проектный summary / vision (пока пусто)
├── tsconfig.base.json
└── tsconfig.json

```

## 2) package.json (web wrapper — минимал)

```json
{
  "name": "poembook-engine-web-demo",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build && next export",
    "start": "next start"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "next": "^14.0.0"
  }
}
```

> Примечание: версия Next/React указана ориентировочно — при создании репозитория можно подставить актуальные версии.

## 3) tsconfig.json (минимальный)

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "lib": ["DOM", "ES2020"],
    "jsx": "preserve",
    "moduleResolution": "Node",
    "strict": true,
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "skipLibCheck": true
  }
}
```

## 4) Unity README (unity/README-UNITY.md) — сборка WebGL

```
1. Use Unity 2022 LTS or 2023 LTS with URP recommended.
2. Set target platform to WebGL.
3. In Player Settings: Resolution -> Default is 960x600 (responsive recommended).
4. Use "Compression Format": Brotli/Gzip for smaller sizes (but configure server to serve .br/.gz).
5. Build and copy the contents of the build folder into web/public/unity-build/
6. In web demo, include an iframe or integrate loader script created by Unity.
```
