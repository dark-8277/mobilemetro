# 라이브메트로 다운로드 페이지 제작 가이드

라이브메트로 1.4.7 · 빌드 31 · 패키지 `realmetro.com`. [다운로드 페이지 열기](https://livemetro-files.ljunh277.chatgpt.site/#download-guide)

라이브메트로의 배포 파일을 PC와 휴대폰에서 받을 수 있도록 **ChatGPT Sites에 본인 전용 정적 페이지**를 만들었다. Google Play 등록용 AAB와 안드로이드 설치용 APK를 따로 제공한다. 브라우저가 앱 파일 저장을 제한하면 같은 카드에서 ZIP을 받을 수 있다.

| 필요한 작업 | 누를 버튼 | 최종 파일 |
| --- | --- | --- |
| Google Play Console에 새 버전 올리기 | **AAB 저장** | `LiveMetro-1.4.7.aab` |
| 안드로이드 기기에 직접 설치하기 | **APK 저장** | `LiveMetro-1.4.7.apk` |
| 저장 창이 열리지 않을 때 | 해당 카드의 **ZIP 받기** | ZIP을 한 번 풀면 위 파일 중 하나가 나온다. |
| 제작 절차 읽기 | **제작 가이드 다운로드 (.md)** | `LiveMetro-Download-Guide.md` |
| 현재 페이지 소스 보관하기 | **페이지 소스 다운로드 (.zip)** | `LiveMetro-Download-Page-Source.zip` |
| AdMob 인증용 파일 받기 | **app-ads.txt 내려받기** | `app-ads.txt` |

## 1. 다운로드 경로를 정한 이유

처음에는 클라우드 작업 폴더의 파일을 링크하고, 다음에는 임시 서버에서 파일을 제공했다. 작업 폴더 링크는 사용 중인 앱에 따라 저장 기능이 달랐고, 임시 서버는 해당 작업 환경이 실행 중이어야 했다. 로그인 정보가 없는 요청에서는 HTTP 401도 확인했다. 휴대폰에서 실패한 정확한 원인은 확인하지 못했다.

최종 페이지는 지도 앱과 열차 위치 서버에서 분리해 배포했다. 클라우드 작업 환경을 꺼도 Sites에서 파일을 제공한다. 접근 권한은 본인 계정 한 개로 제한했다. 로그인 화면이 나오면 **Continue with ChatGPT**를 눌러 이 사이트를 만든 계정으로 접속한다.

## 2. 페이지 구성

페이지는 `dist/`의 HTML, CSS, JavaScript와 이미지 파일로 구성된다. 아래는 **페이지 소스 ZIP**에 들어 있는 파일이다. APK·AAB와 두 배포용 ZIP은 각각 따로 내려받을 수 있다.

```text
livemetro-files/
├── prepare.py
├── .openai/
│   └── hosting.example.json
└── dist/
    ├── index.html
    ├── style.css
    ├── save.js
    ├── LiveMetro-Download-Guide.md
    ├── app-ads.txt
    ├── icon.png
    ├── overview-147.png
    ├── more-147.png
    ├── train-directions-147.png
    ├── station-search.png
    ├── train-list.png
    └── trains-147.png
```

| 파일 | 구현 내용 |
| --- | --- |
| `index.html` | 버전과 빌드 안내, APK·AAB 카드, 다운로드 링크, 검증 화면과 안내 문구가 들어 있다. 각 배포 카드의 `data-kind` 값은 `aab` 또는 `apk`다. |
| `style.css` | 화면 너비를 최대 520px로 정하고, 360px 이하에서는 여백을 줄였다. AAB 버튼은 녹색, APK 버튼은 짙은 남색이다. |
| `save.js` | 선택한 파일 받기, 진행률 표시, 파일 검증, 저장과 공유를 담당한다. |
| `icon.png` | Android 프로젝트의 `app/src/main/res/drawable-nodpi/metro_icon.png`를 복사했다. |
| `overview-147.png`, `more-147.png` | 0단계 전체 노선도와 더보기 메뉴 검증 화면이다. |
| `train-directions-147.png`, `station-search.png` | 방향별 열차 목록과 초성 검색 검증 화면이다. |
| `train-list.png`, `trains-147.png` | 이전에 사용한 열차 목록 검증 화면이다. |
| `app-ads.txt` | AdMob 인증용 텍스트 원본이다. 크롤러가 조회하는 공개 파일은 Google Play에 등록된 개발자 웹사이트에서 제공한다. |
| `LiveMetro-Download-Guide.md` | 제작·복원·배포 절차를 정리한 이 문서다. |
| `prepare.py` | 서명된 APK·AAB를 페이지용 ZIP으로 묶고 크기와 해시를 출력한다. |
| `.openai/hosting.example.json` | 배포할 때 `.openai/hosting.json`으로 복사하는 설정 예시다. |

소스를 복원할 때는 ZIP을 풀고, **다운로드한 소스 ZIP 자체**를 압축을 푼 프로젝트의 `dist/`에도 복사한다. 그러면 페이지의 소스 다운로드 버튼을 그대로 사용할 수 있다. 앱 파일까지 복원하려면 아래 절차대로 두 배포용 ZIP을 준비한다.

## 3. 서명된 앱 파일을 ZIP으로 준비하기

배포 단계에서 이미 서명한 AAB와 APK를 사용한다. 각 ZIP에는 **원본 파일 하나만 최상위에 넣고 압축 방식을 `ZIP_STORED`로 지정**한다. 이 방식은 원본 바이트를 그대로 보관하므로 브라우저에서 추가 압축 해제 라이브러리 없이 읽을 수 있다.

프로젝트 폴더 옆에 `release/`를 만들고 **빌드 31의 서명된 APK와 AAB**를 넣는다. 압축을 푼 `livemetro-files/`에서 `python3 prepare.py`를 실행한다. 소스 ZIP에는 아래 스크립트가 들어 있다. 기존 다운로드 페이지에서 배포용 ZIP 두 개를 따로 받은 경우에는 `dist/`에 직접 복사해도 된다.

```python
from hashlib import sha256
from pathlib import Path
from zipfile import ZIP_STORED, ZipFile

version = "1.4.7"
root = Path(__file__).resolve().parent
release = root.parent / "release"
dist = root / "dist"
dist.mkdir(exist_ok=True)

for ext in ("aab", "apk"):
    name = f"LiveMetro-{version}.{ext}"
    src = release / name
    target = dist / f"LiveMetro-{version}-{ext}.zip"
    original = src.read_bytes()
    with ZipFile(target, "w", compression=ZIP_STORED) as archive:
        archive.write(src, arcname=name)
    with ZipFile(target) as archive:
        assert archive.namelist() == [name]
        assert archive.getinfo(name).compress_type == ZIP_STORED
        assert archive.read(name) == original
    print(name, len(original), sha256(original).hexdigest())
```

이 스크립트는 같은 이름의 ZIP을 다시 만든다. 화면의 버전과 검증값은 자동으로 바꾸지 않는다. 출력된 숫자는 **ZIP 안에 든 원본의 바이트 수**이며, 마지막 문자열은 원본의 SHA-256 해시다. 두 값을 `save.js`의 `files`에 넣었다.

```javascript
const files = {
  aab: [15425628, "11031f3b52e56fb51394312e8ebdee01ea5acdb5978dd583caa305fdfbf60e8f"],
  apk: [16008203, "936f283e53ffa983210f70c7bbab591b1ff27125d87932a04e7955a2e4ab9f06"]
};
```

> **보안** · 웹용 코드, 이미지, 문서, 인증용 텍스트와 배포 파일만 `dist/`에 둔다. 업로드 키(`.jks`), 비밀번호, 서울시 API 키, Git 인증 정보는 프로젝트 밖에 보관한다.

## 4. 저장 버튼이 작동하는 과정

AAB 카드를 예로 들면, 저장 버튼과 ZIP 링크가 같은 파일을 사용한다. 아래는 실제 HTML에서 버튼 부분만 발췌한 것이다.

```html
<button type="button" class="save" disabled>AAB 저장</button>
<a href="LiveMetro-1.4.7-aab.zip" download="LiveMetro-1.4.7-aab.zip">ZIP 받기</a>
```

### AAB 저장 또는 APK 저장

1. **파일 선택** · JavaScript가 각 카드에 동작을 연결하고 버튼을 활성화한다. 브라우저가 `showSaveFilePicker()`를 지원하고 페이지가 독립 탭으로 열려 있으면 저장 위치를 먼저 묻는다.
2. **전송** · `fetch()`가 같은 사이트의 로그인 정보를 사용해 해당 ZIP을 요청한다. 제한 시간은 90초다. 데이터를 읽는 동안 진행률을 최대 98%까지 표시한다.
3. **원본 추출** · `unpack()`이 ZIP 첫 항목의 파일명, 형식, 압축 방식과 길이를 확인한다. ZIP 헤더 30바이트에 파일명 길이와 추가 필드 길이를 더해 원본의 시작 위치를 찾는다.
4. **무결성 확인** · `crypto.subtle.digest("SHA-256", bytes)`로 원본의 해시를 계산한다. 등록된 값과 다르면 저장을 중단한다. 이 검사는 배포 시 준비한 파일과의 일치 여부를 확인한다. Android 서명 인증서는 앱 빌드 단계에서 별도로 검증했다.
5. **저장** · 저장 위치를 선택했다면 파일에 직접 쓴다. 그 외에는 검증된 데이터를 `Blob`으로 만들고 브라우저의 다운로드 기능을 호출한다. 후자의 경우 사용자가 다운로드 폴더를 확인해야 한다.
6. **다시 저장과 공유** · 페이지를 열어 둔 동안 같은 파일을 다시 저장할 때는 검증된 데이터를 재사용한다. 브라우저가 파일 공유를 지원하면 **다른 앱에 ZIP 공유**도 표시한다.

### ZIP 받기

일반 HTML 링크로 ZIP을 직접 내려받는다. 이 경로에서는 페이지의 JavaScript 해시 검사를 실행하지 않는다. 파일 앱에서 압축을 한 번 풀고 나온 AAB를 Play Console에 올리거나 APK를 휴대폰에서 연다. ZIP 자체를 Play Console에 올리면 안 된다.

## 5. ChatGPT Sites에 비공개로 배포하기

1. Sites에 새 비공개 프로젝트를 만들었다. 기존 지도와 열차 위치 API의 공개 범위는 그대로 유지했다.
2. 프로젝트 루트에 `.openai/hosting.json`을 만들고 정적 파일 폴더를 `dist`로 지정했다. 새 프로젝트라면 아래 자리표시자를 새로 발급받은 프로젝트 ID로 바꾼다. 기존 프로젝트를 업데이트할 때는 기존 ID를 그대로 쓴다.

   ```json
   {
     "project_id": "YOUR_SITES_PROJECT_ID",
     "static": { "directory": "dist" }
   }
   ```

3. 설정과 `dist/`를 Git에 커밋하고 Sites 전용 저장소의 `main` 브랜치로 푸시했다. 원격 브랜치와 로컬 커밋이 같은지 확인했다.
4. 동일한 커밋에서 설정과 배포 파일만 묶었다. 아래 명령은 프로젝트 루트에서 실행한다.

   ```sh
   git archive --format=tar -o ../livemetro-files.tar HEAD .openai/hosting.json dist
   tar -tf ../livemetro-files.tar
   git rev-parse HEAD
   ```

5. Sites의 비공개 배포 기능(`save_version_and_deploy_private`)에 프로젝트 ID, 전체 커밋 해시, TAR 파일을 전달했다. 배포 상태가 `succeeded`인지 확인하고 접근 허용 계정이 본인 한 명인지 확인했다.

**로컬에서 확인하려면** 프로젝트 루트에서 `python3 -m http.server 8008 --bind 127.0.0.1 --directory dist`를 실행하고 같은 PC에서 `http://127.0.0.1:8008/`을 연다. HTML 파일을 파일 탐색기에서 직접 열면 브라우저가 ZIP 요청을 차단할 수 있다. 로컬 테스트는 Sites 로그인 절차를 포함하지 않는다.

## 6. 새 버전으로 바꾸는 순서

- [ ] 새 버전의 서명된 AAB와 APK를 `release/`에 넣는다.
- [ ] `prepare.py`의 `version`을 변경하고 실행해 ZIP 두 개를 만든다.
- [ ] `index.html`에서 상단 버전, 버전 코드, 두 카드의 표시 용량, 두 링크의 `href`와 `download`를 갱신한다.
- [ ] `save.js`에서 파일명에 사용한 버전과 `files`의 바이트 수 및 SHA-256을 갱신한다. 같은 버전을 다시 빌드했을 때도 해시를 확인한다.
- [ ] 배포할 `dist/`에서 이전 버전 ZIP을 제외하고, 새 ZIP에 의도한 파일만 들어 있는지 검사한다.
- [ ] 가이드와 페이지 소스 ZIP을 현재 파일로 갱신한다. 소스 ZIP을 만들 때는 APK·AAB, 두 배포용 ZIP과 소스 ZIP 자체를 제외한다.
- [ ] 기존 프로젝트에 비공개로 재배포한다. 로그인 후 두 카드에서 각각 직접 저장과 ZIP 저장을 시험한다.

## 7. 문제가 생겼을 때

| 증상 | 확인할 내용 |
| --- | --- |
| 로그인 화면이 반복되거나 401이 표시됨 | Chrome에서 사이트 주소를 직접 열고 허용된 ChatGPT 계정으로 로그인한다. |
| 버튼을 눌러도 저장 창이 뜨지 않음 | 다운로드 폴더와 **다시 저장**을 확인한다. 파일이 없으면 **ZIP 받기**를 사용한다. |
| ZIP은 받아지지만 AAB 또는 APK 저장에 실패함 | ZIP의 첫 항목이 폴더 없이 저장됐는지, 압축 방식이 `Stored`인지, 이름과 원본 해시가 `save.js`와 일치하는지 확인한다. |
| 파일이 없거나 로그인 안내가 나타남 | 브라우저 개발자 도구의 네트워크 탭에서 ZIP 요청 상태를 확인한다. 404는 링크와 배포 파일명을 대조한다. 현재 코드는 HTTP 오류와 HTML 응답에 같은 접속 안내를 표시한다. |

**확인한 범위** · 두 ZIP의 내부 파일을 서명된 원본과 대조했다. 실제 `unpack()` 함수가 원본을 복원하고 한 바이트가 변경된 파일을 거부하는지 검사했다. 비공개 배포가 완료됐고 로그인하지 않은 요청에는 인증 화면이 표시됐다. 사용자 휴대폰에서 로그인 후 실제로 파일이 저장되는 과정은 확인하지 못했다.
