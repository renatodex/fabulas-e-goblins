import React from 'react'
import clsx from 'clsx'
import Layout from '@theme/Layout'
import Link from '@docusaurus/Link'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import useBaseUrl from '@docusaurus/useBaseUrl'
import { FaInstagram, FaDiscord, FaGithub, FaArrowRight } from 'react-icons/fa'
import styles from './index.module.scss'

const species = [
  {
    name: 'Goblins',
    caption: 'Os grandes exploradores',
    image: 'goblins.webp',
    to: '/docs/3-species/specie-goblins',
    tint: '#d3f8e2',
  },
  {
    name: 'Armadons',
    caption: 'Os habitantes originais do Deserto',
    image: 'armadons.webp',
    to: '/docs/3-species/specie-armadons',
    tint: '#fbe8c6',
  },
  {
    name: 'Metalóides',
    caption: 'A espécie mística criada pela magia',
    image: 'metaloids.webp',
    to: '/docs/3-species/specie-metaloids',
    tint: '#e1f4cc',
  },
  {
    name: 'Razalans',
    caption: 'Os habitantes das ilhas flutuantes',
    image: 'razalans.webp',
    to: '/docs/3-species/specie-razalans',
    tint: '#e2d8ff',
  },
  {
    name: 'Valdaris',
    caption: 'Os habitantes originais de Timéria',
    image: 'valdaris.webp',
    to: '/docs/3-species/specie-valdaris',
    tint: '#cdeef4',
  },
  {
    name: 'Luminins',
    caption: 'Os habitantes das florestas de cristais',
    image: 'luminins.webp',
    to: '/docs/3-species/specie-luminins',
    tint: '#f4dafb',
  },
]

const roles = [
  { name: 'Carregador', to: '/docs/5-roles/roles-adventurer' },
  { name: 'Tanque', to: '/docs/5-roles/roles-tank' },
  { name: 'Atirador', to: '/docs/5-roles/roles-hunter' },
  { name: 'Conjurador', to: '/docs/5-roles/roles-arcanist' },
  { name: 'Suporte', to: '/docs/5-roles/roles-priest' },
  { name: 'Utilitário', to: '/docs/5-roles/roles-fortuner' },
]

const grimos = [
  { name: 'Brasão de Giurad', to: '/docs/4-grimos-and-spells/giurads-crest' },
  { name: 'Jóia de Lunn', to: '/docs/4-grimos-and-spells/lunns-jewel' },
  { name: 'Orbe de Allura', to: '/docs/4-grimos-and-spells/alluras-orb' },
  { name: 'Olho de Kanus', to: '/docs/4-grimos-and-spells/eye-of-kanus' },
  { name: 'Arca de Ravna', to: '/docs/4-grimos-and-spells/ark-of-ravna' },
  { name: 'Tótem de Darian', to: '/docs/4-grimos-and-spells/darians-totem' },
  { name: 'Frasco de Zanari', to: '/docs/4-grimos-and-spells/flask-of-zanari' },
  { name: 'Aparato de Magni', to: '/docs/4-grimos-and-spells/magni-machine' },
  { name: 'Selo de Ixin', to: '/docs/4-grimos-and-spells/rune-of-ixin' },
  { name: 'Ilusão de Qatun', to: '/docs/4-grimos-and-spells/qatuns-illusion' },
]

const socials = [
  {
    Icon: FaInstagram,
    title: 'Instagram',
    description:
      'É lá que postamos as últimas atualizações do sistema e outras novidades.',
    cta: 'Seguir a Tenda do Goblin',
    href: 'https://www.instagram.com/tendadogoblin',
  },
  {
    Icon: FaDiscord,
    title: 'Discord',
    description:
      'Um canal só para discutir o sistema. É lá que organizamos mesas de teste e outros eventos.',
    cta: 'Entrar no canal',
    href: 'https://discord.gg/PRMXj4j',
  },
  {
    Icon: FaGithub,
    title: 'GitHub',
    description:
      'O site é de código aberto. Quer ajudar a melhorar o livro ou traduzi-lo para outros idiomas?',
    cta: 'Colaborar',
    href: 'https://github.com/renatodex/fabulas-e-goblins',
  },
]

function D20({ value, className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 132"
      role="img"
      aria-label={`Dado de 20 faces mostrando ${value}`}>
      <polygon className={styles.dieBody} points="60,4 114,35 114,97 60,128 6,97 6,35" />
      <polygon className={styles.dieFace} points="60,30 96,92 24,92" />
      <path
        className={styles.dieEdges}
        d="M60 4 60 30M114 35 60 30M6 35 60 30M114 35 96 92M6 35 24 92M114 97 96 92M6 97 24 92M60 128 96 92M60 128 24 92"
      />
      <text className={styles.dieValue} x="60" y="80" textAnchor="middle">
        {value}
      </text>
    </svg>
  )
}

function Home() {
  const { siteConfig = {} } = useDocusaurusContext()
  const { bookVersion, bookPhase } = siteConfig.customFields || {}
  const img = useBaseUrl('img/home/')

  return (
    <Layout
      title="RPG de mesa gratuito e brasileiro"
      description="Um sistema de RPG de mesa onde Goblins dominam o mundo e humanos não existem. Aberto, gratuito e colaborativo.">
      <header className={styles.hero}>
        <div
          className={styles.heroArt}
          style={{ backgroundImage: `url(${img}banner.webp)` }}
          role="img"
          aria-label="Um grupo de aventureiros cercado por criaturas em uma floresta roxa"
        />
        <div className={clsx('container', styles.heroInner)}>
          <div className={styles.heroCopy}>
            <img
              className={styles.heroLogo}
              src={`${img}logo.webp`}
              alt="Fábulas & Goblins"
              width={900}
              height={624}
            />
            <h1 className={styles.heroTitle}>
              Um RPG de mesa onde Goblins dominam o mundo e humanos não existem.
            </h1>
            <p className={styles.heroLead}>
              Sistema brasileiro, independente e gratuito. O livro inteiro
              está aqui no site, pronto para a sua próxima mesa.
            </p>
            <div className={styles.actions}>
              <Link className={clsx(styles.btn, styles.btnPrimary)} to="/docs">
                Ler o livro
              </Link>
              <Link
                className={clsx(styles.btn, styles.btnLight)}
                to="/docs/2-sheet-creation/getting-sheet">
                Criar um personagem
              </Link>
            </div>
            {bookVersion && (
              <p className={styles.heroMeta}>
                Livro {bookVersion} ({bookPhase}) · licença CC BY-NC 4.0
              </p>
            )}
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <section className={clsx('container', styles.section)}>
          <div className={styles.pillars}>
            <article className={clsx(styles.card, styles.pillarWorld)}>
              <div className={styles.pillarText}>
                <h2>Um mundo de fantasia único</h2>
                <p>
                  As Terras Místicas são habitadas por Goblins, Valdaris,
                  Metalóides, Armadons e outras espécies fantásticas criadas
                  exclusivamente para o nosso RPG.
                </p>
                <Link className={styles.textLink} to="/docs/1-starting-the-game">
                  Conhecer o jogo <FaArrowRight aria-hidden="true" />
                </Link>
              </div>
              <img
                className={styles.pillarWorldArt}
                src={`${img}feature1-2.webp`}
                alt="Personagens das espécies jogáveis reunidos"
                loading="lazy"
              />
            </article>

            <article className={clsx(styles.card, styles.pillarSmall)}>
              <img src={`${img}feature2.webp`} alt="" loading="lazy" />
              <div>
                <h2>Perfeito para iniciantes</h2>
                <p>
                  Um sistema de jogo próprio, simples e fácil de digerir, que
                  agrada tanto quem está começando quanto veteranos do RPG de
                  mesa.
                </p>
                <Link
                  className={styles.textLink}
                  to="/docs/1-starting-the-game/how-to-play">
                  Como se joga <FaArrowRight aria-hidden="true" />
                </Link>
              </div>
            </article>

            <article className={clsx(styles.card, styles.pillarSmall)}>
              <img src={`${img}feature3.webp`} alt="" loading="lazy" />
              <div>
                <h2>100% livre e gratuito</h2>
                <p>
                  Acreditamos que o RPG precisa ser acessível. O Fábulas &
                  Goblins é gratuito, e sempre será.
                </p>
                <Link
                  className={styles.textLink}
                  to="https://creativecommons.org/licenses/by-nc/4.0">
                  Ver a licença <FaArrowRight aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </section>

        <section className={clsx('container', styles.section)}>
          <div className={styles.sectionHead}>
            <h2>Seis espécies jogáveis, nenhum humano</h2>
            <p>
              Cada espécie tem anatomia, cultura e habilidades especiais
              próprias. Escolha a sua e comece a ficha.
            </p>
          </div>
          <div className={styles.speciesGrid}>
            {species.map((s) => (
              <Link key={s.name} to={s.to} className={clsx(styles.card, styles.speciesCard)}>
                <div className={styles.speciesArt} style={{ background: s.tint }}>
                  <img src={`${img}${s.image}`} alt="" loading="lazy" />
                </div>
                <div className={styles.speciesBody}>
                  <h3>{s.name}</h3>
                  <p>{s.caption}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.band}>
          <div className={clsx('container', styles.bandInner)}>
            <div className={styles.bandCopy}>
              <h2>Aqui ninguém escolhe uma classe</h2>
              <p>
                Quer ser um Bárbaro que usa Magia? Pode. Um Mago especializado
                no ataque corpo a corpo? Também. No lugar das classes, você
                combina duas escolhas independentes.
              </p>

              <h3>Um Papel de jogo</h3>
              <p>Define a progressão mecânica do personagem a cada nível.</p>
              <ul className={styles.chips}>
                {roles.map((r) => (
                  <li key={r.name}>
                    <Link to={r.to}>{r.name}</Link>
                  </li>
                ))}
              </ul>

              <h3>Um Grimo</h3>
              <p>
                O artefato mágico ao qual o personagem se vincula. Cada Grimo
                evolui por 20 níveis, divididos em 4 graus de poder.
              </p>
              <ul className={clsx(styles.chips, styles.chipsLavender)}>
                {grimos.map((g) => (
                  <li key={g.name}>
                    <Link to={g.to}>{g.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              className={styles.bandArt}
              to="/docs/4-grimos-and-spells/introduction">
              <img
                src={`${img}grimos.webp`}
                alt="Três Grimos sobre a mesa de uma taverna"
                loading="lazy"
              />
            </Link>
          </div>
        </section>

        <section className={clsx('container', styles.section)}>
          <div className={clsx(styles.card, styles.duo)}>
            <div className={styles.dice} aria-hidden="true">
              <D20 value="20" className={styles.dieA} />
              <D20 value="7" className={styles.dieB} />
            </div>
            <div className={styles.duoCopy}>
              <h2>Sistema Duo20: todo teste com dois d20</h2>
              <p>
                O jogo usa um sistema próprio em que todos os testes são feitos
                com 2 dados de 20 faces. Com dois dados na mesa, as chances de
                Sucesso Crítico e de Fracasso Crítico aumentam naturalmente, e
                as sessões ganham proporções épicas.
              </p>
              <Link
                className={styles.textLink}
                to="/docs/8-system-duo20/system-introduction">
                Entender o Duo20 <FaArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className={clsx('container', styles.section)}>
          <div className={styles.sectionHead}>
            <h2>Venha jogar com a gente</h2>
            <p>
              O Fábulas & Goblins é mantido pela Tenda do Goblin e melhora com
              a ajuda da comunidade.
            </p>
          </div>
          <div className={styles.socialGrid}>
            {socials.map(({ Icon, title, description, cta, href }) => (
              <Link key={title} href={href} className={clsx(styles.card, styles.socialCard)}>
                <Icon className={styles.socialIcon} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
                <span className={styles.textLink}>
                  {cta} <FaArrowRight aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </Layout>
  )
}

export default Home
