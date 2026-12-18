import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './index.module.css';

const areas = [
  ['01','DevOps','Containers, CI/CD, automation, monitoring.','workflow','/notes/devops'],
  ['02','Linux','System administration, shell, services, troubleshooting.','terminal','/notes/linux'],
  ['03','Networking','TCP/IP, subnetting, routing, switching.','network','/notes/networking'],
  ['04','Cybersecurity','Security fundamentals, hardening, access control.','shield','/notes/cybersecurity'],
  ['05','Cloud Infrastructure','AWS, GCP, Terraform, cloud operations.','cloud','/notes/cloud'],
];
const labs = [
  ['LAB_001','Infrastructure Monitoring','Prometheus · Node Exporter · Grafana','Monitoring metrics, dashboards, alerting, and service availability.'],
  ['LAB_002','Containerized Application','Docker · Docker Compose · MySQL','Multi-container services, networking, and persistent volumes.'],
  ['LAB_003','CI/CD Pipeline Practice','GitHub Actions · Jenkins · Docker · AWS','Build, publish, and deploy workflow experiments.'],
  ['LAB_004','Cloud Provisioning','AWS · Terraform','Learning Infrastructure as Code and cloud resource provisioning.'],
];
export default function Home() {
  return <Layout title="Home" description="Dedi Prastiyo — Personal IT Learning Hub">
    <main>
      <section className={styles.hero}>
        <div className={styles.heroGrid}></div>
        <div className={styles.heroContent}>
          <div className={styles.eyebrow}><span></span> PERSONAL IT LEARNING HUB</div>
          <div className={styles.kicker}>IT OPERATIONS / CONTINUOUS LEARNING</div>
          <h1>Learn. Build.<br/><em>Document.</em> Improve.</h1>
          <p className={styles.lead}>Hi, I'm <b>Dedi Prastiyo.</b> This is my personal space to document what I learn, the labs I build, the problems I solve, and my journey across DevOps, Linux, Networking, Cybersecurity, and Cloud Infrastructure.</p>
          <div className={styles.actions}><Link className="button button--primary" to="/notes/intro">Explore learning notes ↗</Link><Link className="button button--secondary" to="/blog">Read journal</Link></div>
          <div className={styles.meta}><span>BASED IN JAKARTA, INDONESIA</span><span>DEDIPRASTIYO.MY.ID</span></div>
        </div>
        <div className={styles.terminal}>
          <div className={styles.terminalHead}><span></span><span></span><span></span><small>~/dedi/learning-hub</small></div>
          <div className={styles.terminalBody}>
            <p><i>dedi@lab</i>:<b>~</b>$ cat focus.txt</p>
            <h3>Learning in public.</h3>
            <p className={styles.dim}># areas of exploration</p>
            <p><strong>01</strong> devops & automation</p><p><strong>02</strong> linux & systems</p><p><strong>03</strong> networking</p><p><strong>04</strong> cybersecurity</p><p><strong>05</strong> cloud infrastructure</p>
            <p><i>dedi@lab</i>:<b>~</b>$ <span className={styles.cursor}>▋</span></p>
          </div>
        </div>
      </section>

      <section className={styles.section} id="focus">
        <div className={styles.sectionTag}>01 / LEARNING AREAS</div>
        <div className={styles.sectionTitle}><h2>Explore what<br/>I'm <em>learning.</em></h2><p>A growing knowledge base built through structured study, practical labs, and real-world troubleshooting.</p></div>
        <div className={styles.areaGrid}>{areas.map(a=><Link to={a[3]==='workflow'?'/notes/devops':`/notes/${a[3]==='shield'?'cybersecurity':a[3]==='cloud'?'cloud':a[3]==='network'?'networking':'linux'}`} className={styles.areaCard} key={a[0]}><span className={styles.areaNum}>{a[0]} /</span><div className={styles.areaIcon}>{a[3]==='workflow'?'⌘':a[3]==='terminal'?'›_':a[3]==='network'?'⌁':a[3]==='shield'?'◈':'☁'}</div><h3>{a[1]}</h3><p>{a[2]}</p><span className={styles.areaLink}>EXPLORE NOTES ↗</span></Link>)}</div>
      </section>

      <section className={styles.section} id="labs">
        <div className={styles.sectionTag}>02 / HANDS-ON PRACTICE</div>
        <div className={styles.sectionTitle}><h2>Labs & <em>experiments.</em></h2><p>Selected practice projects. Each write-up will capture the objective, architecture, implementation, results, and lessons learned.</p></div>
        <div className={styles.labGrid}>{labs.map(l=><article className={styles.labCard} key={l[0]}><div className={styles.labTop}><span>{l[0]}</span><span>LEARNING LAB</span></div><h3>{l[1]}</h3><div className={styles.stack}>{l[2]}</div><p>{l[3]}</p><span className={styles.labFoot}>DOCUMENTATION IN PROGRESS</span></article>)}</div>
      </section>

      <section className={styles.about} id="about">
        <div className={styles.sectionTag}>03 / ABOUT THIS SPACE</div>
        <div><h2>Not a finish line.<br/><em>A learning journey.</em></h2><p>I work in IT Support & IT Operations. My professional foundation includes supporting end users, maintaining endpoint readiness, troubleshooting systems and connectivity, and following operational processes.</p><p>I'm expanding that foundation through hands-on learning in infrastructure, automation, security, and cloud technologies. This website is where I keep my notes, share practical experiments, and track progress over time.</p><Link to="/notes/intro" className={styles.inlineLink}>START WITH THE LEARNING NOTES ↗</Link></div>
      </section>
    </main>
  </Layout>;
}
