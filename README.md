# SUMTEO 숨터 — 독서가 숲이 되는 소셜 리딩 플랫폼

[English version](README.en.md)

> "마지막으로 책을 끝까지 읽은 게 언제인가요?"

성인 10명 중 6명이 1년에 책 한 권도 완독하지 못합니다 (문화체육관광부, 2023 국민독서실태조사). 문제는 의지가 아니라 혼자라서입니다. 카페에 가면 신기하게 책이 잘 읽히는 것처럼, 숨터는 '함께 읽는 경험'을 디지털로 재현합니다.

## 핵심 컨셉

### 목표 설정 → 독서 → 나무 성장 → 블록체인 기록

- 책을 시작할 때 나만의 목표를 설정 ('2주 안에 완독', '매일 30분')
- 독서 세션을 마칠 때마다 카메라로 진행도 인증
- 진행도가 나무 성장과 직접 연결 — 절반 읽으면 나무도 절반 성장
- 완독 → 나무 만개 → **WorldLand 블록체인 기록 (Proof of Reading)**
- 스스로에게 전송하는 트랜잭션의 데이터 영역에 독서 기록을 온체인 영구 보존

### 함께 읽는 경험 (Social Presence)

Read-to-Earn(Read2N 등)과의 핵심 차별점: 숨터는 **보상이 아닌 사회적 존재감**이 동기입니다.

- 독서 공간에 앉으면 지금 같이 읽고 있는 사람들이 보임
- 실시간 리더 현황: 누가, 어떤 책을, 얼마나 읽고 있는지 표시
- 로파이 스터디 영상에 수백만 명이 몰리는 이유 — "혼자지만 함께"의 경험
- 정원을 오가며 친구의 나무에 물을 주고 응원

### 개인 & 팀 목표

- **개인**: "이번 달 3그루 키우기"
- **팀**: 팀 정원을 만들어 함께 목표 달성

## WorldLand 블록체인

본 데모는 **WorldLand EVM 기반 블록체인**을 사용합니다.

- 메타마스크(MetaMask) 등 확장 프로그램 지갑 연결
- 네트워크 자동 추가 기능 제공 (Chain ID: 103)
- 트랜잭션 서명 시, 독서 데이터가 Hex로 인코딩되어 블록체인에 영구 기록 (Proof of Reading)
- WorldLand 익스플로러(scan.worldland.foundation)를 통해 내 독서 기록 원본 확인 가능

## 시장 규모

- **TAM**: 글로벌 디지털 독서 시장 $23B (Statista, 2024)
- **SAM**: 소셜/게이미피케이션 독서 앱 $2.3B (10%, Goodreads·독서 챌린지 포함)
- **SOM**: Web3 소셜 리딩 $230M — 초기 타겟: 한국·일본 MZ세대 독서 커뮤니티

## 수익 모델

1. 프리미엄 구독 (팀 정원 확장, 희귀 나무 시각화 아이템)
2. IP 기반 굿즈 판매 (띠부띠부씰, 스티커, 엽서)
3. 출판사/작가 파트너십 (독서 챌린지 스폰서)
4. 독서 데이터 기반 추천 서비스

## 구현된 기능

### 프론트엔드

- Next.js App Router + TypeScript 모바일 퍼스트 UI
- Phaser 3 기반 정원 시각화 (나무, 오두막, 반딧불이, 캐릭터 호흡 애니메이션)
- 집중 타이머 (탭 이탈 감지 기반 일시정지)

### 온체인 (WorldLand)

- **지갑 연결**: Ethers.js v6 적용. 메타마스크 등 EVM 호환 지갑 로그인
- **네트워크 전환**: Chain ID 103 (WorldLand) 자동 전환 지원
- **Proof of Reading**: ethers.js 기반 온체인 트랜잭션 기록

### 소셜

- 실시간 리더 현황 표시 (이름, 책, 독서 시간)
- 함께 읽는 인원 수 실시간 카운트

## 다음 단계

- 정원 방문 및 물주기
- 팀 정원 및 공동 목표
- 독서 진행도 기반 나무 성장 실시간 애니메이션 연동
- 오프라인/온라인 소셜 모임 및 클럽 시스템 구축

## 실행

```bash
npm install
npm run dev
```

http://localhost:3000

## 확인 방법

1. 상단 **Select Wallet** 클릭 → MetaMask 연결 및 WorldLand 네트워크 자동 설정 (미설치 시 월드랜드 추가)
2. **독서 시작**
3. 타이머 테스트 후 독서 종료
4. 퀴즈 '목표 설정' 클릭 후, **기록 완료**를 클릭하여 WorldLand 네트워크 트랜잭션 서명 수행
5. 이후 뜨는 링크를 타고 **WorldLand Scan**에서 트랜잭션 내부 hex 데이터 기록 확인

## 프로젝트 구조

```text
sumteo/
├── src/
│   ├── app/                    # Next.js App Router
│   ├── components/             # React Components
│   │   ├── Timer.tsx           # Focus Timer
│   │   ├── WalletButton.tsx    # EVM Wallet Button (Ethers.js)
│   │   ├── MintTreeButton.tsx  # WorldLand PoR Transaction UI
│   │   ├── Providers.tsx       # EVM Context Provider
│   │   └── GameCanvas.tsx      # Phaser Wrapper
│   ├── game/                   # Phaser Scenes
│   │   └── ForestScene.ts      # Garden Scene
│   └── hooks/                  # Custom Hooks
└── public/
    └── manifest.json           # PWA Manifest
```
