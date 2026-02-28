# **App Name**: GradeFlow

## Core Features:

- Student and Assignment Management UI: Interactive web forms for users to input student names, assignment details (names, weights, scores), and define custom grading scales. All data is ephemeral and resets upon page refresh, aligning with the initial CLI specification.
- Weighted Grade Calculation: Backend logic to process submitted student and assignment data, applying weighted calculations to determine final scores and letter grades.
- GPA/Grade Report Display: Clean and structured web interface to display calculated final grades, letter equivalents, and GPA for each student.
- Input Validation & Error Handling: Client-side and server-side validation to prevent non-numeric inputs and ensure all necessary data fields are correctly populated before calculation.
- Dynamic Grading Scale Configuration: Allow users to dynamically adjust the ranges for letter grades (e.g., what percentage constitutes an 'A', 'B', etc.), ensuring flexibility for different courses.
- AI 'What-If' Score Tool: A generative AI tool that, given a student's current progress and remaining assignments, suggests hypothetical scores needed on future work to achieve a desired final grade.
- In-Session Data Storage: Temporarily store all entered student and assignment data within the browser session (e.g., using `sessionStorage` or component state) to persist through minor navigations within the app, but data will not be saved permanently across sessions.

## Style Guidelines:

- Primary color: #6666B3 (RGB: 102, 102, 179). A calming blue-violet, suggesting intelligence and professionalism for core interactive elements.
- Background color: #EFEFF6 (RGB: 239, 239, 246). A very light, desaturated blue-violet hue for a clean and unobtrusive base.
- Accent color: #4DA8F5 (RGB: 77, 168, 245). A vibrant, brighter blue, analogous to the primary, for calls-to-action and important highlights.
- Headline font: 'PT Sans' (sans-serif) for its modern yet personable character. Body text font: 'Inter' (sans-serif) for high legibility and a neutral, objective feel in data display.
- Use clear, intuitive line-based icons for actions like 'add student,' 'configure settings,' and 'calculate,' maintaining a focused and minimalist aesthetic.
- Implement a clean, card-based responsive layout, providing ample white space to ensure form fields are easy to navigate and results are clearly presented.
- Subtle visual feedback animations for user interactions such as form submissions, data updates, and error notifications to enhance user experience without distraction.