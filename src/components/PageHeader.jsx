import { motion } from "framer-motion";

function PageHeader({ eyebrow, title, text, children }) {
  return (
    <header className="pageHeader">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{text}</p>
        {children}
      </motion.div>
    </header>
  );
}

export default PageHeader;
