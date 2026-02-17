import Image from 'next/image';
import styles from './PropertyCard.module.css';
import { Bed, Bath, Square } from 'lucide-react';

export default function PropertyCard({ property }) {
    return (
        <div className={styles.card}>
            <div className={styles.imageContainer}>
                <Image
                    src={property.image}
                    alt={property.title}
                    fill
                    className={styles.image}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className={styles.overlay}></div>
                <div className={styles.tag}>{property.status || 'For Sale'}</div>
            </div>

            <div className={styles.content}>
                <h3 className={styles.title}>{property.title}</h3>
                <p className={styles.location}>{property.location}</p>

                <div className={styles.divider}></div>

                <div className={styles.footer}>
                    <span className={styles.price}>{property.price}</span>
                    <div className={styles.details}>
                        <div className={styles.detailItem}>
                            <Bed size={16} />
                            <span>{property.beds}</span>
                        </div>
                        <div className={styles.detailItem}>
                            <Bath size={16} />
                            <span>{property.baths}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
