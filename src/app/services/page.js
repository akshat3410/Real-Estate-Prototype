import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import Services from "@/components/Services/Services";
import styles from './page.module.css';

export default function ServicesPage() {
    return (
        <main className={styles.main}>
            <Navbar theme="dark" />

            {/* Hero Section */}
            <section className={styles.hero}>
                <h1 className={styles.title}>Beyond Real Estate</h1>
                <p className={styles.subtitle}>
                    Our service extends far beyond the transaction. We provide a full suite of lifestyle management services designed to ensure your transition is as seamless as it is luxurious.
                </p>
            </section>

            {/* Core Services Component */}
            <Services />

            {/* Additional Services Grid */}
            <section className={styles.additionalServices}>
                <div className={styles.grid}>
                    <div className={styles.card}>
                        <h3 className={styles.cardTitle}>Legal & Financial Advisory</h3>
                        <p className={styles.cardText}>
                            Navigate complex international property laws and tax structures with our network of top-tier legal and financial experts. We ensure every aspect of your investment is secure and optimized.
                        </p>
                    </div>
                    <div className={styles.card}>
                        <h3 className={styles.cardTitle}>Interior Design & Curation</h3>
                        <p className={styles.cardText}>
                            From sourcing rare art pieces to complete interior renovations, our design partners work with you to transform a house into your personal masterpiece.
                        </p>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
