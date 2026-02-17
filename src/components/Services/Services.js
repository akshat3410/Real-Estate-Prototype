import { SERVICES } from '@/data/services';
import styles from './Services.module.css';
import { MoveRight } from 'lucide-react';

export default function Services() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <span className={styles.label}>Exclusivity</span>
                    <h2 className={styles.title}>Bespoke Concierge & <br />Amenities</h2>
                    <p className={styles.description}>
                        We don't just find you a home; we curate a lifestyle tailored to your highest expectations.
                    </p>
                    <button className={styles.linkButton}>
                        View All Services <MoveRight size={16} />
                    </button>
                </div>

                <div className={styles.grid}>
                    {SERVICES.map((service) => {
                        const Icon = service.icon;
                        return (
                            <div key={service.id} className={styles.card}>
                                <div className={styles.iconWrapper}>
                                    <Icon size={24} />
                                </div>
                                <h3 className={styles.cardTitle}>{service.title}</h3>
                                <p className={styles.cardText}>{service.description}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
