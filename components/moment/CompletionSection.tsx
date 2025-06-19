'use client';

import {
  completeMoment,
  CompleteMomentFormState,
} from '@/app/actions/completeMoment';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useCoupleContext } from '@/contexts/CoupleContext';
import { useConfettiFireworks } from '@/hooks/useConfettiFireworks';
import { CheckCircle, Heart, Loader2, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useActionState, useRef, useState } from 'react';

const INITIAL_STATE: CompleteMomentFormState = {
  success: false,
  message: '',
};

export default function CompletionSection({ momentId }: { momentId: string }) {
  const coupleContext = useCoupleContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [hoveredRating, setHoveredRating] = useState(0);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const handleRatingClick = (selectedRating: number) => {
    setRating(selectedRating);
  };

  const [state, formAction, isPending] = useActionState(
    (prevState: CompleteMomentFormState, formData: FormData) =>
      completeMoment(coupleContext, momentId, prevState, formData),
    INITIAL_STATE
  );

  const buttonRef = useRef<HTMLButtonElement>(null);
  const triggerConfetti = useConfettiFireworks(buttonRef);

  const handleButtonClick = () => {
    triggerConfetti();
    handleOpenModal();
  };

  return (
    <>
      <motion.div
        className="flex flex-col items-center justify-center gap-4 pt-2"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: { opacity: 0, y: 30 },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.4,
              when: 'beforeChildren',
              staggerChildren: 0.2,
            },
          },
        }}
      >
        <motion.button
          ref={buttonRef}
          className="group relative my-2 flex w-fit cursor-pointer items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-rose-400 via-pink-500 to-rose-500 px-8 py-4 font-bold text-white shadow-lg hover:shadow-xl"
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
          onClick={handleButtonClick}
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
            <span className="relative">
              Moment Captured!
              <motion.span
                className="absolute -bottom-1 left-0 h-0.5 bg-white/60"
                initial={{ width: 0 }}
                whileHover={{ width: '100%' }}
                transition={{ duration: 0.3 }}
              />
            </span>

            <CheckCircle className="ml-3 h-5 w-5" />
          </div>
        </motion.button>
      </motion.div>

      <Dialog open={isModalOpen} onOpenChange={handleCloseModal}>
        <AnimatePresence>
          <DialogContent className="overflow-hidden">
            {/* Loading Overlay - positioned over the content */}
            <AnimatePresence>
              {isPending && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-0 z-[100] flex flex-col items-center justify-center rounded-lg bg-white/95 backdrop-blur-sm"
                >
                  <motion.div
                    className="flex flex-col items-center space-y-4"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1, duration: 0.3 }}
                  >
                    {/* Animated loader */}
                    <div className="relative">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                        className="h-12 w-12 rounded-full border-4 border-rose-100 border-t-rose-500"
                      />
                      <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="absolute inset-2 flex items-center justify-center"
                      >
                        <Heart
                          className="h-4 w-4 text-rose-500"
                          fill="currentColor"
                        />
                      </motion.div>
                    </div>

                    {/* Loading text */}
                    <motion.div
                      className="text-center"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.3 }}
                    >
                      <h3 className="text-lg font-semibold text-slate-800">
                        Saving Your Memory...
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        Creating a beautiful moment to cherish forever
                      </p>
                    </motion.div>

                    {/* Animated dots */}
                    <div className="flex space-x-1">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          className="h-2 w-2 rounded-full bg-rose-400"
                          animate={{
                            scale: [1, 1.5, 1],
                            opacity: [0.5, 1, 0.5],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            delay: i * 0.2,
                            ease: 'easeInOut',
                          }}
                        />
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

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
              action={formAction}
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
              <input type="hidden" name="rating" value={rating} />

              <motion.div
                className="space-y-2"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                }}
              >
                <label
                  htmlFor="rating"
                  className="text-lg font-medium text-gray-700"
                >
                  How would you rate this date?
                  <span className="text-red-500">*</span>
                </label>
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
                        } ${isPending ? 'pointer-events-none opacity-50' : ''}`}
                        onClick={() => !isPending && handleRatingClick(star)}
                        onMouseEnter={() =>
                          !isPending && setHoveredRating(star)
                        }
                        onMouseLeave={() => !isPending && setHoveredRating(0)}
                      />
                    </motion.div>
                  ))}
                </div>

                {/* Error Message Display */}
                <AnimatePresence>
                  {!state.success && state.message.trim() !== '' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: 'auto' }}
                      exit={{ opacity: 0, y: -10, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex items-center space-x-2 rounded-md border border-red-200 bg-red-50 p-3"
                    >
                      <div className="flex-shrink-0">
                        <svg
                          className="h-5 w-5 text-red-400"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <p className="text-sm font-medium text-red-800">
                        {state.message}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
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
                  name="feedback"
                  rows={4}
                  className={`focus:border-primary focus:ring-primary w-full rounded-md border border-gray-300 p-3 text-gray-700 shadow-sm transition-opacity focus:ring-1 focus:outline-none ${
                    isPending ? 'pointer-events-none opacity-50' : ''
                  }`}
                  placeholder="What did you enjoy about this date? Any suggestions for improvement?"
                  value={feedback}
                  onChange={(e) => !isPending && setFeedback(e.target.value)}
                  disabled={isPending}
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
                  disabled={isPending}
                >
                  Cancel
                </Button>
                <Button
                  className="cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95"
                  type="submit"
                  disabled={isPending}
                >
                  {isPending ? (
                    <div className="flex items-center space-x-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Saving...</span>
                    </div>
                  ) : (
                    'Confirm'
                  )}
                </Button>
              </motion.div>
            </motion.form>
          </DialogContent>
        </AnimatePresence>
      </Dialog>
    </>
  );
}
