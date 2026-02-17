import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import FeaturedProperties from "@/components/FeaturedProperties/FeaturedProperties";
import styles from './page.module.css';

export default function PropertiesPage() {
    return (
        <main className={styles.main}>
            <Navbar theme="dark" />

            {/* Page Header */}
            <section className={styles.header}>
                <h1 className={styles.title}>Exclusive Portfolio</h1>
                <p className={styles.subtitle}>
                    Browse our curated selection of the world's most prestigious properties.
                    Each residence is chosen for its architectural excellence and unique character.
                </p>
            </section>

            {/* 
                In a real app, this would be a filtered list. 
                For now, we render the FeaturedProperties component which contains the cards.
                We wrap it to ensure it fits our layout.
            */}
            <div className={styles.content}>
                <FeaturedProperties />
            </div>

            <Footer />
        </main>
    );
}
