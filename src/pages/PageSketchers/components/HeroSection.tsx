import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function HeroSection() {
  return (
    <div className="hero-section">
      <motion.div
        className="hero-section__motion"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.div className="hero-section__content" variants={itemVariants}>
          <motion.h1 className="hero-section__title" variants={itemVariants}>
            <span className="hero-section__line--sub">
              당신의{" "}
              <span className="hero-section__word-wrap">
                <span className="hero-section__word">모든 컨텐츠</span>
              </span>
              가
            </span>
            <span className="hero-section__line hero-section__line--sub">
              더 빛날 수 있도록
            </span>
          </motion.h1>

          <motion.p
            className="hero-section__description"
            variants={itemVariants}
          >
            페이지 스케쳐스는 AI 팀과 사람 엔지니어가 함께 당신의 아이디어를
            일주일 안에 손에 잡히는 제품으로 만들어드려요.
          </motion.p>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default HeroSection;
