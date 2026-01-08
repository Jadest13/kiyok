import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, LayoutTemplate, Smartphone, RefreshCw } from 'lucide-react';
import * as styles from '../styles/landing.css';
import { webPath } from '../router';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  whileInView: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export const LandingPage = () => {

  const isLogin = true;
  const toStart = isLogin ? webPath.main : webPath.intro; 

  return (
    <div className={styles.container}>
      {/* Navigation */}
      <nav className={styles.nav}>
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className={styles.logo}
        >
          KIYOK
        </motion.div>
        <motion.div
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
        >
          <Link to={toStart} className={styles.navButton}>
            Launch App
          </Link>
        </motion.div>
      </nav>

      {/* Hero Section */}
      <section className={styles.heroSection}>
        <motion.h1 
          className={styles.heroTitle}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          챙김의 미학, <br/>
          KIYOK
        </motion.h1>
        <motion.p 
          className={styles.heroSubtitle}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          소지품을 기록하고, 필요할 때 체크하세요.<br/>
          당신의 완벽한 외출을 위한 가장 심플한 방법.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <Link to={toStart} className={styles.ctaButton}>
            Get Started <ArrowRight size={20} />
          </Link>
        </motion.div>
      </section>

      {/* Value Proposition */}
      <section className={styles.section}>
        <motion.div {...fadeInUp}>
          <h2 className={styles.sectionTitle}>Why KIYOK?</h2>
        </motion.div>
        
        <motion.div 
          className={styles.featureGrid}
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
        >
          <FeatureCard 
            icon={<RefreshCw />}
            title="물품 관리"
            desc="자주 쓰는 물건을 등록하고 '내 보관함'처럼 관리하세요."
          />
          <FeatureCard 
            icon={<LayoutTemplate />}
            title="맞춤 템플릿"
            desc="출근, 여행, 운동 등 상황에 맞는 체크리스트를 미리 만들어두세요."
          />
          <FeatureCard 
            icon={<CheckCircle2 />}
            title="빠른 체크"
            desc="나가기 직전, 리스트를 불러와 빠르게 확인하고 준비를 끝내세요."
          />
          <FeatureCard 
            icon={<Smartphone />}
            title="멀티 플랫폼"
            desc="웹, 모바일, 데스크톱 어디서든 동일한 데이터를 연동하세요."
          />
        </motion.div>
      </section>

      <footer className={styles.footer}>
        <p>© 2026 KIYOK. All rights reserved.</p>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <motion.div 
    className={styles.featureCard}
    variants={{
      initial: { opacity: 0, y: 20 },
      whileInView: { opacity: 1, y: 0 }
    }}
  >
    <div className={styles.featureIcon}>{icon}</div>
    <h3 className={styles.featureTitle}>{title}</h3>
    <p className={styles.featureDesc}>{desc}</p>
  </motion.div>
);
