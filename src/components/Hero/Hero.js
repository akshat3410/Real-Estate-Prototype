import Image from 'next/image';
import styles from './Hero.module.css';
import { Search, MapPin, Home } from 'lucide-react';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.background}>
                <div className={styles.overlay}></div>
                <Image
                    src="https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=2670&auto=format&fit=crop"
                    alt="Luxury Residence"
                    fill
                    priority
                    className={styles.image}
                    sizes="100vw"
                    quality={90}
                />
            </div>

            <div className={styles.content}>
                <span className={`${styles.label} luxury-text-reveal`}>
                    Exclusively Curated
                </span>
                <h1 className={`${styles.headline} luxury-text-reveal`}>
                    The Art of Living
                </h1>
                <p className={`${styles.subtext} luxury-text-reveal`}>
                    The premier destination for buying and selling the world's most exclusive luxury real estate.
                </p>

                <div className={`${styles.searchBar} luxury-text-reveal`}>
                    <div className={styles.inputGroup}>
                        <MapPin size={18} className={styles.icon} />
                        <input type="text" placeholder="Where would you like to live?" />
                    </div>

                    <div className={styles.divider}></div>

                    <div className={styles.inputGroup}>
                        <Home size={18} className={styles.icon} />
                        <select aria-label="Property Type">
                            <option value="">Property Type</option>
                            <option value="villa">Villa</option>
                            <option value="penthouse">Penthouse</option>
                            <option value="estate">Estate</option>
                        </select>
                    </div>

                    <button className={styles.searchButton}>
                        <Search size={20} />
                    </button>
                </div>
            </div>
        </section>
    );
}
