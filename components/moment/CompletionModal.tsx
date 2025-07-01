'use client';

import { CompleteMomentFormState } from '@/app/_actions/completeMoment';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Heart, Loader2, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface CompletionModalProps {
  isOpen: boolean;
  onClose: () => void;
  rating: number;
  onRatingChange: (rating: number) => void;
  feedback: string;
  onFeedbackChange: (feedback: string) => void;
  hoveredRating: number;
  onRatingHover: (rating: number) => void;
  onRatingLeave: () => void;
  formAction: (formData: FormData) => void;
  isPending: boolean;
  state: CompleteMomentFormState;
}

export default function CompletionModal({
  isOpen,
  onClose,
  rating,
  onRatingChange,
  feedback,
  onFeedbackChange,
  hoveredRating,
  onRatingHover,
  onRatingLeave,
  formAction,
  isPending,
  state,
}: CompletionModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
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

          {/* Error Message Display */}
          <AnimatePresence>
            {!state.success && state.message.trim() !== '' && (
              <motion.div
                initial={{ opacity: 0, y: -10, height: 0 }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                exit={{ opacity: 0, y: -10, height: 0 }}
                transition={{ duration: 0.3 }}
                className="flex items-center space-x-2 py-2"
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
                      onClick={() => !isPending && onRatingChange(star)}
                      onMouseEnter={() => !isPending && onRatingHover(star)}
                      onMouseLeave={() => !isPending && onRatingLeave()}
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
                name="feedback"
                rows={4}
                className={`focus:border-primary focus:ring-primary w-full rounded-md border border-gray-300 p-3 text-gray-700 shadow-sm transition-opacity focus:ring-1 focus:outline-none ${
                  isPending ? 'pointer-events-none opacity-50' : ''
                }`}
                placeholder="What did you enjoy about this date? Any suggestions for improvement?"
                value={feedback}
                onChange={(e) => !isPending && onFeedbackChange(e.target.value)}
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
                onClick={onClose}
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
  );
}
