'use client';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Heart, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

export default function CompletionSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [hoveredRating, setHoveredRating] = useState(0);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const handleRatingClick = (selectedRating: number) => {
    setRating(selectedRating);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Process the submission here
    console.log({ rating, feedback });
    handleCloseModal();
  };

  return (
    <>
      <motion.div
        className="flex flex-col items-center justify-center gap-4 pt-2"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={{
          hidden: { opacity: 0, y: 30 },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.6,
              when: 'beforeChildren',
              staggerChildren: 0.2,
            },
          },
        }}
      >
        <motion.button
          className="group relative my-2 flex w-fit cursor-pointer items-center overflow-hidden rounded-full bg-gradient-to-r from-rose-400 via-pink-500 to-rose-500 px-8 py-4 font-bold text-white shadow-lg hover:shadow-xl"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                delay: 0.3,
                duration: 0.5,
              },
            },
          }}
          whileHover={{
            scale: 1.05,
            transition: { duration: 0.2 },
          }}
          whileTap={{
            scale: 0.95,
            transition: { duration: 0.2 },
          }}
          onClick={handleOpenModal}
        >
          {/* Animated background overlay */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-pink-400 via-rose-400 to-pink-500"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />

          {/* Floating hearts animation */}
          <motion.div
            className="absolute inset-0 overflow-hidden"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute"
                style={{
                  left: `${20 + i * 30}%`,
                  top: '50%',
                }}
                animate={{
                  y: [-10, -20, -10],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                }}
              >
                <Heart className="h-3 w-3 text-white/60" fill="currentColor" />
              </motion.div>
            ))}
          </motion.div>

          {/* Button content */}
          <div className="relative z-10 flex items-center">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ duration: 0.2 }}
            >
              <Heart className="mr-3 h-5 w-5" fill="currentColor" />
            </motion.div>
            <span className="relative">
              Memory Created
              <motion.span
                className="absolute -bottom-1 left-0 h-0.5 bg-white/60"
                initial={{ width: 0 }}
                whileHover={{ width: '100%' }}
                transition={{ duration: 0.3 }}
              />
            </span>
          </div>
        </motion.button>
      </motion.div>

      <Dialog open={isModalOpen} onOpenChange={handleCloseModal}>
        <AnimatePresence>
          <DialogContent>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              <DialogHeader className="text-primary">
                <DialogTitle className="text-2xl font-semibold tracking-wide sm:text-3xl">
                  Feedback
                </DialogTitle>
                <DialogDescription className="sr-only">Modal</DialogDescription>
                <div className="w-full border-t border-slate-200" />
              </DialogHeader>
            </motion.div>

            <motion.form
              onSubmit={handleSubmit}
              className="flex flex-col space-y-6"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.15,
                  },
                },
              }}
            >
              <motion.div
                className="space-y-2"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                }}
              >
                <p className="text-lg font-medium text-gray-700">
                  How would you rate this date?
                </p>
                <div className="flex items-center justify-start space-x-2">
                  {[1, 2, 3, 4, 5].map((star, index) => (
                    <motion.div
                      key={star}
                      variants={{
                        hidden: { opacity: 0, scale: 0.8 },
                        visible: {
                          opacity: 1,
                          scale: 1,
                          transition: { delay: index * 0.08, duration: 0.3 },
                        },
                      }}
                    >
                      <Star
                        size={32}
                        className={`cursor-pointer transition-all duration-150 ${
                          star <= (hoveredRating || rating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300'
                        }`}
                        onClick={() => handleRatingClick(star)}
                        onMouseEnter={() => setHoveredRating(star)}
                        onMouseLeave={() => setHoveredRating(0)}
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                className="space-y-2"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                }}
              >
                <label
                  htmlFor="feedback"
                  className="text-lg font-medium text-gray-700"
                >
                  Share your experience with us!
                </label>
                <textarea
                  id="feedback"
                  rows={4}
                  className="focus:border-primary focus:ring-primary w-full rounded-md border border-gray-300 p-3 text-gray-700 shadow-sm focus:ring-1 focus:outline-none"
                  placeholder="What did you enjoy about this date? Any suggestions for improvement?"
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                />
              </motion.div>

              <motion.div
                className="flex justify-end space-x-3 pt-2"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                }}
              >
                <Button
                  type="button"
                  onClick={handleCloseModal}
                  variant="outline"
                  className="cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  Cancel
                </Button>
                <Button
                  className="cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95"
                  type="submit"
                >
                  Submit Feedback
                </Button>
              </motion.div>
            </motion.form>
          </DialogContent>
        </AnimatePresence>
      </Dialog>
    </>
  );
}
