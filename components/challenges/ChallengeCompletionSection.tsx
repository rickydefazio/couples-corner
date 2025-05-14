'use client';

import Modal from '@/components/Modal';
import { Button } from '@/components/ui/button';
import { CheckCircle, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

export default function ChallengeCompletionSection() {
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
        <motion.div
          className="flex flex-col gap-2"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1 },
          }}
        >
          <motion.h2
            className="text-primary font-primary text-center text-2xl tracking-wide"
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
            }}
          >
            Challenge Completion
          </motion.h2>
          <motion.p
            className="text-center leading-relaxed text-slate-600"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { delay: 0.1, duration: 0.3 },
              },
            }}
          >
            Complete this challenge together and share your experience with us.
            Your feedback helps us create better challenges!
          </motion.p>
        </motion.div>

        <motion.button
          className="my-2 flex w-fit cursor-pointer items-center rounded-full bg-gradient-to-r from-green-500 to-green-600 px-6 py-3 font-bold text-white shadow-md hover:shadow-lg"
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
          <CheckCircle className="mr-2 h-5 w-5" />
          Challenge Completed
        </motion.button>
      </motion.div>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title="Challenge Completed"
      >
        <div className="p-4">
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
                How would you rate this challenge?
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
                placeholder="What did you enjoy about this challenge? Any suggestions for improvement?"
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
        </div>
      </Modal>
    </>
  );
}
