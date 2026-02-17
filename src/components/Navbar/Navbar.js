"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import styles from './Navbar.module.css';
import { NAV_LINKS } from '@/data/navigation';

export default function Navbar({ theme = 'light' }) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Prevent scrolling when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isMobileMenuOpen]);

    return (
        <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''} ${theme === 'dark' ? styles.darkTheme : ''}`}>
            <div className={styles.container}>
                <div className={styles.logo}>
                    <Link href="/">LUXE</Link>
                </div>

                {/* Desktop Nav */}
                <div className={styles.navLinks}>
                    {NAV_LINKS.map((link) => (
                        <Link key={link.name} href={link.href} className={styles.link}>
                            {link.name}
                        </Link>
                    ))}
                </div>

                <div className={styles.actions}>
                    <button className={styles.searchBtn} aria-label="Search">
                        <Search size={20} />
                    </button>
                    <Link href="/contact" className={styles.inquireBtn}>
                        Inquire
                    </Link>

                    {/* Mobile Menu Toggle */}
                    <button
                        className={styles.mobileToggle}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle Menu"
                    >
                        <span className={`${styles.hamburger} ${isMobileMenuOpen ? styles.active : ''}`}></span>
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div className={`${styles.mobileMenu} ${isMobileMenuOpen ? styles.open : ''}`}>
                <div className={styles.mobileLinks}>
                    <Link href="/" className={styles.mobileLink} onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={styles.mobileLink}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    );
}
