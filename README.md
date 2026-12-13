# 🍿 Popcorn Time

**Popcorn Time** is a website for movies and series where users can explore movies, check ratings, and read reviews.

This project is developed as part of **Web Technologies 2 (Back-End)** at Astana IT University.

## Screenshots

### Home Page

<img width="100%" alt="Home Page" src="https://github.com/user-attachments/assets/9099098f-83f7-4cb9-a48a-aac74495cd7a">

<img width="100%" alt="Home Page - Additional View" src="https://github.com/user-attachments/assets/ea474d07-eebe-422b-92b2-903c37a8bb20">

<img width="100%" alt="Home Page - Features" src="https://github.com/user-attachments/assets/855bd344-1fe8-4002-9f77-ae5c93c8150d">

### About Page

<img width="100%" alt="About Page" src="https://github.com/user-attachments/assets/56e6bce7-7ecd-4612-b714-faf551ab9279">

### Contact Page

<img width="100%" alt="Contact Page" src="https://github.com/user-attachments/assets/c58fb53e-e02f-44cc-9f37-9e21327a54f1">

### 404 Page

<img width="100%" alt="404 Page" src="https://github.com/user-attachments/assets/21290b5a-434f-4230-bd6b-d811f7899f30">

## Team

| Name | Group |
|---|---|
| Kapessova Danayim | IT-2513 |
| Muktar Aikorkem | IT-2513 |

##  Technologies

- HTML5
- CSS3
- JavaScript
- Node.js
- Built-in modules: `http`, `fs`, `path`

No Express or external Node.js frameworks are used.

##  Project Structure

```text
popcorn-time/
├── public/
│   └── style.css
├── views/
│   ├── index.html
│   ├── about.html
│   ├── contact.html
│   └── 404.html
├── screenshots/
│   ├── home.png
│   ├── about.png
│   ├── contact.png
│   ├── 404.png
│   └── popcorn-logo.png
├── server.js
├── package.json
└── README.md
```

##  Installation and Setup

**Requirements:** Node.js (LTS version).

1. Clone the repository:

   ```bash
   git clone https://github.com/Aikorkem07/web2.git
   ```

2. Open the project folder:

   ```bash
   cd web2
   ```

3. Start the server:

   ```bash
   node server.js
   ```

4. Open the website:

   ```text
   http://localhost:3000
   ```

Press `Ctrl + C` to stop the server.

##  Available Routes

| Route | Description |
|---|---|
| `/` | Home page |
| `/about` | About the project and team |
| `/contact` | Team contact information |
| Any unknown route | Custom 404 page |

## Server Features

- HTTP server using Node.js.
- Multiple routes and HTTP status codes.
- HTML and CSS files served using `fs`.
- File paths managed using `path`.
- Custom 404 page.
- Request logging (method and URL).

## AI Tools

We used ChatGPT and Claude for code explanations, HTML/CSS improvements, and creating the SVG popcorn logo.

All code was reviewed and tested by the team.

### AI-generated Popcorn Logo

<img width="802" alt="AI-generated popcorn logo" src="https://github.com/user-attachments/assets/8cc438f5-8784-49e2-916f-5e6f6fe763d4">

<img width="322" alt="Popcorn logo implementation" src="https://github.com/user-attachments/assets/c26242d8-238b-484c-8542-7682b91aaf08">

---

**Popcorn Time © 2026**  
Web Technologies 2 — Astana IT University

[GitHub Repository](https://github.com/Aikorkem07/web2)
