"use client";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import { Mail, Phone, MapPin } from 'lucide-react';
import styles from './page.module.css';

export default function ContactPage() {
    return (
        <main className={styles.main}>
            {/* Dark theme navbar for white background */}
            <Navbar theme="dark" />

            <section className={styles.section}>
                <div className={styles.header}>
                    <h1 className={styles.title}>Get in Touch</h1>
                    <p className={styles.subtitle}>Allow us to assist you in finding your next extraordinary home. Our concierge team is available 24/7.</p>
                </div>

                <div className={styles.grid}>
                    {/* Contact Info */}
                    <div className={styles.contactInfo}>
                        <div className={styles.infoBlock}>
                            <h3 className={styles.blockTitle}>Headquarters</h3>
                            <div className={styles.detailRow}>
                                <MapPin size={22} className={styles.icon} />
                                <p className={styles.detailText}>
                                    123 Luxury Lane, Beverly Hills<br />
                                    CA 90210, United States
                                </p>
                            </div>
                            <div className={styles.detailRow}>
                                <Phone size={22} className={styles.icon} />
                                <p className={styles.detailText}>+1 (310) 555-0123</p>
                            </div>
                            <div className={styles.detailRow}>
                                <Mail size={22} className={styles.icon} />
                                <p className={styles.detailText}>concierge@luxe.com</p>
                            </div>
                        </div>

                        <div className={styles.infoBlock}>
                            <h3 className={styles.blockTitle}>Press Inquiries</h3>
                            <div className={styles.detailRow}>
                                <Mail size={22} className={styles.icon} />
                                <p className={styles.detailText}>press@luxe.com</p>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <form className={styles.form}>
                        <div className={styles.row}>
                            <input type="text" placeholder="First Name" className={styles.input} />
                            <input type="text" placeholder="Last Name" className={styles.input} />
                        </div>
                        <div className={styles.row}>
                            <input type="email" placeholder="Email Address" className={styles.input} />
                            <input type="tel" placeholder="Phone Number" className={styles.input} />
                        </div>

                        <select className={styles.select}>
                            <option>I am interested in...</option>
                            <option>Buying a Property</option>
                            <option>Selling a Property</option>
                            <option>General Inquiry</option>
                            <option>Concierge Services</option>
                        </select>

                        <textarea
                            placeholder="Tell us about your requirements..."
                            rows={5}
                            className={styles.textarea}
                        ></textarea>

                        <button type="button" className={styles.submitBtn}>
                            Send Message
                        </button>
                    </form>
                </div>
            </section>

            <Footer />
        </main>
    );
}
