# INFR3120 Fall 2026 Project

## Campus Event System

For our project, we made a website where students can find out about events happening on campus. Students can add their own events and edit or delete them if they need to make changes. The events are saved in a MongoDB database.

For Part 2, we changed the frontend to Angular and kept Express.js for the backend. The frontend and backend are now deployed separately on Render.

## Tools Used

We used Node.js and Express.js for the backend, Angular for the frontend, and Bootstrap for styling. MongoDB and Mongoose were used for the database. We also used GitHub to manage our project files and Render to deploy the website.

## How to Run

To run the backend, download the project from GitHub and open the `Fall26Project/backend` folder. Run `npm install` to install the packages. You will also need a `.env` file containing the `DB_KEY` MongoDB connection string. After that, run `npm start`.

To run the Angular frontend locally, open the `Fall26Project/frontend` folder, run `npm install`, and then run `npm start`. The frontend can then be opened at `http://localhost:4200`.

When running the project locally, the frontend API URL needs to point to the backend being used.

The `.env` file should not be uploaded to GitHub because it contains the database password.

## Deployment

We used Render to deploy the backend and Angular frontend separately.

The backend uses `Fall26Project/backend` as the root directory, with `npm install` as the build command and `npm start` as the start command. The MongoDB connection string is stored in Render using the `DB_KEY` environment variable.

The frontend uses `Fall26Project/frontend` as the root directory, with `npm install && npm run build` as the build command. We also updated the Angular event service so it connects to the deployed backend instead of localhost.

Backend: https://infr3120-campus-events.onrender.com/

Frontend: https://infr3120-campus-frontend.onrender.com/

## Testing

We tested the website after deploying the Angular frontend and Express backend on Render. We checked that users could register, log in, log out, and create events. We also tested editing and deleting events to make sure users could only make changes to their own events.

During testing, we had a few problems with registration, login sessions, and page routing. We fixed the missing authentication packages, updated the registration code, changed the session settings, and added a rewrite rule on Render to fix the 404 error. We tested everything again after making these changes, and the website worked properly.

## Group Contributions

Joshua worked on the backend, database, event functions, and authentication system. Devin worked on the frontend, styling, migrating the frontend to Angular, and converting the backend to a JSON API. Zohaib worked on deploying the backend and frontend on Render, connecting the frontend to the backend, fixing deployment and authentication issues, testing the website, and updating the README.
