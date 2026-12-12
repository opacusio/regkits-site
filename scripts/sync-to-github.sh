#!/usr/bin/env bash
# sync-to-github.sh — восстановление репозитория после перезапуска песочницы
# и отправка изменений на github.com/opacusio/regkits-site (приватный).
#
# Когда песочница перезапускается, вложенный .git может пропасть, а запущенные
# процессы — умереть. Этот скрипт приводит всё в рабочее состояние:
#   1. Берёт токен GitHub: env GITHUB_TOKEN -> файл /home/z/my-project/.github-token
#      -> второй аргумент. Токен не светится в командной строке и не попадает
#      в git-конфиг (храните файл с правами 600, вне репозитория).
#   2. Если .git пропал — делает git init и подшивает удалённую историю,
#      рабочие файлы не трогает.
#   3. Коммитит локальные изменения и сливает их с удалённым main
#      (при конфликтах приоритет у локальной версии — она новее).
#   4. Пушит main на GitHub.
#   5. Пересобирает сайт (npm run build) и обновляет zip для Cloudflare Pages.
#
# Запуск:
#   bash scripts/sync-to-github.sh                     # пересборка + пуш
#   bash scripts/sync-to-github.sh "текст коммита"     # своё сообщение коммита
#   bash scripts/sync-to-github.sh --no-build          # только git, без сборки
# Токен (опционально, если нет файла/env): второй позиционный аргумент.
set -euo pipefail

REPO_URL="https://github.com/opacusio/regkits-site.git"
TOKEN_FILE="/home/z/my-project/.github-token"
ZIP="/home/z/my-project/download/regkits-site-upload.zip"
GIT_USER="RegKit"
GIT_EMAIL="hello@regkits.com"

MSG=""; BUILD=1; TOKEN_ARG=""
for a in "$@"; do
  case "$a" in
    --no-build) BUILD=0 ;;
    *) if [ -z "$MSG" ]; then MSG="$a"; elif [ -z "$TOKEN_ARG" ]; then TOKEN_ARG="$a"; fi ;;
  esac
done

# 1. Токен: env -> файл -> аргумент
if [ -z "${GITHUB_TOKEN:-}" ] && [ -n "$TOKEN_ARG" ]; then
  export GITHUB_TOKEN="$TOKEN_ARG"
fi
if [ -z "${GITHUB_TOKEN:-}" ] && [ -f "$TOKEN_FILE" ]; then
  export GITHUB_TOKEN="$(cat "$TOKEN_FILE")"
fi
if [ -z "${GITHUB_TOKEN:-}" ]; then
  echo "ОШИБКА: не найден токен GitHub." >&2
  echo "  Положите его в файл $TOKEN_FILE (chmod 600)" >&2
  echo "  или выполните: export GITHUB_TOKEN=ghp_..." >&2
  exit 1
fi
export GIT_TERMINAL_PROMPT=0
# credential.helper читает токен из окружения — в argv и в .git/config он не попадает
AUTH=(-c credential.helper='!f() { printf "username=opacusio\npassword=%s\n" "$GITHUB_TOKEN"; }; f')

cd "$(dirname "$(readlink -f "$0")")/.."

# 2. Репозиторий: пересоздать .git, если он пропал после перезапуска
if [ ! -d .git ]; then
  echo "[sync] .git не найден — инициализирую заново (рабочие файлы остаются на месте)"
  git init -q -b main
fi
git remote get-url origin >/dev/null 2>&1 || git remote add origin "$REPO_URL"

# 3. Получить origin/main и поставить ветку в правильное место
echo "[sync] получаю origin/main…"
FETCHED=0
if git "${AUTH[@]}" fetch -q origin main; then
  FETCHED=1
else
  echo "[sync] origin/main недоступен (возможно, репозиторий ещё пуст) — будет первый пуш"
fi

if [ "$FETCHED" = 1 ]; then
  if ! git rev-parse -q --verify HEAD >/dev/null; then
    # .git пересоздан с нуля: ставим ветку на удалённый main, файлы не трогаем
    echo "[sync] локальной истории нет — ставлю ветку на origin/main (файлы остаются на месте)"
    git update-ref HEAD "$(git rev-parse FETCH_HEAD)"
    git reset -q --mixed HEAD
  elif ! git merge-base HEAD FETCH_HEAD >/dev/null 2>&1; then
    # локальная история не связана с удалённой (обрыв посреди прошлого sync):
    # merge здесь невозможен — выравниваем ветку по origin/main, файлы остаются
    echo "[sync] история не связана с origin/main — выравниваю ветку (файлы остаются на месте)"
    git update-ref HEAD "$(git rev-parse FETCH_HEAD)"
    git reset -q --mixed HEAD
  fi
fi

# 4. Коммит локальных изменений (после выравнивания в индексе только реальные отличия)
git add -A
if ! git diff --cached --quiet; then
  MSG="${MSG:-sync: $(date '+%Y-%m-%d %H:%M')}"
  git -c user.name="$GIT_USER" -c user.email="$GIT_EMAIL" commit -q -m "$MSG"
  echo "[sync] коммит: $(git log --oneline -1)"
else
  echo "[sync] локальных изменений нет"
fi

# 5. Если ветка разошлась с удалённой (общая история) — слияние, приоритет у локальных файлов
if [ "$FETCHED" = 1 ] && git rev-parse -q --verify HEAD >/dev/null; then
  if ! git merge-base --is-ancestor FETCH_HEAD HEAD 2>/dev/null; then
    echo "[sync] сливаю удалённый main (при конфликтах приоритет у локальных файлов)"
    git merge -X ours FETCH_HEAD -m "Merge remote main (sync)"
  fi
fi

echo "[sync] отправляю main…"
git "${AUTH[@]}" push -q origin main
echo "[sync] отправлено: $(git log --oneline -1)"

# 6. Пересборка сайта и обновление zip для Cloudflare Pages
if [ "$BUILD" = 1 ]; then
  echo "[sync] сборка сайта…"
  if [ ! -d node_modules ]; then
    echo "[sync] node_modules нет — npm ci…"
    npm ci --no-audit --no-fund || npm install --no-audit --no-fund
  fi
  npm run build
  [ -f out/index.html ] || { echo "ОШИБКА: в out/ нет index.html — сборка не удалась" >&2; exit 1; }
  rm -f "$ZIP"; mkdir -p "$(dirname "$ZIP")"
  (cd out && zip -qr "$ZIP" .)
  echo "[sync] zip обновлён: $ZIP ($(du -h "$ZIP" | cut -f1))"
fi
echo "[sync] готово."
