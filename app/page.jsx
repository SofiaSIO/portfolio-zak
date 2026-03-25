"use client";

import { useState } from "react";
import "./style.css";

const apps = {
  accueil: {
  icon: "🏠",
  label: "Accueil",
  title: "Bienvenue sur le portfolio de Zakaria Ziani",
  subtitle: "Étudiant en BTS SIO option SLAM",
  content: (
    <section className="window-section">
      <p>
        Je suis actuellement étudiant en BTS SIO (Services Informatiques aux
        Organisations), option SLAM (Solutions Logicielles et Applications
        Métiers).
      </p>

      <p>
        Ce portfolio a été réalisé dans le cadre de l’épreuve E5. Il présente
        mon parcours scolaire et professionnel, le projet développé
        ainsi que les compétences que j’ai pu acquérir durant ma formation.
      </p>

      <p>
        Vous pouvez naviguer entre les différentes rubriques via le menu afin de
        découvrir plus en détail mon travail et mon évolution dans le domaine du
        développement informatique.
      </p>
    </section>
  ),
},

  parcours: {
    icon: "🎓",
    label: "Parcours",
    title: "Parcours scolaire",
    subtitle: "Formation et orientation",
    content: (
      <>
        <section className="window-section">
          <h3>BTS SIO - Option SLAM</h3>
          <p className="tag-line">2024 - 2026</p>
          <p>
            Je suis actuellement en BTS SIO option SLAM. Cette formation est
            orientée vers le développement d’applications, la programmation, la
            maintenance logicielle et l’exploitation des données.
          </p>
          <p>
            Elle me permet d’acquérir une méthode de travail, une logique
            technique ainsi qu’une meilleure compréhension du cycle de vie d’une
            application, depuis l’analyse du besoin jusqu’aux tests et à la
            maintenance.
          </p>
        </section>

        <section className="window-section">
          <h3>Baccalauréat technologique STMG - option SIG</h3>
          <p className="tag-line">Avant le BTS</p>
          <p>
            Avant d’intégrer le BTS SIO, j’ai obtenu un baccalauréat
            technologique STMG, option SIG (Systèmes d’Information de Gestion).
          </p>
          <p>
            Cette formation m’a permis de découvrir le rôle des systèmes
            d’information dans les organisations ainsi que l’importance de la
            gestion et de la structuration des données dans un environnement
            numérique.
          </p>
        </section>
      </>
    ),
  },

  projets: {
    icon: "📂",
    label: "Projets",
    title: "Projet principal réalisé en stage",
    subtitle: "MBN Services • Application web interne",
    content: (
      <>
        <section className="window-section">
          <h3>Contexte professionnel</h3>
          <p>
            Mon stage s’est déroulé au sein de l’entreprise MBN Services,
            spécialisée dans les services informatiques. L’entreprise intervient
            notamment dans le développement, la maintenance d’applications et
            l’assistance technique.
          </p>
          <p>
            J’ai été intégré à l’équipe informatique afin de participer à des
            tâches simples mais concrètes autour d’une application web interne
            utilisée dans l’entreprise.
          </p>
        </section>

        <section className="window-section">
          <h3>Présentation de l’application</h3>
          <p>
            Durant mon stage, j’ai travaillé sur une application web interne nommée "MBN SecureApp". Cette application était
            utilisée pour centraliser, consulter, modifier et organiser
            différentes données nécessaires au fonctionnement quotidien.
          </p>
          <p>
            Cette application comportait plusieurs pages et plusieurs
            fonctionnalités. Elle permettait de manipuler des informations
            métier et constituait un support concret pour intervenir sur la
            lecture du code, la correction d’anomalies, les tests et la
            vérification de la cohérence des données.
          </p>
        </section>

        <section className="cards-grid">
          <article className="info-card">
            <h4>Analyse du code existant</h4>
            <p>
              Avant chaque intervention, j’ai dû lire et comprendre certaines
              parties du code déjà en place afin d’identifier la logique de
              fonctionnement de la fonctionnalité concernée.
            </p>
          </article>

          <article className="info-card">
            <h4>Développement de modifications simples</h4>
            <p>
              J’ai participé à des tâches simples de développement visant à
              ajuster certains comportements et à faire évoluer légèrement
              certaines fonctionnalités déjà présentes.
            </p>
          </article>

          <article className="info-card">
            <h4>Maintenance applicative</h4>
            <p>
              J’ai été amené à intervenir sur des anomalies liées à l’affichage,
              à la logique métier ou à la gestion des données, puis à vérifier
              que les corrections apportées permettaient un retour à un
              fonctionnement normal.
            </p>
          </article>

          <article className="info-card">
            <h4>Vérification des données</h4>
            <p>
              J’ai participé au contrôle de certaines données manipulées par
              l’application afin de vérifier leur cohérence et de limiter les
              comportements inattendus.
            </p>
          </article>

          <article className="info-card">
            <h4>Tests fonctionnels</h4>
            <p>
              Après modification, j’ai réalisé des tests afin de vérifier que
              les fonctionnalités continuaient à fonctionner correctement et
              qu’aucune régression n’apparaissait.
            </p>
          </article>

          <article className="info-card">
            <h4>Documentation</h4>
            <p>
              J’ai également participé à la rédaction d’une documentation simple
              visant à expliquer certaines fonctionnalités ou certains
              comportements attendus.
            </p>
          </article>
        </section>
      </>
    ),
  },

  competences: {
  icon: "🧠",
  label: "Compétences",
  title: "Compétences techniques",
  subtitle: "Synthèse des compétences acquises",
  content: (
    <>
      <section className="cards-grid">
        <article className="info-card">
          <h4>Frontend</h4>
          <ul className="content-list">
            <li>HTML / CSS</li>
            <li>JavaScript</li>
            <li>React</li>
          </ul>
          <p>
            Création d’interfaces dynamiques et structurées, avec une
            attention particulière portée à l’expérience utilisateur.
          </p>
        </article>

        <article className="info-card">
          <h4>Backend</h4>
          <ul className="content-list">
            <li>PHP</li>
          </ul>
          <p>
            Développement de fonctionnalités côté serveur et gestion de la
            logique métier.
          </p>
        </article>

        <article className="info-card">
          <h4>Base de données</h4>
          <ul className="content-list">
            <li>MySQL</li>
            <li>MariaDB</li>
            <li>SQL</li>
          </ul>
          <p>
            Conception et exploitation de bases de données, création de
            requêtes pour filtrer et organiser les données.
          </p>
        </article>

        <article className="info-card">
          <h4>Outils</h4>
          <ul className="content-list">
            <li>Github</li>
            <li>VS Code</li>
          </ul>
          <p>
            Utilisation d’outils de développement pour organiser le travail,
            suivre les modifications et collaborer sur un projet.
          </p>
        </article>
      </section>

      <section className="window-section">
  <h3>Tableau de synthèse E5</h3>
  <p>
    Ce tableau présente les compétences mobilisées durant ma formation
    et mes expériences en stage, en lien avec les attendus du BTS SIO.
  </p>

  <div style={{ marginTop: "1.5rem" }}>
    <a
      href="/tableau-e5.pdf"
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "inline-block",
        padding: "0.9rem 1.4rem",
        borderRadius: "12px",
        textDecoration: "none",
        fontWeight: 600,
      }}
    >
      Consulter le tableau de synthèse
    </a>
  </div>
</section>
    </>
  ),
},

  veille: {
    icon: "🔐",
    label: "Veille",
    title: "Veille technologique",
    subtitle: "Cybersécurité des applications web",
    content: (
      <>
        <section className="window-section">
          <h3>Introduction</h3>
          <p>
            Dans le cadre de ma formation, j’ai réalisé une veille
            technologique portant sur la cybersécurité des applications web.
          </p>
          <p>
            Ce sujet est important car une application web manipule souvent des
            données sensibles. Une faille de sécurité peut provoquer une fuite
            d’informations, une modification non autorisée des données ou un
            dysfonctionnement du service.
          </p>
        </section>

        <section className="window-section">
          <h3>Pourquoi ce sujet</h3>
          <p>
            J’ai choisi ce thème car il est directement lié au développement
            logiciel. Lorsqu’on développe une application, il ne faut pas
            seulement penser au fonctionnement, mais aussi à la sécurité des
            traitements et à la protection des utilisateurs.
          </p>
        </section>

        <section className="window-section">
          <h3>Notions étudiées</h3>
          <ul className="content-list">
            <li>Injection SQL</li>
            <li>XSS (Cross Site Scripting)</li>
            <li>Validation des entrées utilisateur</li>
            <li>Sécurisation des formulaires</li>
            <li>Protection des données affichées</li>
          </ul>
        </section>

        <section className="window-section">
          <h3>Apports de cette veille</h3>
          <p>
            Cette veille m’a permis de mieux comprendre l’importance de la
            sécurité dans le développement d’applications web. Elle m’aide à
            identifier les principaux risques et à adopter de bonnes pratiques
            lors de la conception d’une solution.
          </p>
          <p>
            Elle complète également les compétences vues pendant ma formation et
            renforce ma compréhension des enjeux liés à la fiabilité des
            applications.
          </p>
        </section>
      </>
    ),
  },

  conclusion: {
    icon: "📘",
    label: "Conclusion",
    title: "Conclusion",
    subtitle: "Bilan",
    content: (
      <section className="window-section">
        <p>
          Cette formation m’a permis de découvrir le monde professionnel, d’appliquer
          mes connaissances et de développer des compétences techniques et
          humaines.
        </p>
        <p>
          elle m’a également permis de mieux comprendre le fonctionnement d’application existante, l’importance des tests, de la maintenance et
          de la qualité des données dans un environnement professionnel.
        </p>
      </section>
    ),
  },
};

export default function Home() {
  const [openApp, setOpenApp] = useState("accueil");
  const currentApp = apps[openApp];

  return (
    <main className="desktop-scene">
      <div className="after-hud-bg">
        <div className="after-grid"></div>

        <div className="big-cable cable-top-left">
          <span className="cable-core"></span>
          <span className="cable-light"></span>
          <span className="cable-end cable-end-a"></span>
          <span className="cable-end cable-end-b"></span>
        </div>

        <div className="big-cable cable-top-right">
          <span className="cable-core"></span>
          <span className="cable-light"></span>
          <span className="cable-end cable-end-a"></span>
          <span className="cable-end cable-end-b"></span>
        </div>

        <div className="big-cable cable-bottom-left">
          <span className="cable-core"></span>
          <span className="cable-light"></span>
          <span className="cable-end cable-end-a"></span>
          <span className="cable-end cable-end-b"></span>
        </div>

        <div className="big-cable cable-bottom-right">
          <span className="cable-core"></span>
          <span className="cable-light"></span>
          <span className="cable-end cable-end-a"></span>
          <span className="cable-end cable-end-b"></span>
        </div>

        <div className="after-node node-1"></div>
        <div className="after-node node-2"></div>
        <div className="after-node node-3"></div>
        <div className="after-node node-4"></div>

        <div className="hud-ring hud-ring-1"></div>
        <div className="hud-ring hud-ring-2"></div>
        <div className="hud-ring hud-ring-3"></div>
      </div>

      <section className="pc-stage">
        <div className="pc-tower">
          <div className="tower-top"></div>
          <div className="tower-slot"></div>
          <div className="tower-power"></div>
          <div className="tower-led tower-led-1"></div>
          <div className="tower-led tower-led-2"></div>
          <div className="tower-ports">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <div className="tower-accent"></div>
        </div>

        <div className="monitor-area">
          <div className="monitor-frame">
            <div className="monitor-screen">
              <div className="screen-reflection"></div>

              <div className="screen-topbar">
                <div className="window-controls">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <div className="screen-title">
                  Portfolio BTS SIO SLAM
                </div>
                <div className="screen-time">E5</div>
              </div>

              <div className="screen-body">
                <aside className="desktop-sidebar">
                  <div className="desktop-sidebar-header">
                    <h2>Applications</h2>
                    <p>Clique sur une rubrique</p>
                  </div>

                  <div className="app-grid">
                    {Object.entries(apps).map(([key, app]) => (
                      <button
                        key={key}
                        type="button"
                        className={`app-icon ${openApp === key ? "active" : ""}`}
                        onClick={() => setOpenApp(key)}
                      >
                        <span className="app-emoji">{app.icon}</span>
                        <span className="app-label">{app.label}</span>
                      </button>
                    ))}
                  </div>
                </aside>

                <section className="desktop-window">
                  <div className="app-window">
                    <div className="app-window-bar">
                      <div className="window-left">
                        <span className="mini-dot"></span>
                        <span className="mini-dot"></span>
                        <span className="mini-dot"></span>
                      </div>
                      <div className="window-center">
                        {currentApp.icon} {currentApp.label}
                      </div>
                      <div className="window-right">Ouvert</div>
                    </div>

                    <div className="app-window-content">
                      <header className="content-header">
                        <p className="content-kicker">{currentApp.label}</p>
                        <h1>{currentApp.title}</h1>
                        <p className="content-subtitle">
                          {currentApp.subtitle}
                        </p>
                      </header>

                      <div className="content-scrollable">
                        {currentApp.content}
                      </div>
                    </div>
                  </div>
                </section>
              </div>

              <div className="taskbar">
                <div className="taskbar-left">
                  <div className="start-button">⊞</div>
                  <div className="task-search">Rechercher</div>
                </div>
                <div className="taskbar-right">
                  <span>Portfolio</span>
                  <span>Local</span>
                </div>
              </div>
            </div>
          </div>

          <div className="monitor-neck"></div>
          <div className="monitor-base"></div>
        </div>
      </section>
    </main>
  );
}