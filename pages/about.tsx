import styles from "@/styles/AboutPage.module.css";

const AboutPage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Sayan Chatterjee</h1>
        <div className={styles.subtitle}>Full Stack developer</div>

        <div className={styles.aboutContent}>
          <section className={styles.section}>
            <p className={styles.paragraph}>
              Hey! I&apos;m a Full Stack developer from India. I primarily
              work with NextJS & Typescript.
            </p>
            <p className={styles.paragraph}>
            I am a technology professional with a passion for shattering the frontier in digital innovation. My experience in technology has been driven by a desire to address complex problems in diverse industries.
            </p>
            <p>My Technical Landscape 🚀 <br />
            <br />
            1. 💻Full Stack Web Development: Developing responsive and scalable web applications. <br />
            2. 🔗Web3 Smart Contract Development: Secure and Scalable Blockchain Solutions. <br />
            3. ☁️Cloud Infrastructure: Building resilient and flexible cloud platforms. <br />
            4. 🧩Competitive Programming: Solving computer program algorithm problems with accuracy. <br />
            5. 🤖AI/ML Integration: Transforming data into intelligent, actionable insights.</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export async function getStaticProps() {
  return {
    props: { title: "About" },
  };
}

export default AboutPage;





