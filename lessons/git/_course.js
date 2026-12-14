// Курс «Git и GitHub» — план уроков (заказчик, 11.12.2026: «окей, берём этот список тем» — после двух разборов списка
// со стороны методиста и программиста).
// Место в дорожной карте заказчика (17.11.2026): HTML → CSS → ИИ → Bootstrap → Tilda → Blockly → JavaScript → Git/GitHub → React.
//
// 15 тем (с 13.12.2026; было 14): 7 уроков по две части и финальный проект (урок 8, одна тема) — как деление HTML, CSS, Bootstrap и JS: файлы lessons/git/<NN>q1-<slug>.jsx и
// <NN>q2-<slug>.jsx, тема — 8–10 экранов. Только то, чем пользуются каждый день; не входят: rebase, cherry-pick,
// reset --hard, stash (ошибку «не могу сменить ветку» разобрать одной фразой), revert, commit --amend, теги, fork, Issues.
// .gitignore — в курсе React (node_modules), здесь не нужен.
// Решения по содержанию (разбор 11.12.2026):
// - Git невидим — его делают видимым: граф коммитов меняется сразу после команды (как «Память» в JS), рядом с
//   терминалом — дерево папок с текущим местом, у GitHub — две папки «Компьютер» и «GitHub», push и pull — стрелками;
// - сначала предсказание («что станет с графом?»), потом запуск; один сюжет — свой сайт ученика, а не file.txt;
// - терминал — VS Code с Git Bash (в PowerShell часть команд выглядит иначе); ветка main задаётся при настройке;
// - вход на GitHub — через VS Code (одинаково на Windows и Mac; push по паролю не работает с 2021 года);
// - git checkout — старое имя одной фразой, как имена версии 5 в Bootstrap; конфликт — один простой случай
//   (двое поменяли одну строку заголовка), «This branch has conflicts» в PR — одной фразой со ссылкой на тему 9.
// Открыто: ученики младше 13 лет на темах 10–13 (GitHub пускает с 13) — симулятор, аккаунт родителя/учителя или
// пометка «с 13 лет». Практики и тесты — не решены. Урок делают методист и редактор узбекского вместе (шаг «В0»).

export default {
  title: 'Git и GitHub',
  subtitle: 'Версии сайта и сайт в интернете',
  short: 'Git',
  color: '#F05032',
  order: 8,
  tests: true,      // 13.12.2026: 5 тестов к каждой теме 1–14 (tools/webtest/git/tNN.jsx); финальному уроку — нет
  lessons: [
    { n: 1, slug: 'zachem-git', title: 'Зачем Git и терминал', topics: ['зачем Git', 'машина времени', 'терминал', 'cd', 'ls'], testParts: true,
      parts: [
        { k: 1, title: 'Зачем Git: машина времени для сайта', topics: ['потерянная версия сайта', 'граф коммитов', 'Git и GitHub'] },
        { k: 2, title: 'Терминал: папки, cd и ls', topics: ['терминал VS Code', 'папки и путь', 'cd', 'ls'] },
      ] },
    { n: 2, slug: 'pervyj-kommit', title: 'Первый репозиторий и первый коммит', topics: ['git config', 'git init', 'git status', 'git add', 'git commit'], testParts: true,
      parts: [
        { k: 1, title: 'Первый репозиторий: config, init, status', topics: ['git config', 'ветка main', 'git init', 'git status'] },
        { k: 2, title: 'Сохраняем версию: add и commit', topics: ['git add', 'git commit', 'подготовка перед коммитом', 'сообщение коммита'] },
      ] },
    { n: 3, slug: 'istoriya', title: 'История и возврат', topics: ['git log', 'git diff', 'git restore'], testParts: true,
      parts: [
        { k: 1, title: 'История: log и diff', topics: ['git log --oneline', 'git diff'] },
        { k: 2, title: 'Спасаем испорченный файл: restore', topics: ['git restore'] },
      ] },
    { n: 4, slug: 'vetki', title: 'Ветки', topics: ['git switch', 'git merge'], testParts: true,
      parts: [
        { k: 1, title: 'Ветки: switch -c и switch main', topics: ['git switch -c', 'git switch main', 'git checkout — старое имя'] },
        { k: 2, title: 'Сливаем ветки: merge', topics: ['git merge', 'git branch -d'] },
      ] },
    { n: 5, slug: 'konflikt-i-github', title: 'Конфликт и GitHub', topics: ['конфликт', 'GitHub', 'remote', 'push'], testParts: true,
      parts: [
        { k: 1, title: 'Конфликт: прочитать и решить', topics: ['откуда конфликт', '<<<<<<< ======= >>>>>>>', 'решить и закоммитить'] },
        { k: 2, title: 'GitHub: репозиторий, вход и push', topics: ['регистрация на GitHub', 'знакомство с GitHub', 'репозиторий на GitHub', 'git remote add', 'git push -u', 'вход через Git Credential Manager'] },
      ] },
    { n: 6, slug: 'pages-i-pull', title: 'Сайт в интернете и работа с двух мест', topics: ['GitHub Pages', 'git clone', 'git pull'], testParts: true,
      parts: [
        { k: 1, title: 'GitHub Pages: сайт по ссылке', topics: ['GitHub Pages', 'index.html в корне', 'регистр букв в именах файлов', 'обновить сайт'] },
        { k: 2, title: 'clone и pull: дома и в школе', topics: ['git clone', 'git pull', 'push отклонён — сначала pull'] },
      ] },
    { n: 7, slug: 'pull-request', title: 'Pull Request и Vercel', topics: ['Pull Request', 'Vercel'], testParts: true,
      parts: [
        { k: 1, title: 'Pull Request: ветка на GitHub и слияние', topics: ['git push -u origin <ветка>', 'Pull Request', 'merge на GitHub', 'git pull после слияния'] },
        { k: 2, title: 'Vercel: сайт из GitHub одним нажатием', topics: ['вход в Vercel через GitHub', 'Import и Deploy', 'push — сайт обновляется сам', 'Preview у ветки и Pull Request'] },
      ] },
    // 13.12.2026, заказчик: «есть ли где-то как деплоить в версел? …» → «да, делай между PR и финалом» — финал стал темой 15
    { n: 8, slug: 'final-proekt', title: 'Финальный проект: портфолио на GitHub Pages', topics: ['повторение всего курса', 'ветка, PR и Pages'], final: true },
  ],
};
