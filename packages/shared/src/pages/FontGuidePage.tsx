import React from 'react';
import * as styles from '../styles/fontGuide.css';
import { theme } from '../styles/theme';

export const FontGuidePage = () => {
  const sizes = Object.entries(theme.font.size) as [keyof typeof theme.font.size, string][];
  const weights = Object.entries(theme.font.weight) as [keyof typeof theme.font.weight, string][];

  return (
    <div className={styles.container}>
      {window.getComputedStyle(document.documentElement).fontSize}
      <h1 className={styles.title}>Typography Style Guide</h1>

      {/* Font Family Section */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Font Family</h2>
        <div className={styles.grid}>
          <div className={styles.item}>
            <span className={styles.label}>Body (Inter)</span>
            <p style={{ fontFamily: theme.font.family.body, fontSize: theme.font.size['2xl'] }}>
              The quick brown fox jumps over the lazy dog.
            </p>
          </div>
          <div className={styles.item}>
            <span className={styles.label}>Mono</span>
            <p style={{ fontFamily: theme.font.family.mono, fontSize: theme.font.size['2xl'] }}>
              const kiyok = "perfect";
            </p>
          </div>
        </div>
      </section>

      {/* Font Sizes Section */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Font Sizes</h2>
        <div className={styles.grid}>
          {sizes.map(([name, value]) => (
            <div key={name} className={styles.item}>
              <span className={styles.label}>
                {name} ({value})
              </span>
              <p style={{ fontSize: value }} className={styles.sampleText}>
                The quick brown fox jumps over the lazy dog.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Font Weights Section */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Font Weights</h2>
        <div className={styles.grid}>
          {weights.map(([name, value]) => (
            <div key={name} className={styles.item}>
              <span className={styles.label}>
                {name} ({value})
              </span>
              <p style={{ fontWeight: value, fontSize: theme.font.size['3xl'] }} className={styles.sampleText}>
                The quick brown fox jumps over the lazy dog.
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
