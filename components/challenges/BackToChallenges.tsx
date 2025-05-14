import { ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';

export default function BackToChallenges() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ x: -10 }}
      className="text-primary hover:text-primary-dark mb-6 inline-flex items-center"
    >
      <ArrowLeft className="mr-2 h-4 w-4" />
      <Link href="/challenges" className="">
        Back to Challenges
      </Link>
    </motion.div>
  );
}
