import QuickMenu from './components/QuickMenu/QuickMenu';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

function App() {
  return (
    <div className="app-container">
      {/* Background simulation of a game or dashboard */}
      <div className="dashboard-background">
        <div className="game-art" />
      </div>
      
      <AnimatePresence>
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        >
          <QuickMenu />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default App;
