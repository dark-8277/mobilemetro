# 라이브메트로 다운로드 페이지 소스

앱 1.4.7 빌드 31의 다운로드 페이지입니다.

- [제작 가이드](dist/LiveMetro-Download-Guide.md)
- [오픈소스 및 외부 구성요소](OPEN_SOURCE.md)
- [페이지 소스 ZIP 다운로드](dist/LiveMetro-Download-Page-Source.zip?raw=true)
- [APK·AAB 다운로드 페이지](https://livemetro-files.ljunh277.chatgpt.site/)

HTML, CSS, JavaScript, 아이콘, 검증 화면, `app-ads.txt`는 `dist/`에 있습니다. APK와 AAB는 위 Sites 링크에서 소유자 계정으로 받을 수 있습니다. 이 브랜치에서 수정한 소스를 Sites에 반영하려면 Sites에서 별도로 배포합니다.

## 소스 복원

1. 이 폴더를 복제하거나 소스 ZIP을 풉니다. ZIP으로 복원할 때는 내려받은 소스 ZIP도 추출한 프로젝트의 `dist/`에 복사합니다.
2. 다운로드 페이지에서 APK용 ZIP과 AAB용 ZIP을 받아 `dist/`에 둡니다. 서명된 원본 파일로 준비하는 절차는 제작 가이드에 있습니다.
3. Sites에 배포할 때는 `.openai/hosting.example.json`을 `.openai/hosting.json`으로 복사하고 사용하는 Sites의 프로젝트 ID를 입력합니다.
