# TODO

**Done is better than perfect!**

Every task should be simple enough to implement in 1-2 hours

## ⚡️ Current
- Fix bug where user redirected to dashboard without the right year/month/day
- Browse / Core Collection Page / Individual Moment Pages should NOT be accessible to users who haven't paid
- Nav Links to Browse page should still be in the protected styling if a user hasn't paid


## 🎯 Features
- As a couple, I want to see a countdown to our anniversary so I can anticipate and plan for the special day
- As a couple, I want to see how many moments we've captured together so I can feel a sense of our shared history
- As a couple, I want to mark dates as completed and provide feedback so I can rate our experiences and help improve future suggestions
- As a couple, I want to sign up for a newsletter so I can receive date ideas and relationship tips
- As an owner, I want to see how user's are interacting with my app
- As an owner, I want to send monthly moments to users
- As a user, I want to customize the quote/message on my relationship card
- As a user, I want to know what Couples Corner's mission is


## ⚙️ Tasks
- Implement dynamic filtering for featured moments page
- Create Browse page layout and components
- Setup Posthog or Google Analytics tracking
- Enable and configure newsletter integration
- Write automated tests for core business logic
- Write user interaction tests
- Create content for browse page
- Verify all navigation links work correctly
- Add a Terms of Service to the footer
- Add a Privacy Policy to the footer
- Make dashboard quote customizable
- Create table for storing Moments
- Create table for storing Moment History
- Add a completion button with a modal for indicating the completed moment, allowing for rating and feedback


## 🐛 Bugs
- When user onboards and is redirected to the dashboard, the year, month, day is wrong because the ref is storing the default date and not the correct date. It's fixed on reload. Solution is going to be to NOT provide defaults when context isn't ready.


## ✨ Improvements
- Standardize copy/messaging throughout app
- Establish consistent color scheme across all pages
- Improve the feature grid section on landing page
- Refactor pages and components to be more maintainable
- Add a dark mode
- Make dashboard card colors customizable (pre-defined themes)
- Add a collection details page
- Increase size of font for headings on landing page
- Add collection badge to Moment page Hero
- Collect FAQ's from friends using app
- Instead of storing tags in the DB, create the tags on the fly given the other data



## 📋 Backlog
- As a user, I want to collect badges for moments I've shared with my partner
- Create a dedicated Pricing page when I have more than 1 collection to purchase

