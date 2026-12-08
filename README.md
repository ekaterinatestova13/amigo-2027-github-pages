# AMIGO / От трендов к человеку

Статический лендинг для GitHub Pages. Для публикации достаточно файлов из архива.

1. Распакуйте архив и загрузите его содержимое в корень репозитория в ветке `main`. Файл `index.html` должен лежать рядом с `style.css`, `app.js`, папкой `assets` и файлом `.nojekyll`.
2. В репозитории откройте **Settings → Pages**. В разделе **Build and deployment** выберите **Deploy from a branch**, затем `main` и `/ (root)`. Нажмите **Save**.
3. Откройте опубликованный адрес через **Settings → Pages → Visit site**.

Все пути к ресурсам относительные, поэтому сайт можно разместить по адресу вида `https://<имя>.github.io/<репозиторий>/`.

[Инструкция GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Шрифт

Сайт использует Geometria, если она установлена у посетителя. В комплект входит резервный Manrope с лицензией SIL OFL в `assets/Manrope-OFL.txt`. Браузер загружает его из репозитория.

Для отображения Geometria у всех посетителей подключите файлы WOFF2 с веб-лицензией Brownfox. Поместите Regular, Bold и ExtraBold в `assets/` и в первых трёх правилах `@font-face` в `style.css` добавьте к соответствующему списку `src` источники вида `url("assets/Geometria-Regular.woff2") format("woff2")`. Чтобы браузер в первую очередь использовал веб-версию, укажите её перед `local(...)`.

[Веб-лицензия Brownfox](https://brownfox.org/licenses)
