
# Dirty South Workwear

## Business Theme

Dirty South Workwear is a fictional workwear store
located in New Orleans, Louisiana.

Our slogan is "Work Hard. Gear Up."

The website showcases six workwear products,
including boots, clothing, and safety equipment.

This website was created for my Level 2 Week 8
Capstone Project.

## Live Website

https://tammyalbindev.github.io/dirty-south-workwear/

## GitHub Repository

https://github.com/TammyAlbinDev/dirty-south-workwear

## Render Proxy

https://dirty-south-proxy.onrender.com

The website sends customer questions to a Render
proxy using a POST request.

The proxy communicates with the Google Gemini API
and returns the AI assistant's response.

The secret API key is stored in Render environment
variables instead of the frontend code.

## AI System Prompt

The AI assistant only answers questions about
Dirty South Workwear, including:

- Products
- Prices
- Store hours
- Store location
- Contact information

The assistant politely refuses unrelated questions
and does not invent products, prices, discounts,
or business information.

If information is unavailable, the assistant
explains that it is unavailable.

## Challenge A - Products From Data

All six products are stored in a JavaScript array.

The showProducts function uses a loop to create
and display product cards dynamically.

## Challenge B - Category Filter

Customers can filter products by category:

- All
- Footwear
- Clothing
- Safety

JavaScript filters the product array and updates
the displayed product cards.

The selected category button is highlighted
in yellow.

## Technologies Used

- HTML
- Tailwind CSS
- JavaScript
- Google Gemini API
- Node.js
- Render
- GitHub Pages
- Git and GitHub
- Postman

## Testing Completed

- Product display
- Category filtering
- Mobile responsiveness
- Desktop responsiveness
- AI product questions
- Store hours and location
- Off-topic question refusal
- Empty question validation
- Loading messages
- Connection error handling
- Connection recovery
- Discount response
- API key exposure checks
- Git history checks

## Developer

TammyAlbinDev

Level 2 - Week 8 Capstone Project

Dirty South Workwear

Work Hard. Gear Up.


---

## Development Tracker

### Day 1 - Concept and Setup
- Selected Dirty South Workwear as my business theme.
- Created a new GitHub repository from scratch.
- Created index.html, script.js, and README.md.
- Established six products, prices, store hours, and contact information.
- Configured and deployed a separate Render proxy.

### Day 2 - Interface and AI Chatbot
- Built a responsive storefront using semantic HTML and Tailwind CSS.
- Created the navigation, hero, products, hours, location, and chat sections.
- Connected the chatbot to the Render proxy using fetch().
- Added loading messages and error handling.
- Configured a strict business-specific AI system prompt.

### Day 3 - Coding Challenges and Deployment
- Completed Challenge A: Products from data.
- Used an array of objects, forEach(), and createElement().
- Completed Challenge B: Category filter.
- Used filter() and click event listeners.
- Created separate Git commits for both challenges.
- Deployed the website using GitHub Pages.
- Tested both challenges and the chatbot on the live website.

### Day 4 - Testing, Security, and Documentation
- Tested mobile and laptop screen layouts.
- Tested chatbot loading, empty input, and network errors.
- Tested off-topic questions and attempts to override the system prompt.
- Improved the chatbot's response to discount questions.
- Checked frontend code and Git history for exposed API keys.
- Inspected browser network requests for API key exposure.
- Completed the README documentation.

### Day 5 - Presentation Preparation
- Prepare the three required submission links.
- Verify the live website and Render proxy.
- Practice demonstrating both coding challenges.
- Prepare to explain the AI request and response process.
- Complete the instructor's live skill check.

Status: Presentation and skill check pending.

## Personal Reflection

This capstone project helped me bring together the skills I learned throughout Level 2. I built Dirty South Workwear from scratch using HTML, Tailwind CSS, and JavaScript.

One of my biggest challenges was connecting my GitHub repository and getting my local and remote files synchronized. I worked through the problem and successfully pushed my project to GitHub.

Another challenge was making sure my AI chatbot stayed within the business's scope. I improved my system prompt and tested questions about products, prices, discounts, and unrelated topics.

I also learned how to protect an API key by using a backend proxy and Render environment variables instead of placing the key in frontend JavaScript.

This project helped me better understand how frontend development, backend services, APIs, GitHub, and deployment work together.

The development tracker is organized by the assignment's recommended milestones rather than exact calendar dates.

The system prompt for the Dirty South Workwear AI Assistant is located in my proxy-key repository. (https://github.com/TammyAlbinDev/dirty-south-proxy)
