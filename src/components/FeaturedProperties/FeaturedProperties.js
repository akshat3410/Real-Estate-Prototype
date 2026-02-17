import { api } from '@/services/api';
import PropertyCard from '../PropertyCard/PropertyCard';
import styles from './FeaturedProperties.module.css';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default async function FeaturedProperties() {
    const properties = await api.properties.getAll();

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Featured Portfolio</h2>
                    <div className={styles.controls}>
                        <button className={styles.arrow} aria-label="Previous"><ArrowLeft size={18} /></button>
                        <button className={styles.arrow} aria-label="Next"><ArrowRight size={18} /></button>
                    </div>
                </div>

                <div className={styles.grid}>
                    {properties.map((prop) => (
                        <PropertyCard key={prop.id} property={prop} />
                    ))}
                </div>
            </div>
        </section>
    );
}
