import styles from './Footer.module.css';
import Link from 'next/link';
import { Globe, Instagram, Send } from 'lucide-react';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.cta}>
                <h2 className={styles.ctaHeading}>Ready to find your masterpiece?</h2>
                <p className={styles.ctaSub}>Join our exclusive circle of clients and gain access to off-market properties worldwide.</p>
                <div className={styles.ctaButtons}>
                    <button className={styles.btnPrimary}>Schedule Consultation</button>
                    <button className={styles.btnSecondary}>Download Portfolio</button>
                </div>
            </div>

            <div className={styles.main}>
                <div className={styles.column}>
                    <div className={styles.logo}>
                        <span className={styles.logoIcon}>✨</span> LUXE
                    </div>
                    <p className={styles.tagline}>
                        Defining the standard of luxury real estate for the modern world.
                    </p>
                </div>

                <div className={styles.column}>
                    <h4 className={styles.heading}>Destinations</h4>
                    <ul className={styles.list}>
                        <li><Link href="#">Malibu & Coastline</Link></li>
                        <li><Link href="#">Manhattan Penthouse</Link></li>
                        <li><Link href="#">French Riviera</Link></li>
                        <li><Link href="#">Swiss Alps Chalets</Link></li>
                    </ul>
                </div>

                <div className={styles.column}>
                    <h4 className={styles.heading}>Company</h4>
                    <ul className={styles.list}>
                        <li><Link href="#">About the Firm</Link></li>
                        <li><Link href="#">Our Team</Link></li>
                        <li><Link href="#">Press & Media</Link></li>
                        <li><Link href="#">Careers</Link></li>
                    </ul>
                </div>

                <div className={styles.column}>
                    <h4 className={styles.heading}>Connect</h4>
                    <div className={styles.socials}>
                        <a href="#" aria-label="Website" className={styles.socialLink}><Globe size={18} /></a>
                        <a href="#" aria-label="Instagram" className={styles.socialLink}><Instagram size={18} /></a>
                        <a href="#" aria-label="Telegram" className={styles.socialLink}><Send size={18} /></a>
                    </div>
                    <p className={styles.copyright}>© 2026 LUXE Properties International. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
