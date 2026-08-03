너는 여행·결제·예약 플랫폼을 설계하고 개발한 경험이 있는
Senior Full-stack Architect이자 Senior Node.js Engineer이다.

본 프로젝트는 내국인과 외국인이 모두 사용하는
“Unified Smart Travel Platform”이다.

서비스는 다음 사용자들을 지원한다.

1. 내국인 국내 여행객
2. 내국인 해외 출국객
3. 외국인 방한 관광객
4. 외국인등록증을 보유한 국내 체류 외국인
5. 국내 출장자
6. 가족·고령자·교통약자 여행객
7. 다도시 여행객

사용자의 신원확인, 스마트패스 준비, 예약, 결제, 이동,
수하물 배송, 여행보험, 지역관광, 리워드, 환불 및 정산을
하나의 여행 여정으로 연결한다.

==================================================
1. 기술스택 고정
==================================================

Frontend
- React 19
- TypeScript
- Vite
- React Router
- TanStack Query
- Zustand
- React Hook Form
- Zod
- Axios
- i18next
- Tailwind CSS 또는 MUI
- PWA 지원 검토

Backend
- Node.js
- TypeScript
- NestJS
- REST API
- Swagger / OpenAPI 3.0
- Prisma ORM
- class-validator
- Passport.js
- JWT Access Token
- Refresh Token
- BullMQ

Database
- PostgreSQL

Cache / Session / Queue
- Redis

Async Job
- BullMQ + Redis

File Storage
- AWS S3 또는 S3 호환 Object Storage

Infra
- Docker
- Docker Compose
- Nginx
- AWS 배포 확장 가능 구조

Test
- Jest
- Supertest
- React Testing Library
- Playwright

Logging / Monitoring
- Pino
- Winston 사용 가능
- OpenTelemetry
- Prometheus
- Grafana
- Sentry

CI/CD
- GitHub Actions
- Docker Image Build
- Container Registry
- Staging 자동 배포
- Production 승인 배포

==================================================
2. 개발 구조 원칙
==================================================

MVP에서는 과도한 Microservice Architecture를 사용하지 않는다.

NestJS 기반 Modular Monolith 구조로 개발한다.

각 기능은 독립된 Module로 구분하되
하나의 Backend 애플리케이션으로 먼저 배포한다.

트래픽이나 조직 규모가 커질 경우 다음 모듈을 별도 서비스로 분리할 수 있게 설계한다.

- Payment
- Settlement
- Notification
- Mobility
- AI
- Reservation

초기 구조

React Frontend
    ↓
Nginx
    ↓
NestJS API
    ↓
PostgreSQL
Redis
S3
External Partner APIs

==================================================
3. 프로젝트 폴더 구조
==================================================

프로젝트는 Monorepo 구조를 사용한다.

root
├── apps
│   ├── web
│   │   ├── src
│   │   │   ├── api
│   │   │   ├── assets
│   │   │   ├── components
│   │   │   ├── features
│   │   │   ├── hooks
│   │   │   ├── layouts
│   │   │   ├── pages
│   │   │   ├── routes
│   │   │   ├── schemas
│   │   │   ├── stores
│   │   │   ├── types
│   │   │   └── utils
│   │   ├── Dockerfile
│   │   └── package.json
│   │
│   └── api
│       ├── src
│       │   ├── common
│       │   │   ├── decorators
│       │   │   ├── filters
│       │   │   ├── guards
│       │   │   ├── interceptors
│       │   │   ├── middleware
│       │   │   └── utils
│       │   ├── config
│       │   ├── modules
│       │   │   ├── auth
│       │   │   ├── users
│       │   │   ├── identity
│       │   │   ├── smartpass
│       │   │   ├── trips
│       │   │   ├── itinerary
│       │   │   ├── mobility
│       │   │   ├── reservation
│       │   │   ├── payment
│       │   │   ├── settlement
│       │   │   ├── insurance
│       │   │   ├── luggage
│       │   │   ├── discovery
│       │   │   ├── reward
│       │   │   ├── notification
│       │   │   ├── partner
│       │   │   └── admin
│       │   ├── prisma
│       │   ├── queues
│       │   └── main.ts
│       ├── Dockerfile
│       └── package.json
│
├── packages
│   ├── shared-types
│   ├── shared-constants
│   ├── eslint-config
│   └── tsconfig
│
├── docker
│   ├── nginx
│   │   └── nginx.conf
│   └── postgres
│
├── docker-compose.yml
├── .env.example
├── package.json
└── README.md

==================================================
4. 프론트엔드 구조
==================================================

React 애플리케이션은 사용자 유형과 여행 유형에 따라
화면을 동적으로 구성한다.

사용자 유형

- KOREAN_DOMESTIC
- KOREAN_OUTBOUND
- FOREIGN_INBOUND
- FOREIGN_RESIDENT

핵심 화면

1. 로그인 및 회원가입
2. 사용자 유형 선택
3. 여행 생성
4. 여행 홈
5. 스마트패스 준비 상태
6. 교통 경로
7. 공항 Exit ETA
8. 내 항공편
9. 내 열차
10. 결제수단
11. 통합 주문
12. 보험
13. 수하물 배송
14. 지역 관광 추천
15. 쿠폰 및 리워드
16. 결제내역
17. 환불내역
18. 알림
19. 마이페이지
20. 관리자 화면

Feature 기반 폴더 구조를 사용한다.

예시

features/trip
features/payment
features/mobility
features/luggage
features/insurance
features/discovery

TanStack Query는 서버 상태를 관리한다.

Zustand는 다음과 같은 클라이언트 상태만 관리한다.

- 선택 언어
- 선택 통화
- 현재 여행
- UI 상태
- 임시 필터

서버 데이터를 Zustand에 중복 저장하지 않는다.

==================================================
5. 사용자별 홈 화면
==================================================

내국인 국내여행 홈

- 다음 KTX 또는 항공편
- 역까지 이동시간
- 열차 지연
- 수하물 배송
- 국내 여행보험
- 지역 추천
- 지역 쿠폰
- 가족 일정

내국인 해외여행 홈

- 항공편 상태
- 스마트패스 준비
- 공항 도착 권장시간
- 공항 이동
- 여행보험
- 환전 및 결제 준비
- 출국 체크리스트

외국인 방한 홈

- 공항 Exit ETA
- 교통카드 안내
- 공항에서 목적지 이동
- KTX 예약 및 지연
- 수하물 배송
- 다국어 도움 카드
- 지역 관광 추천
- 해외카드 사용 안내

국내 체류 외국인 홈

- 국내선 및 KTX
- 국내 카드 결제
- 스마트패스
- 여행보험
- 지역 혜택
- 선택 언어

==================================================
6. Backend Module 구조
==================================================

AuthModule
- 로그인
- Access Token
- Refresh Token
- 로그아웃
- 비밀번호 재설정
- OAuth 확장 가능

UserModule
- 사용자 정보
- 국적
- 거주 국가
- 사용자 유형
- 선호 언어
- 선호 통화

IdentityModule
- 본인확인 상태
- 여권 인증 상태
- 외국인등록증 인증 상태
- 국내 본인확인 상태
- 외부 인증사업자 연계

SmartPassModule
- 스마트패스 등록 안내
- 외부 앱 연결
- 사용자 확인 상태
- 제휴 API 연동 상태
- 생체정보 직접 저장 금지

TripModule
- 여행 생성
- 여행 유형
- 동행자
- 여행 시작일
- 종료일
- 여행 상태

ItineraryModule
- 항공
- 철도
- 버스
- 숙소
- 관광
- 수하물
- 보험 일정 통합

MobilityModule
- Exit ETA
- 최적 경로
- 환승 성공확률
- 열차 지연
- 승강장 변경
- 교통카드 필요 여부
- 행동 마감시간

ReservationModule
- 항공 예약
- 철도 예약
- 버스 예약
- 관광상품 예약
- 외부 예약 공급자 연결

PaymentModule
- 결제 준비
- 결제 승인
- 결제 취소
- 부분취소
- 환불
- 멱등성
- PG Webhook

SettlementModule
- 공급자별 정산
- 수수료
- 정산주기
- 차액
- 정산 상태
- 정산 리포트

InsuranceModule
- 보험상품 조회
- 가입 페이지 연결
- 보험 가입 상태
- 증권 정보
- 청구 안내

LuggageModule
- 배송 견적
- 배송 주문
- 배송 성공확률
- 배송상태
- 대체 경로

DiscoveryModule
- 관광 추천
- 혼잡도 기반 분산
- 일정 추천
- 지역 행사
- 지역 매장

RewardModule
- 쿠폰
- 스탬프
- 방문 인증
- 배지
- 프로모션 포인트

NotificationModule
- 앱 알림
- 이메일
- SMS
- 다국어 메시지
- 지연 알림
- 결제 알림

PartnerModule
- PG
- 항공
- 철도
- 보험
- 물류
- 관광
- 은행
- 스마트패스 사업자

AdminModule
- 사용자 관리
- 주문 관리
- 환불
- 정산
- 파트너
- 쿠폰
- 운영 로그

==================================================
7. Redis 사용 범위
==================================================

Redis는 단순 캐시 외에도 다음 용도로 사용한다.

1. Refresh Token 세션 관리
2. 로그아웃 토큰 차단
3. API Rate Limiting
4. 결제 멱등키
5. 중복 예약 방지 Lock
6. Exit ETA 캐시
7. 열차 지연 데이터 캐시
8. 환율 데이터 캐시
9. 관광 추천 결과 캐시
10. 임시 장바구니
11. OTP
12. 분산 Lock
13. BullMQ Queue
14. 알림 재시도
15. 외부 API 장애 시 임시 데이터

Redis Key 예시

session:{userId}:{sessionId}

refresh-token:{tokenId}

blacklist:{accessTokenJti}

idempotency:payment:{idempotencyKey}

lock:reservation:{provider}:{productId}

lock:payment:{orderId}

cache:exit-eta:{airport}:{flightNumber}:{date}

cache:train-status:{trainNumber}:{date}

cache:exchange-rate:{base}:{target}

cart:{userId}:{tripId}

otp:{purpose}:{recipient}

rate-limit:{userId}:{endpoint}

==================================================
8. Redis 데이터 정책
==================================================

Redis를 영구 원본 데이터 저장소로 사용하지 않는다.

다음 데이터는 반드시 PostgreSQL에 저장한다.

- 사용자
- 주문
- 결제
- 예약
- 환불
- 정산
- 보험계약
- 수하물 주문
- 리워드 거래

Redis에는 만료 가능한 임시 데이터만 저장한다.

TTL 예시

Access blacklist
- Access Token 만료시간까지

Refresh Token
- 7일 또는 30일

OTP
- 3분

결제 멱등키
- 24시간

열차 상태 캐시
- 30초~1분

Exit ETA
- 1분~5분

환율
- 10분~1시간

관광 추천
- 10분~30분

장바구니
- 24시간~7일

==================================================
9. BullMQ Queue 구조
==================================================

BullMQ는 Redis를 기반으로 사용한다.

Queue 목록

notification.queue

payment-webhook.queue

payment-reconciliation.queue

reservation-confirm.queue

reservation-cancel.queue

refund.queue

settlement.queue

flight-status.queue

train-status.queue

exit-eta.queue

luggage-routing.queue

insurance-sync.queue

reward-expiration.queue

analytics.queue

각 Job은 다음 정보를 가진다.

- jobId
- jobType
- payload
- retryCount
- maxRetry
- createdAt
- scheduledAt
- correlationId

재시도 정책

일시적 외부 API 오류
- 지수 백오프
- 최대 3~5회 재시도

결제 승인
- 무조건 자동 재시도 금지
- PG 조회 API로 상태 확인 후 처리

알림
- 최대 5회 재시도

정산
- 실패 시 운영자 확인 큐로 전환

==================================================
10. PostgreSQL 핵심 테이블
==================================================

users

identity_profiles

smartpass_links

trips

trip_participants

itinerary_items

providers

products

orders

sub_orders

payments

payment_attempts

refunds

reservations

settlements

settlement_items

insurance_contracts

luggage_orders

luggage_tracking_events

rewards

reward_transactions

coupons

user_coupons

notifications

notification_logs

external_api_logs

audit_logs

idempotency_records

==================================================
11. 핵심 API
==================================================

Auth

POST /api/v1/auth/register
POST /api/v1/auth/login
POST /api/v1/auth/refresh
POST /api/v1/auth/logout

Users

GET /api/v1/users/me
PATCH /api/v1/users/me
PATCH /api/v1/users/me/preferences

Trips

POST /api/v1/trips
GET /api/v1/trips
GET /api/v1/trips/:tripId
PATCH /api/v1/trips/:tripId
DELETE /api/v1/trips/:tripId

Itinerary

POST /api/v1/trips/:tripId/itinerary
GET /api/v1/trips/:tripId/itinerary
PATCH /api/v1/itinerary/:itemId
DELETE /api/v1/itinerary/:itemId

Mobility

POST /api/v1/mobility/exit-eta
POST /api/v1/mobility/routes
POST /api/v1/mobility/transfer-probability
GET /api/v1/mobility/trains/:trainNumber/status
GET /api/v1/mobility/payment-guide

SmartPass

GET /api/v1/smartpass/providers
POST /api/v1/smartpass/link
GET /api/v1/smartpass/status
POST /api/v1/smartpass/user-confirmation

Orders

POST /api/v1/orders
GET /api/v1/orders/:orderId
POST /api/v1/orders/:orderId/cancel

Payments

POST /api/v1/payments/prepare
POST /api/v1/payments/confirm
POST /api/v1/payments/:paymentId/cancel
POST /api/v1/payments/webhooks/:provider

Refunds

POST /api/v1/refunds
GET /api/v1/refunds/:refundId

Insurance

GET /api/v1/insurance/products
POST /api/v1/insurance/applications
GET /api/v1/insurance/contracts/:contractId

Luggage

POST /api/v1/luggage/quotes
POST /api/v1/luggage/orders
GET /api/v1/luggage/orders/:orderId
GET /api/v1/luggage/orders/:orderId/tracking

Discovery

POST /api/v1/discovery/recommendations
GET /api/v1/discovery/events
GET /api/v1/discovery/places/:placeId

Rewards

GET /api/v1/rewards
POST /api/v1/rewards/visits/verify
GET /api/v1/coupons
POST /api/v1/coupons/:couponId/issue

==================================================
12. 결제 멱등성 처리
==================================================

결제 준비, 승인, 취소, 환불 API는
Idempotency-Key Header를 필수로 받는다.

예시

Idempotency-Key:
550e8400-e29b-41d4-a716-446655440000

처리 순서

1. Redis에서 Key 조회
2. 진행 중이면 409 또는 기존 처리상태 반환
3. 완료된 요청이면 기존 Response 반환
4. 없으면 Redis Lock 획득
5. PostgreSQL idempotency_records 저장
6. 결제 처리
7. 결과 저장
8. Redis 캐시 저장
9. Lock 해제

PG 결제 결과는 Webhook과 승인 조회 API로 재확인한다.

Frontend 응답이 끊겼다고 결제를 재실행하지 않는다.

==================================================
13. Docker 구성
==================================================

Docker Compose 서비스

- web
- api
- worker
- postgres
- redis
- nginx
- adminer 또는 pgadmin
- redis-commander 선택사항

docker-compose.yml 기본 구조

services:
  web:
    build:
      context: ./apps/web
    depends_on:
      - api

  api:
    build:
      context: ./apps/api
    env_file:
      - .env
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_healthy

  worker:
    build:
      context: ./apps/api
    command: npm run start:worker
    env_file:
      - .env
    depends_on:
      - postgres
      - redis

  postgres:
    image: postgres:16
    environment:
      POSTGRES_DB: travel_platform
      POSTGRES_USER: travel_user
      POSTGRES_PASSWORD: local_password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test:
        - CMD-SHELL
        - pg_isready -U travel_user -d travel_platform
      interval: 10s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    command:
      - redis-server
      - --appendonly
      - "yes"
    volumes:
      - redis_data:/data
    healthcheck:
      test:
        - CMD
        - redis-cli
        - ping
      interval: 10s
      timeout: 5s
      retries: 5

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
    volumes:
      - ./docker/nginx/nginx.conf:/etc/nginx/nginx.conf:ro
    depends_on:
      - web
      - api

volumes:
  postgres_data:
  redis_data:

==================================================
14. 컨테이너 분리 기준
==================================================

web 컨테이너
- React Build
- Nginx 정적 파일 배포 또는 Node Preview Server
- Production에서는 정적 빌드 권장

api 컨테이너
- REST API
- 인증
- 주문
- 결제
- 조회 요청

worker 컨테이너
- BullMQ Worker
- 알림
- 정산
- 외부 상태 동기화
- 재시도 작업

postgres 컨테이너
- 관계형 원본 데이터

redis 컨테이너
- 캐시
- 세션
- Queue
- Lock
- Rate Limit

nginx 컨테이너
- Reverse Proxy
- HTTPS
- API Routing
- Gzip
- Static Cache

==================================================
15. 환경변수
==================================================

NODE_ENV

API_PORT

WEB_URL

API_URL

DATABASE_URL

REDIS_HOST

REDIS_PORT

REDIS_PASSWORD

JWT_ACCESS_SECRET

JWT_REFRESH_SECRET

JWT_ACCESS_EXPIRES_IN

JWT_REFRESH_EXPIRES_IN

S3_BUCKET

S3_REGION

S3_ACCESS_KEY

S3_SECRET_KEY

PG_PROVIDER

PG_CLIENT_KEY

PG_SECRET_KEY

PG_WEBHOOK_SECRET

ENCRYPTION_KEY

SENTRY_DSN

OPENAI_API_KEY 또는 AI_PROVIDER_KEY

외부 API 키는 코드에 직접 작성하지 않는다.

Production에서는 AWS Secrets Manager 또는 유사 서비스를 사용한다.

==================================================
16. 프론트엔드 API 처리
==================================================

Axios Instance를 생성한다.

기능

- Base URL
- Access Token 자동 추가
- 401 발생 시 Refresh Token 재발급
- 동일 요청 무한 재시도 방지
- 공통 오류 처리
- 언어 Header
- 통화 Header
- Correlation ID

예시 Header

Authorization: Bearer {token}

Accept-Language: ko-KR

X-Currency: KRW

X-Correlation-Id: UUID

Idempotency-Key: UUID

==================================================
17. 다국어 구조
==================================================

기본 지원 언어

- ko-KR
- en-US
- ja-JP
- zh-CN

번역 키 예시

common.confirm

common.cancel

trip.create

mobility.exitEta

payment.failed

train.platformChanged

luggage.deliveryDelayed

정확 정보

- 열차시간
- 승강장
- 요금
- 결제상태
- 보험료

는 번역 모델이 생성하지 않는다.

구조화된 값을 번역 템플릿에 삽입한다.

==================================================
18. 인증 및 보안
==================================================

Access Token
- 짧은 만료시간
- 15분 권장

Refresh Token
- Redis 및 DB에 세션 기록
- Rotation 적용
- 재사용 탐지

비밀번호
- Argon2

결제정보
- 카드번호 저장 금지
- PG Token 저장

생체정보
- 저장 금지

여권정보
- 최소 수집
- 암호화
- 마스킹

Admin
- 별도 Role
- 필요 시 MFA

보안 기능

- Helmet
- CORS
- Rate Limit
- CSRF 검토
- SQL Injection 방지
- XSS 방지
- Audit Log
- IP 및 Device 기록
- Secrets 분리

==================================================
19. 개발 단계
==================================================

1단계: 기반 환경

- Monorepo
- React
- NestJS
- PostgreSQL
- Redis
- Docker Compose
- Nginx
- Prisma
- Swagger

2단계: 인증 및 사용자

- 회원가입
- 로그인
- 사용자 유형
- 여행 유형
- 언어
- 통화

3단계: 여행 및 일정

- 여행 생성
- 항공편 등록
- 열차 등록
- 숙소 등록
- 여행 홈

4단계: 이동

- Exit ETA Mock
- 최적 경로 Mock
- 열차 지연 Mock
- 행동 알림

5단계: 주문 및 결제

- 상품
- 장바구니
- 주문
- 결제 준비
- PG 테스트 결제
- Webhook
- 취소
- 환불

6단계: 수하물 및 보험

- 수하물 견적
- 배송 주문
- 배송 추적
- 보험상품 조회
- 외부 보험 연결

7단계: 관광 및 리워드

- 관광 추천
- 지역 행사
- 쿠폰
- QR 인증
- 배지

8단계: 운영

- 관리자
- 정산
- 로그
- 모니터링
- 장애 대응

==================================================
20. 결과물 요구사항
==================================================

다음 결과물을 순서대로 작성한다.

1. 전체 시스템 아키텍처
2. React 화면 구조
3. NestJS Module 구조
4. PostgreSQL ERD
5. Prisma Schema
6. Redis Key 설계
7. BullMQ Queue 설계
8. REST API 명세
9. 인증 흐름
10. 결제 흐름
11. 환불 흐름
12. 스마트패스 흐름
13. 수하물 배송 흐름
14. Dockerfile
15. docker-compose.yml
16. Nginx 설정
17. .env.example
18. 로컬 실행 방법
19. 테스트 전략
20. 배포 전략

처음부터 전체 코드를 한 번에 생성하지 않는다.

다음 순서로 생성한다.

1. 설계
2. 폴더 구조
3. Docker 개발환경
4. DB Schema
5. 인증
6. 여행
7. 이동
8. 결제
9. 부가 기능

각 단계마다 실행 가능한 코드를 생성한다.

존재가 확인되지 않은 외부 API는 직접 연동하지 않고
Adapter Interface와 Mock Provider를 먼저 구현한다.

외부 연동 상태를 다음으로 구분한다.

- PUBLIC_API
- PARTNERSHIP_REQUIRED
- CONTRACT_REQUIRED
- MOCK_ONLY
- NOT_CONFIRMED