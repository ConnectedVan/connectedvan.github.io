import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

const pillars = [
  {
    title: 'Custom Hardware Modules',
    badge: 'ESP32-C6 • ESPHome',
    description:
      'Galvanically isolated open-source PCBs that bridge vehicle appliances directly into Home Assistant, starting with the Autoterm Heater Module, with more custom boards on the way.',
    ctaLabel: 'Explore Hardware Modules',
    ctaTo: '/docs/category/hardware-modules',
  },
  {
    title: 'Home Assistant Integrations',
    badge: 'Local-First • HACS',
    description:
      'Purpose-built custom integrations for mobile living and off-grid networks, starting with Teltonika RutOS Manager for multi-WAN routers, cellular SIM/eSIM, GPS, VPN, and SMS.',
    ctaLabel: 'Explore Integrations',
    ctaTo: '/docs/category/home-assistant-integrations',
  },
  {
    title: 'Custom HA Cards & Dashboards',
    badge: 'Bundled • Live Demo',
    description:
      'Compact, native-HA Lovelace cards bundled directly with our integrations, starting with the 10-card Teltonika RutOS dashboard suite, with more vehicle system cards planned.',
    ctaLabel: 'Explore Cards & Live Demo',
    ctaTo: '/docs/home-assistant-integrations/teltonika-rutos-manager/dashboard-cards',
  },
];

const featuredProjects = [
  {
    title: 'Teltonika RutOS Manager',
    category: 'Home Assistant Integration + 10 Cards',
    icon: '/img/teltonika-rutos-icon.svg',
    description:
      'Full local control for Teltonika RutOS 7.x routers plus 10 bundled zero-setup Lovelace cards: Multi-WAN Failover, dual-band Wi-Fi Catcher, Active SIM & eSIM, Data Limits, GPS Home Zone, 6 VPN protocols, Firewall, SMS, and Firmware Updates.',
    to: '/docs/home-assistant-integrations/teltonika-rutos-manager',
  },
  {
    title: 'Autoterm Heater Module',
    category: 'Hardware Module',
    icon: '/img/logo.svg',
    description:
      'Galvanically isolated ESP32-C6 hardware bridge with passthrough controller support, smart power routing, and full reverse-engineered Autoterm UART serial protocol documentation.',
    to: '/docs/hardware-modules/autoterm-heater',
  },
];

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className={clsx('hero__subtitle', styles.heroSubtitle)}>
          Open-Source Hardware Modules &amp; Home Assistant Integrations for Smart Vans, RVs, and Boats
        </p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/">
            Ecosystem Overview
          </Link>
          <Link
            className={clsx('button button--outline button--lg', styles.heroOutlineButton)}
            to="/docs/category/home-assistant-integrations">
            HA Integrations
          </Link>
          <Link
            className={clsx('button button--outline button--lg', styles.heroOutlineButton)}
            to="/docs/category/hardware-modules">
            Hardware Modules
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`${siteConfig.title} - Open-Source Smart Van & RV Ecosystem`}
      description="Unify your campervan, RV, or boat in Home Assistant with open-source ESP32-C6 hardware modules and local-first custom integrations.">
      <HomepageHeader />
      <main>
        <section className={styles.section}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <Heading as="h2">One Local Ecosystem for Your Rig</Heading>
              <p>
                Break free from disconnected apps and proprietary wall panels. Build your smart van piece by piece with
                open hardware and native Home Assistant software.
              </p>
            </div>
            <div className="row">
              {pillars.map((pillar) => (
                <div key={pillar.title} className={clsx('col col--4', styles.cardCol)}>
                  <div className={styles.pillarCard}>
                    <span className={styles.badge}>{pillar.badge}</span>
                    <Heading as="h3" className={styles.cardTitle}>
                      {pillar.title}
                    </Heading>
                    <p className={styles.cardDescription}>{pillar.description}</p>
                    <div className={styles.cardFooter}>
                      <Link className="button button--primary button--outline button--sm" to={pillar.ctaTo}>
                        {pillar.ctaLabel} →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={clsx(styles.section, styles.featuredSection)}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <Heading as="h2">Available Documentation</Heading>
              <p>Jump straight into our current hardware and Home Assistant integration guides.</p>
            </div>
            <div className="row">
              {featuredProjects.map((project) => (
                <div key={project.title} className={clsx('col col--6', styles.cardCol)}>
                  <Link to={project.to} className={styles.projectCard}>
                    <div className={styles.projectCardHeader}>
                      <img src={project.icon} alt={`${project.title} icon`} className={styles.projectIcon} />
                      <div>
                        <span className={styles.projectCategory}>{project.category}</span>
                        <Heading as="h3" className={styles.projectTitle}>
                          {project.title}
                        </Heading>
                      </div>
                    </div>
                    <p className={styles.cardDescription}>{project.description}</p>
                    <span className={styles.projectLinkText}>Read documentation →</span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
