# dhsayhoho.github.io

개발자 홈페이지 (https://dhsayhoho.github.io). 게임 코드는 minigames 저장소에 있고, 여기에는 웹에 공개해야 하는 것만 둔다.

- `app-ads.txt` AdMob 인증 파일. 반드시 이 사이트 최상위에 있어야 한다. 게시자 ID가 바뀌면 이 파일과 minigames 저장소의 `app-ads.txt`를 같이 고친다.
- `index.html` 게임 목록. Play Console의 "웹사이트"에 이 주소를 적는다.
- `<게임>/` 게임별 웹 버전 (광고 없음, PWA). **직접 고치지 않는다.** minigames 저장소의 게임 폴더에서 `npm run publish:web`으로 만들어 복사한다.
  - 데칼코: https://dhsayhoho.github.io/decalco/
- `<게임>/privacy.html` 게임별 개인정보처리방침. Play Console의 "개인정보처리방침"에 이 주소를 적는다.
  - 데칼코: https://dhsayhoho.github.io/decalco/privacy.html
  - 원본은 여기 하나뿐이다. 앱에 광고·권한 등이 바뀌면 이 파일을 고친다.
- `mirror-puzzle/` 예전 주소. 새 주소(`/decalco/`)로 보내는 안내 페이지와, 예전 오프라인 캐시를 지우는 서비스 워커만 남겨 둔다. 지우지 않는다.
