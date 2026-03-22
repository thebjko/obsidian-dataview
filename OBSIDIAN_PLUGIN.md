# Obsidian에서 Dataview 플러그인 쓰기

이 문서는 **이 저장소를 클론해 직접 빌드**할 때의 절차를 정리합니다. 일반 사용자는 Obsidian **커뮤니티 플러그인**에서 “Dataview”만 설치하면 됩니다.

---

## 1. 일반 사용 (소스 빌드 없음)

1. Obsidian에서 **설정 → 커뮤니티 플러그인**으로 이동합니다.
2. “Dataview”를 검색해 설치하고 활성화합니다.

이 경우 이 Git 저장소를 받을 필요는 없습니다.

---

## 2. 개발: `test-vault`로 바로 테스트

소스 수정을 보면서 Obsidian에서 동작을 확인할 때 씁니다.

1. 저장소 루트에서:

   ```bash
   bun install
   bun run dev
   ```

2. `bun run dev`는 Rollup을 watch 모드로 돌리며, 결과물을 **`test-vault/.obsidian/plugins/dataview/`** 에 둡니다 (`main.js`, `manifest.json`, `styles.css` 등).

3. Obsidian에서 **`test-vault` 폴더**를 vault로 엽니다.

4. **설정 → 커뮤니티 플러그인**에서 Dataview를 켭니다. (필요하면 안전 모드를 해제합니다.)

코드를 저장할 때마다 다시 빌드되므로, 플러그인을 다시 수동으로 복사할 필요는 없습니다.

---

## 3. 빌드 결과를 다른 vault에 설치

실제로 쓰는 노트 vault에 이 레포에서 빌드한 플러그인을 넣을 때 씁니다.

1. production 빌드:

   ```bash
   bun run build
   ```

   산출물은 **`build/`** 디렉터리에 생성됩니다.

2. 설치 스크립트로 vault 경로를 지정합니다:

   ```bash
   ./scripts/install-built path/to/your/vault
   ```

   스크립트는 해당 vault의 **`path/to/your/vault/.obsidian/plugins/dataview/`** 아래에 `main.js`, `styles.css` 등을 복사합니다. (`manifest-beta.json`을 `manifest.json` 이름으로 사용합니다.)

3. Obsidian에서 그 vault를 연 뒤 **Dataview** 플러그인을 활성화합니다.

---

## 요약

| 목적 | 할 일 |
|------|--------|
| 그냥 쓰기 | 커뮤니티 플러그인에서 Dataview 설치 |
| 이 저장소 수정하며 테스트 | `bun run dev` → `test-vault` 열기 |
| 빌드본을 특정 vault에 넣기 | `bun run build` → `./scripts/install-built <vault 경로>` |

플러그인 디렉터리 이름은 **`dataview`**이며, 경로는 항상 **`<vault>/.obsidian/plugins/dataview/`** 입니다.
