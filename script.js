* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    scroll-behavior: smooth;
}

body {
    font-family: 'Inter', sans-serif;
    background: #0b1120;
    color: #e5e7eb;
    line-height: 1.7;
}

header {
    background: #111827;
    position: sticky;
    top: 0;
    z-index: 100;
    border-bottom: 1px solid #263247;
}

.navbar {
    max-width: 1150px;
    margin: auto;
    padding: 18px 25px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo {
    color: white;
    font-size: 25px;
    font-weight: 800;
    text-decoration: none;
}

.logo span,
.hero h1 span {
    color: #38bdf8;
}

.nav-links {
    display: flex;
    list-style: none;
    gap: 25px;
}

.nav-links a {
    color: #cbd5e1;
    text-decoration: none;
    font-size: 14px;
    transition: 0.3s;
}

.nav-links a:hover {
    color: #38bdf8;
}

.menu-toggle {
    display: none;
    background: none;
    border: none;
    color: white;
    font-size: 26px;
    cursor: pointer;
}

/* HERO */

.hero {
    min-height: 570px;
    display: flex;
    align-items: center;
    padding: 80px 10%;
    background: linear-gradient(120deg, #0b1120, #142b46);
}

.hero-content {
    max-width: 800px;
}

.welcome {
    color: #38bdf8;
    letter-spacing: 3px;
    font-size: 13px;
    font-weight: 700;
}

.hero h1 {
    font-size: clamp(38px, 6vw, 65px);
    margin: 15px 0;
}

.hero h2 {
    color: #38bdf8;
    font-size: 28px;
    margin-bottom: 20px;
}

.hero-content > p:not(.welcome) {
    color: #aebdd0;
    max-width: 700px;
}

.hero-buttons {
    display: flex;
    gap: 15px;
    margin-top: 30px;
}

.btn {
    display: inline-block;
    padding: 12px 25px;
    border-radius: 7px;
    text-decoration: none;
    font-weight: 600;
    transition: 0.3s;
}

.primary {
    background: #0284c7;
    color: white;
}

.primary:hover {
    background: #0369a1;
    transform: translateY(-3px);
}

.secondary {
    border: 1px solid #38bdf8;
    color: #38bdf8;
}

.secondary:hover {
    background: #38bdf8;
    color: #0b1120;
}

.hero-tech {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 35px;
}

.hero-tech span {
    padding: 6px 13px;
    background: #173b57;
    color: #7dd3fc;
    border-radius: 5px;
    font-size: 13px;
}

/* COMMON SECTIONS */

.section {
    padding: 85px 10%;
}

.section-title {
    text-align: center;
    color: #38bdf8;
    font-size: 32px;
    margin-bottom: 50px;
}

.dark-section {
    background: #111827;
}

/* ABOUT */

.about-content {
    max-width: 1050px;
    margin: auto;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 45px;
}

.about-content h3 {
    color: white;
    margin-bottom: 15px;
    font-size: 24px;
}

.about-content p {
    color: #aebdd0;
    margin-bottom: 15px;
}

.about-card {
    background: #172438;
    border: 1px solid #263d58;
    padding: 30px;
    border-radius: 12px;
}

.about-card p {
    border-bottom: 1px solid #2c3d52;
    padding: 10px 0;
    margin: 0;
}

.about-card strong {
    color: #38bdf8;
}

/* SKILLS */

.skills-grid {
    max-width: 1050px;
    margin: auto;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}

.skill-card {
    background: #1b293d;
    padding: 25px;
    border-radius: 10px;
    border: 1px solid #263d58;
    transition: 0.3s;
}

.skill-card:hover {
    transform: translateY(-6px);
    border-color: #38bdf8;
}

.skill-card h3 {
    color: #38bdf8;
    margin-bottom: 12px;
}

.skill-card p {
    color: #cbd5e1;
}

/* PROJECTS */

.projects-grid {
    max-width: 1100px;
    margin: auto;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 25px;
}

.project-card {
    background: #111c2e;
    padding: 30px;
    border-radius: 12px;
    border: 1px solid #263d58;
    transition: 0.3s;
}

.project-card:hover {
    transform: translateY(-6px);
    border-color: #38bdf8;
}

.project-number {
    color: #38bdf8;
    font-weight: 800;
}

.project-card h3 {
    color: white;
    margin: 12px 0;
}

.project-card p {
    color: #aebdd0;
    margin-bottom: 20px;
}

.tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.tags span {
    background: #173b57;
    color: #7dd3fc;
    padding: 5px 10px;
    border-radius: 5px;
    font-size: 12px;
}

/* EDUCATION */

.education-container {
    max-width: 750px;
    margin: auto;
}

.education-card {
    margin: 20px auto;
    padding: 25px;
    border-left: 4px solid #38bdf8;
    background: #1b293d;
    border-radius: 7px;
}

.education-card span {
    color: #38bdf8;
    font-size: 13px;
    font-weight: 700;
}

.education-card h3 {
    color: white;
    margin: 8px 0;
}

.education-card p {
    color: #aebdd0;
}

/* CONTACT */

.contact-description {
    text-align: center;
    max-width: 650px;
    margin: auto;
    color: #aebdd0;
}

.contact-info {
    text-align: center;
    margin: 35px 0;
}

.contact-info p {
    margin: 12px;
}

.contact-info a {
    color: #38bdf8;
    text-decoration: none;
}

.contact-info a:hover {
    text-decoration: underline;
}

/* FOOTER */

footer {
    background: #080e19;
    text-align: center;
    padding: 30px;
    color: #94a3b8;
    font-size: 13px;
}

footer h3 {
    color: #38bdf8;
    margin-bottom: 8px;
}

/* MOBILE RESPONSIVE */

@media (max-width: 768px) {

    .menu-toggle {
        display: block;
    }

    .nav-links {
        display: none;
        position: absolute;
        top: 70px;
        left: 0;
        width: 100%;
        background: #111827;
        flex-direction: column;
        padding: 25px;
        gap: 18px;
    }

    .nav-links.active {
        display: flex;
    }

    .about-content,
    .skills-grid,
    .projects-grid {
        grid-template-columns: 1fr;
    }

    .hero {
        padding: 70px 7%;
        min-height: 500px;
    }

    .section {
        padding: 65px 7%;
    }

    .hero-buttons {
        flex-wrap: wrap;
    }

    .section-title {
        font-size: 27px;
    }
}
