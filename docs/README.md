# Suna Cho

설치와 빌드가 필요 없는 정적 사이트입니다. 압축을 푼 뒤 `index.html`을 열면 홈페이지가 표시됩니다. 연구 사진, 앨범 표지와 애니메이션은 오프라인에서도 작동합니다. 외부 사이트를 열 때만 인터넷 연결이 필요합니다.

## GitHub Pages

압축 파일의 내용물을 저장소 루트에 놓습니다. `index.html`, `albums.html`, `style.css`, `theme.js`, `home.js`, `albums.js`, `.nojekyll`, `assets/`의 상대 위치를 유지합니다. GitHub에서 **Settings → Pages → Deploy from a branch**를 선택하고 해당 브랜치의 **/(root)** 를 지정합니다. [GitHub Pages 안내](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 수정할 위치

| 항목 | 위치 |
| --- | --- |
| 이름, 소속, 소개, 이메일 | `index.html`의 `header.intro` |
| 학위, 연구, 논문 | `#biography`, `#research`, `#publications` |
| 학회 발표, 장학금·수상, 수업 | `#conferences`, `#awards`, `#teaching` |
| 음반과 Spotify 링크 | `albums.html`의 `ul.records` |
| 글꼴, 여백, 모바일 화면 | `style.css` |
| 다크 모드 색상과 전환 | `style.css` 상단, `theme.js` |
| 목록 필터와 CD 동작 | `home.js`, `albums.js` |

오른쪽 위의 스위치로 밝은 모드와 어두운 모드를 전환합니다. 기본값은 기기의 화면 설정입니다. 수동 선택은 같은 브라우저의 홈페이지와 앨범 페이지에 공통으로 저장됩니다. 기기와 같은 모드로 전환하거나 페이지가 열린 상태에서 기기 설정을 바꾸면 다시 자동으로 전환됩니다.

연구 주제, 발표, 수상 이력 각각에서 `data-extra`가 붙은 항목은 All에서만 표시됩니다. 속성을 지우면 Selected에도 표시됩니다. 발표와 수상 이력의 All 옆 숫자는 전체 목록에서 자동으로 계산합니다.

학회 발표의 Selected에는 2026년 KIOST–GFDL 구두 발표와 PAMS 포스터가 보입니다. 각 항목은 날짜, 발표 형식, 제목, 저자, 학회명과 장소 순서입니다.

프로필 사진은 `assets/suna-cho.webp`에 440×440 크기로 저장합니다. 사진을 바꿀 때는 촬영 정보를 제거한 웹용 사본만 올리고 `index.html`의 대체 텍스트를 수정합니다. 프로필의 우클릭 메뉴와 드래그를 제한해도 화면 캡처나 이미지 파일에 대한 직접 접근은 가능합니다.

음반은 `albums.html`에서 순서대로 배치합니다. 음반을 추가하려면 `<li>` 한 개를 복사하고 아래 항목을 바꿉니다.

- `href`에 Spotify 앨범 주소를 넣고 `assets/covers/`에 표지를 저장한 뒤 `img`의 경로와 크기를 맞춥니다.
- `strong`에는 음반 제목을, `.performers`에는 연주자와 악단을 적습니다.
- `data-mark`, `data-byline`, `data-imprint`는 CD에 인쇄할 작곡가, 대표 연주자, 레이블입니다. `data-tint`와 `data-ink`는 각각 바탕색과 글자색입니다. 여섯 자리 HEX 색상 코드를 사용합니다.

마우스를 올리거나 키보드 포커스를 이동하면 디스크가 나옵니다. 클릭 또는 Enter로 해당 Spotify 앨범을 엽니다. 터치 화면에서는 한 번 눌러 CD를 보고 한 번 더 눌러 이동합니다. 동작 줄이기 설정이 켜져 있으면 회전을 생략합니다.

## 출처

- [Jon Barron 개인 홈페이지 템플릿](https://github.com/jonbarron/jonbarron.github.io)을 참고했습니다.
- 프로필 사진은 Suna Cho가 제공한 졸업사진입니다. 소속은 [함부르크대 연구실](https://www.ifm.uni-hamburg.de/en/workareas/climatemodelling.html), [MPI-M](https://mpimet.mpg.de/mitarbeiterinnen/suna-cho), [IMPRS-ESM](https://mpimet.mpg.de/en/career/imprs-esm)에서 확인할 수 있습니다.
- 첫 번째 연구 사진은 [NASA, Oceans Melting Greenland](https://science.nasa.gov/mission/omg/about/), 두 번째는 [Norman Kuring, NASA Goddard Space Flight Center](https://science.nasa.gov/blogs/earth-expeditions/2021/05/28/the-hunt-for-the-right-eddy/)의 자료입니다. 북태평양 항목의 이미지는 설명용 삽화입니다.
- 소개문과 연구 주제에서 [ICON-XPP](https://www.nat-esm.de/services/models/icon-xpp) 모델 설명을 연결했습니다.
- 논문 그림은 [Lee et al. (2025), Frontiers in Marine Science, 12, 1648295](https://doi.org/10.3389/fmars.2025.1648295)의 [Figure 1](https://www.frontiersin.org/files/Articles/1648295/xml-images/fmars-12-1648295-g001.webp)입니다. © 2025 Lee, Na, Park, Park and Cho. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). 목록에는 패널 B를 표시합니다. 그림을 누르면 전체 그림을 볼 수 있습니다.
- 음반 표지는 각 항목에 연결된 Spotify 발매판의 원본입니다. 표지의 권리는 해당 권리자에게 있습니다. 회전하는 CD는 표지와 어울리도록 그린 그래픽입니다. 음원은 포함되어 있지 않습니다.
