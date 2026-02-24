# Weather-app
This Weather App is a clean, responsive web application that allows users to fetch real-time weather data for any city globally. It showcases a modern Glassmorphism design and demonstrates core frontend development skills like asynchronous API handling and DOM manipulation.

Core Functionality
Real-time Data Fetching: Uses the fetch API and async/await syntax to retrieve data from the OpenWeatherMap API.

Interactive Search: Allows users to input a city name and trigger a search via a button click (with a clear-input feature for better UX).

Error Handling: Includes a validation check that alerts the user with "pls enter a valid city name!!!" if the API returns a 404 (not found) code.

Dynamic UI Updates: Once data is fetched, the app updates the innerHTML of various elements to display the city name, temperature, humidity, and wind speed.

Technical Breakdown
1. HTML Structure (index.html)
Semantic Layout: Uses <header>, <main>, and <div> containers to organize content logically.

Dashboard Display: Features a dedicated .display area with placeholders for city details that remain empty until a successful search is performed.

2. JavaScript Logic (script.js)
State Management: Stores the API key and selects DOM elements using document.querySelector for efficient manipulation.

Template Literals: Dynamically constructs the API URL string using backticks to inject variables like ${city} and ${apiKey}.

API Response Parsing: Converts the raw response into a JSON object and accesses nested properties like data.main.temp and data.wind.speed.

3. Modern Styling (style.css)
Glassmorphism Aesthetic: Employs backdrop-filter: blur(10px) and semi-transparent white backgrounds (rgba(255, 255, 255, 0.1)) to create a frosted-glass effect.

Responsive Typography: Uses a professional sans-serif font stack and responsive font sizes for readability.

Micro-interactions: Includes smooth CSS transitions on the button hover and a letter-spacing effect on the header title to provide visual feedback to the user.

Empty State: Uses the CSS :empty pseudo-class and ::before content to show "Search a City" as a placeholder when no data is loaded.
