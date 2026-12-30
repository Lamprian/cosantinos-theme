# Cosantinos Theme documentation

**Author** A.Lamprianidis

## 1. Run the theme

Open `index.html` directly after extracting the archive. To test under HTTP, run the following command from the directory containing `index.html` if Python is installed.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:8000/) and stop the server with Ctrl+C when finished.

## 2. Find the file to edit

| File or directory | Purpose |
| --- | --- |
| `index.html` | Page metadata, navigation, section content, gallery, form and dedication |
| `assets/css/main.css` | Typography, colors, layout, backgrounds and footer |
| `assets/css/interface.css` | Mobile menu, keyboard focus, lightbox and motion preferences |
| `assets/js/main.js` | Menu, visibility transitions, image viewer and contact behavior |
| `assets/sass/` | Optional SCSS entry points and partials |
| `assets/webfonts/` | Local variable font and its license |
| `assets/icons/favicon.svg` | Browser tab icon |
| `images/` | Section backgrounds, thumbnails and full images |

## 3. Edit the page

Update the title, description, Open Graph title and description in the document head. Replace the header and introductory text. Keep the creator metadata if you only change the portfolio content.

Each navigation link points to a unique section ID. For example, `href="#work"` opens the section with `id="work"`. Change the visible label freely. When changing an ID, update every incoming link and any matching CSS or JavaScript selector.

| Section | ID | Background |
| --- | --- | --- |
| Introduction | `intro` | `images/intro.webp` |
| What I Do | `one` | `images/one.webp` |
| Who I Am | `two` | `images/two.webp` |
| My Work | `work` | Solid color |
| Contact | `contact` | Solid color |

For a Greek site, change the document language to `<html lang="el">`. Translate the menu, accessible labels, image descriptions, form status text and the messages in `assets/js/main.js`. Save all edited text as UTF-8.

## 4. Replace images

Keep the existing filenames to swap backgrounds without editing CSS. If the first background moves, change both the preload link in `index.html` and the `#intro` rule in `main.css`. Check the crop on narrow screens because the backgrounds use `cover`.

For each new gallery entry, put the thumbnail in `images/thumbs/` and its full image in `images/fulls/`. Add an article inside `.gallery`. The following example assumes both files exist.

```html
<article class="from-left">
    <a href="images/fulls/07.webp" class="image fit">
        <img src="images/thumbs/07.webp"
             alt="Mountain ridge at sunrise"
             width="440" height="276"
             loading="lazy" decoding="async" />
    </a>
</article>
```

Use the thumbnail's actual dimensions. Its alt text also appears in the viewer. Alternate `from-left` and `from-right` for the desktop entrance effect. The viewer counts the links automatically.

Use Left and Right to browse, Escape to close, or swipe horizontally on the image. Without native dialog support, each link opens the original image directly.

## 5. Configure contact delivery

The default form sends nothing. Select one method and test it before publishing.

### Open an email draft

Replace the existing opening form tag with the example below, using your own public address.

```html
<form method="post" data-recipient="hello@example.com">
```

The visitor reviews the draft and sends it through their email application. The address appears in the HTML. This option depends on the visitor having a configured email client.

### Submit to a server

Point the form at your own working HTTPS endpoint.

```html
<form method="post" action="https://example.com/contact">
```

A configured action takes precedence over the email draft. The endpoint receives `name`, `email` and `message`. Supply server-side validation, abuse protection and a success or error response. Keep credentials on the server. No endpoint or mail service is bundled.

To omit contact entirely, remove the contact section and its navigation link. The JavaScript skips initialization when the form is absent.

## 6. Customize styles

For direct CSS edits, use the two files in `assets/css/`. The footer text is inside `.dedication` in `index.html`. The small red heart is an inline SVG with its fill set by `.heart` in `main.css`. The heart is decorative so assistive technology reads the dedication once.

### Footer links

The six social icons appear on the left, with the dedication on the right. At widths of 1000px or less, the icons sit above the dedication. In the footer of `index.html`, replace each `href="#"` with the full URL of the corresponding social profile. Remove the entire `<li>` for any profile you do not use. The icons are stored locally in `assets/icons/` and retain their [license](assets/icons/LICENSE.txt).

### Optional SCSS build

If you prefer SCSS, work in `assets/sass/` and compile with Dart Sass from the folder containing `index.html`.

```sh
sass --no-source-map assets/sass:assets/css
```

Compiling replaces the CSS files. Move direct CSS changes into the SCSS sources before recompiling. The mobile menu breakpoint is 736px. If you change it, keep the media queries in the stylesheets and the matching JavaScript queries in sync.

## 7. Check the finished site

- Test mobile navigation, desktop links and the fixed header.
- Open the gallery, step from the first image to the last and close it with Escape.
- Check keyboard focus, zoom and reduced-motion behavior.
- Confirm that every image loads from the published path, including case-sensitive filenames.
- Verify contact delivery with your chosen service before inviting visitors to use it.

Made with love for Konstantinos ❤️
