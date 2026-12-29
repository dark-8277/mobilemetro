# 라이브메트로 오픈소스 및 외부 구성요소

**Android 1.4.7 · 빌드 31 · `realmetro.com`**

배포된 APK와 AAB에 담긴 고지와 Gradle 설정을 기준으로 정리했습니다. 앱에서는 **더보기(⋯) → 오픈소스 라이선스**에서 저작권 고지, Apache License 2.0 전문, SDK별 제3자 고지를 확인할 수 있습니다.

## Android 앱에 포함된 오픈소스

| 구성요소 | 버전 | 앱에서 쓰는 곳 | 라이선스 |
| --- | --- | --- | --- |
| AndroidX Jetpack Compose | 1.7.8 | 앱 화면, 메뉴, 검색과 목록의 UI | Apache 2.0 · [AndroidX](https://github.com/androidx/androidx/blob/androidx-main/LICENSE.txt) |
| AndroidX Compose Material 3 | 1.3.1 | 버튼, 대화상자, 테마 | Apache 2.0 |
| AndroidX Activity Compose | 1.10.1 | Android 액티비티에서 Compose 화면을 표시하고 뒤로가기 처리 | Apache 2.0 |
| AndroidX Lifecycle | 2.8.7 | 앱 진입·복귀와 화면 수명 주기에 맞춰 동작 제어 | Apache 2.0 |
| Kotlin 표준 라이브러리 | 2.1.10 | Kotlin 앱 코드의 기본 기능 | Apache 2.0 · [Kotlin](https://github.com/JetBrains/kotlin/blob/v2.1.10/license/LICENSE.txt) |
| Kotlin Coroutines | 1.10.1 | 파일 읽기와 비동기 작업 | Apache 2.0 · [kotlinx.coroutines](https://github.com/Kotlin/kotlinx.coroutines/blob/1.10.1/LICENSE.txt) |
| JetBrains Annotations | 23.0.0 | 코드 분석용 애너테이션 | Apache 2.0 · [JetBrains Annotations](https://github.com/JetBrains/java-annotations) |
| Guava · failureaccess | 31.1-android · 1.0.1 | 간접 의존성으로 포함된 Java 유틸리티 | Apache 2.0 · [Guava](https://github.com/google/guava/blob/v31.1/LICENSE) |
| Error Prone Annotations · J2ObjC Annotations | 2.11.0 · 1.3 | 간접 의존성으로 포함된 애너테이션 | Apache 2.0 |
| Checker Framework Qualifiers | 3.12.0 | 간접 의존성으로 포함된 타입 검사 애너테이션 | MIT · 앱에 동봉된 별도 고지 |

Gradle에서 Compose 모듈 버전은 `androidx.compose:compose-bom:2025.02.00`으로 관리합니다. AndroidX Core, WebKit, Browser, Room, WorkManager 등도 릴리스의 간접 의존성 목록에 포함되어 있습니다. [Apache License 2.0 전문](https://www.apache.org/licenses/LICENSE-2.0)

## Google 광고 및 동의 SDK

| 구성요소 | 버전 | 앱에서 쓰는 곳 |
| --- | --- | --- |
| Google Mobile Ads SDK (`play-services-ads`) | 25.2.0 | 하단 AdMob 배너, 광고 검사기 · [공식 릴리스 노트](https://developers.google.com/admob/android/rel-notes) |
| Google User Messaging Platform (`user-messaging-platform`) | 4.0.0 | 광고 개인정보 동의 및 선택권 처리 · [공식 릴리스 노트](https://developers.google.com/admob/android/privacy/release-notes) |

Google SDK의 이용 조건과 SDK에 포함된 제3자 오픈소스 고지는 각 SDK 문서와 앱의 라이선스 메뉴에서 확인할 수 있습니다.

## 웹과 개발 도구

| 범위 | 사용 내용 |
| --- | --- |
| 지도 화면 | HTML·CSS·JavaScript로 구현했습니다. Android에서는 시스템 WebView에서 같은 지도 코드를 실행합니다. 웹 지도에 별도의 JavaScript 패키지 의존성은 없습니다. |
| APK·AAB 다운로드 페이지 | HTML·CSS·JavaScript와 브라우저 내장 API로 다운로드, 파일 확인 및 저장을 처리합니다. 배포용 ZIP은 Python 표준 라이브러리 `zipfile`로 만듭니다. |
| 빌드 | Gradle 8.10.2, Android Gradle Plugin 8.8.2, Kotlin 및 Compose 컴파일러 플러그인 2.1.10 |
| 테스트 | JUnit 4.13.2, Robolectric 4.14.1 |
| 시간표 생성 | Python과 openpyxl을 사용해 XLSX를 읽습니다. 확인한 작업 환경의 openpyxl은 3.1.5(MIT)이며 시간표 생성 스크립트에서 버전을 고정하지 않습니다. |

## 지도와 공공데이터 출처

| 자료 | 제공처 |
| --- | --- |
| 수도권 지하철 국문 노선도 | [서울특별시 공식 노선도](https://news.seoul.go.kr/culture/archives/522224) |
| 열차 위치 | [서울 열린데이터광장 실시간 열차 위치 API](https://data.seoul.go.kr/dataList/OA-12601/A/1/datasetView.do) |
| 서울 도시철도 운행시각표 | [서울교통공사](https://www.data.go.kr/data/15098251/fileData.do) |
| 역간 거리·소요시간 | [서울교통공사](https://data.seoul.go.kr/dataList/OA-12034/F/1/datasetView.do) |
| 도시광역철도 운행정보 | [국가철도공단](https://data.kric.go.kr/rips/M_01_01/detail.do?id=900) |
| 역사·노선 기본 정보 | [전국도시철도역사정보표준데이터](https://www.data.go.kr/data/15013205/standard.do), [전국도시철도노선정보표준데이터](https://www.data.go.kr/data/15013203/standard.do) |

지도 프로젝트의 기존 출처 표기는 서울시 노선도를 **공공누리 제4유형(출처표시·상업적 이용금지·변경금지)**으로 기록하고 있습니다. 이 문서를 정리할 때 서울시 원문이 HTTP 503을 반환해 현재 표시된 이용 조건은 재확인하지 못했습니다.

## 릴리스에 들어 있는 고지 파일

`assets/web/android-notices.json`에는 오픈소스 프로젝트별 저작권 고지와 Apache License 2.0 전문이 들어 있습니다. `assets/web/sdk-notices.json`에는 Google SDK와 Checker Framework Qualifiers의 개별 고지가 들어 있습니다. AAB에서는 같은 파일을 `base/assets/web/`에서 확인할 수 있습니다.

<details>
<summary>릴리스 고지의 모듈 좌표와 저작권 표기</summary>

### AndroidX

- Copyright © 2009–2025 The Android Open Source Project
- Copyright 2020 The Android Source Project
- Copyright 2016–2020 JetBrains s.r.o.

```text
androidx.activity:activity-compose:1.10.1
androidx.activity:activity-ktx:1.10.1
androidx.activity:activity:1.10.1
androidx.annotation:annotation-experimental:1.4.1
androidx.annotation:annotation-jvm:1.8.1
androidx.arch.core:core-common:2.2.0
androidx.arch.core:core-runtime:2.2.0
androidx.autofill:autofill:1.0.0
androidx.browser:browser:1.8.0
androidx.collection:collection-jvm:1.4.4
androidx.collection:collection-ktx:1.4.4
androidx.compose.animation:animation-android:1.7.8
androidx.compose.animation:animation-core-android:1.7.8
androidx.compose.foundation:foundation-android:1.7.8
androidx.compose.foundation:foundation-layout-android:1.7.8
androidx.compose.material3:material3-android:1.3.1
androidx.compose.material:material-icons-core-android:1.7.8
androidx.compose.material:material-ripple-android:1.7.8
androidx.compose.runtime:runtime-android:1.7.8
androidx.compose.runtime:runtime-saveable-android:1.7.8
androidx.compose.ui:ui-android:1.7.8
androidx.compose.ui:ui-geometry-android:1.7.8
androidx.compose.ui:ui-graphics-android:1.7.8
androidx.compose.ui:ui-text-android:1.7.8
androidx.compose.ui:ui-unit-android:1.7.8
androidx.compose.ui:ui-util-android:1.7.8
androidx.concurrent:concurrent-futures:1.1.0
androidx.core:core-ktx:1.13.1
androidx.core:core-viewtree:1.0.0
androidx.core:core:1.13.1
androidx.customview:customview-poolingcontainer:1.0.0
androidx.customview:customview:1.0.0
androidx.datastore:datastore-core:1.0.0
androidx.datastore:datastore:1.0.0
androidx.emoji2:emoji2:1.3.0
androidx.fragment:fragment:1.1.0
androidx.graphics:graphics-path:1.0.1
androidx.interpolator:interpolator:1.0.0
androidx.lifecycle:lifecycle-common-java8:2.8.7
androidx.lifecycle:lifecycle-common-jvm:2.8.7
androidx.lifecycle:lifecycle-livedata-core-ktx:2.8.7
androidx.lifecycle:lifecycle-livedata-core:2.8.7
androidx.lifecycle:lifecycle-livedata:2.8.7
androidx.lifecycle:lifecycle-process:2.8.7
androidx.lifecycle:lifecycle-runtime-android:2.8.7
androidx.lifecycle:lifecycle-runtime-compose-android:2.8.7
androidx.lifecycle:lifecycle-runtime-ktx-android:2.8.7
androidx.lifecycle:lifecycle-service:2.8.7
androidx.lifecycle:lifecycle-viewmodel-android:2.8.7
androidx.lifecycle:lifecycle-viewmodel-ktx:2.8.7
androidx.lifecycle:lifecycle-viewmodel-savedstate:2.8.7
androidx.lifecycle:lifecycle-viewmodel:2.8.7
androidx.loader:loader:1.0.0
androidx.privacysandbox.ads:ads-adservices-java:1.0.0-beta05
androidx.privacysandbox.ads:ads-adservices:1.0.0-beta05
androidx.profileinstaller:profileinstaller:1.4.0
androidx.room:room-common:2.2.5
androidx.room:room-runtime:2.2.5
androidx.savedstate:savedstate-ktx:1.2.1
androidx.savedstate:savedstate:1.2.1
androidx.sqlite:sqlite-framework:2.1.0
androidx.sqlite:sqlite:2.1.0
androidx.startup:startup-runtime:1.1.1
androidx.tracing:tracing:1.0.0
androidx.versionedparcelable:versionedparcelable:1.1.1
androidx.viewpager:viewpager:1.0.0
androidx.webkit:webkit:1.12.1
androidx.work:work-runtime:2.7.0
```

### Kotlin

- Copyright 2010–2024 JetBrains s.r.o. and Kotlin Programming Language contributors.
- Copyright 2007 Google Inc.
- Copyright 2011 The Guava Authors

```text
org.jetbrains.kotlin:kotlin-stdlib:2.1.10
```

### Kotlin Coroutines

- Copyright 2000-2020 JetBrains s.r.o. and Kotlin Programming Language contributors.

```text
org.jetbrains.kotlinx:kotlinx-coroutines-android:1.10.1
org.jetbrains.kotlinx:kotlinx-coroutines-core-jvm:1.10.1
```

### JetBrains Annotations

- Copyright 2000–2021 JetBrains s.r.o.

```text
org.jetbrains:annotations:23.0.0
```

### Guava

- Copyright (C) 2007 The Guava Authors

```text
com.google.guava:failureaccess:1.0.1
com.google.guava:guava:31.1-android
```

### Error Prone · J2ObjC

- Google Inc.

```text
com.google.errorprone:error_prone_annotations:2.11.0
com.google.j2objc:j2objc-annotations:1.3
```

### 개별 고지가 포함된 모듈

```text
com.google.android.gms:play-services-ads-api:25.2.0
com.google.android.gms:play-services-ads-identifier:18.0.0
com.google.android.gms:play-services-ads:25.2.0
com.google.android.gms:play-services-appset:16.0.1
com.google.android.gms:play-services-base:18.0.0
com.google.android.gms:play-services-basement:18.9.0
com.google.android.gms:play-services-measurement-base:20.1.2
com.google.android.gms:play-services-measurement-sdk-api:20.1.2
com.google.android.gms:play-services-tasks:18.2.0
com.google.android.ump:user-messaging-platform:4.0.0
org.checkerframework:checker-qual:3.12.0
```

</details>
