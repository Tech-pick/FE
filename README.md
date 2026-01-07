# 🎨 Tech-Pick Frontend

지식의 파편을 모아 나만의 기술 스택을 완성하는 곳, **Tech-Pick**의 프론트엔드입니다.

<img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=React&logoColor=white"/>
<img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=Vite&logoColor=white"/>
<img src="https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=Netlify&logoColor=white"/>

## 🔗 Deployment (Netlify)
[![Netlify Status](https://api.netlify.com/api/v1/badges/본인배지ID/deploy-status)](https://app.netlify.com/sites/본인사이트명/deploys)
> 상단의 배지는 Netlify 배포 후 설정에서 가져올 수 있습니다.

## 🏗 Project Architecture
사용자 경험(UX)과 유지보수성을 고려하여 다음과 같은 구조로 관리합니다.

```text
src/
├── api/          # Axios 인스턴스 및 비동기 통신 로직
├── components/   # 공통 UI 컴포넌트
├── hooks/        # 비즈니스 로직을 분리한 Custom Hooks
├── pages/        # 라우팅 단위의 페이지 컴포넌트
├── store/        # 전역 상태 관리 (Zustand 등)
└── styles/       # 공통 테마 및 전역 스타일
```

## 🛠 Tech Stack
- **Framework**: React 18 (Vite)

- **Styling**: CSS Modules (or Tailwind)

- **State Management**: (TBD)

