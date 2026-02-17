import Image from 'next/image';
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import styles from "./page.module.css";

export default function AboutPage() {
    return (
        <main className={styles.main}>
            <Navbar />

            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.heroBackground}>
                    <Image
                        src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2301&auto=format&fit=crop"
                        alt="Luxury Office"
                        fill
                        priority
                        className={styles.heroImage}
                        sizes="100vw"
                        quality={90}
                    />
                    <div className={styles.overlay}></div>
                </div>

                <div className={styles.heroContent}>
                    <h1 className={styles.title}>Our Legacy</h1>
                    <p className={styles.subtitle}>
                        Founded on the principles of integrity, discretion, and excellence. We are defining the future of luxury real estate.
                    </p>
                </div>
            </section>

            {/* Story Section */}
            <section className={styles.storySection}>
                <div className={`container ${styles.grid}`}>
                    <div>
                        <h2 className={styles.sectionTitle}>Redefining Luxury</h2>
                        <p className={styles.text}>
                            For over two decades, LUXE has been the bridge between discerning buyers and the world's most exceptional properties. We believe that true luxury is not just about price, but about the unique story each property tells.
                        </p>
                        <p className={styles.text}>
                            Our team of global advisors brings unparalleled market knowledge and a passion for architectural excellence, ensuring that every transaction is handled with the utmost care and professionalism.
                        </p>
                    </div>
                    <div className={styles.imageWrapper}>
                        <Image
                            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop"
                            alt="Modern Architecture"
                            fill
                            className={styles.storyImage}
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className={styles.statsSection}>
                <div className={`container ${styles.statsGrid}`}>
                    <div>
                        <div className={styles.statNumber}>$5B+</div>
                        <div className={styles.statLabel}>Sales Volume</div>
                    </div>
                    <div>
                        <div className={styles.statNumber}>12</div>
                        <div className={styles.statLabel}>Global Offices</div>
                    </div>
                    <div>
                        <div className={styles.statNumber}>250+</div>
                        <div className={styles.statLabel}>Expert Advisors</div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
