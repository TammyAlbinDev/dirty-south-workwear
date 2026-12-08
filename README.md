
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
