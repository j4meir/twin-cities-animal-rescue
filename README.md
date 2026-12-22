# Twin Cities Animal Rescue

A four-page website for Twin Cities Animal Rescue, a nonprofit that finds homes for dogs, cats, and small animals in the Minneapolis and Saint Paul area.

Created this site for Client C. It is built with HTML, one external CSS file, and one external JavaScript file.

**Live site:** https://j4meir.github.io/twin-cities-animal-rescue/

![A smiling volunteer using a wheelchair walks a happy Bernese mountain dog down a sunny park path.](rescue-feature-large_c.png)

## Pages

| File | Page | What it covers |
| --- | --- | --- |
| [`index.html`](index.html) | Home | Mission, impact numbers, director's video message, and ways to help |
| [`services.html`](services.html) | Adopt, Foster, and Volunteer | Adoption steps and fees, foster program, and volunteer roles |
| [`about.html`](about.html) | About Our Rescue | History, pet spotlight, core values, and community partners |
| [`contact.html`](contact.html) | Contact and Get Involved | Volunteer and foster interest form, service area, and office hours |

## View the site

**On your computer:** download or clone the repository, then open `index.html` in a browser.

**In GitHub Codespaces:** run this command in the terminal, then open port 8000 from the Ports tab.

```bash
python3 -m http.server 8000
```

Keep all the files in the same folder. The pages link to each other and to the images and video by file name.

## HTML features

- Semantic structure with `header`, `nav`, `main`, `section`, `article`, and `footer`
- A `picture` element that shows a wider image on screens at least 800 pixels wide
- A video with playback controls and a text fallback
- A form with labels, grouped fields, and built-in browser validation
- Alt text on every image, and navigation that marks the current page
- Page descriptions and link preview tags

## JavaScript features

All interactive code is in [`script.js`](script.js).

- **Adoption fee estimator** on `services.html`: visitors pick a pet and a number to see a fee range, then carry that choice to the contact form
- **Form messages** on `contact.html`: each problem is explained in words next to its field
- **Saved answers:** `localStorage` keeps the last fee estimate and unfinished form answers. Name, email, phone, and ZIP code are never saved, and the rest is cleared when the form is submitted

The pages still work with JavaScript turned off.

## Design

All four pages share [`styles.css`](styles.css).

| Color | Hex | Used for |
| --- | --- | --- |
| Plum | `#16060B` | Text, tagline strip, and footer |
| Raspberry | `#D01F4C` | Page title bands, card borders, and link underlines |
| Mint | `#26DAAC` | Buttons, current page, and section bands, matching the logo |
| Blush | `#FFF0F1` | Page and card backgrounds, and text on dark colors |

- **Fonts:** Shrikhand for headings and Source Sans 3 for body text
- **Layout:** mobile-first Flexbox, with media queries at 640 pixels (40rem) and 960 pixels (60rem)

## Media

| File | Used for |
| --- | --- |
| `rescue-logo_c.png` | Logo and browser tab icon |
| `rescue-feature-large_c.png` | Home page image on wide screens, and link previews |
| `rescue-feature-small_c.png` | Home page image on small screens |
| `rescue-message_c.mp4` | Director's video message |
| `rescue-pet_c.png` | Butterscotch the guinea pig, on the services page |
| `rescue-volunteer_c.png` | Volunteer photo, on the services page |
| `rescue-pet-spotlight_c.png` | Maple the tabby, on the about page |
| `holiday-lights.svg` | String lights in the home page Christmas banner |
| `holiday-snow.svg` | Snow in the home page Christmas banner |

## Notes

- This is a project. The contact details, pets, partners, and statistics are sampled.
- The form checks what visitors enter, but it isn't connected to a server, so submissions aren't delivered to anyone. A completed form shows a thank-you message on the page.
