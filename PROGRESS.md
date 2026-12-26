# 진행 상황 (2026-12-26 기준)

## 개요
- 범용 AHP 웹앱 "열린 AHP". 설치 없이 동작하는 정적 파일 앱, PWA 지원.
- 저장소: https://github.com/hwangsk83/open-ahp
- 공개 주소: https://hwangsk83.github.io/open-ahp/ (GitHub Pages)
- 라이선스: 프로그램 판매 금지, 컨설팅·지원 유료 가능 (`LICENSE`)

## 완료
- 계층구조 입력, 설문 링크, 응답 코드, CR 검사·제외, 집단 분석(기하평균), CSV 저장
- PWA (manifest, 서비스워커)
- 동점 대안 순위 표시 수정
- 공개 페이지 10회 검증 통과: 가중치, 종합점수, 순위, CR, CSV 내용. 일부 응답만 제외되는 경우도 확인
- `node test.js` 통과

## 미확인
- 공개 주소에서 서비스워커 등록·오프라인 동작 (내장 브라우저에서는 등록 실패, localhost에서는 성공. Chrome 확인 필요)
- 실제 CSV 파일 저장, 휴대폰 설치

## 개선 후보
- 대안 비교 선택지의 "중요" 표현을 "우수/선호"로 변경
- 설문 링크 길이 줄이기

## 실행
- 테스트: `node test.js`
- 로컬 서버: `python -m http.server 8765 --bind 127.0.0.1`

## 올리기 전 확인
- 데이터 유출 검사: `python -I C:/Users/home/.git_hooks/global_data_leak_checker.py`
  - 현재 저장소에 `tools/data_leak_check.py`가 없어 종료 코드 2 (감사 미실행). 직접 검색으로 대신함.
