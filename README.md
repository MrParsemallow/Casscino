Assessment Criteria and To-Dos
What your submission must be capable of: (60p)
Not implementing one of these requirements at all leads to your project being assessed with 0 points in total.

Everything was submitted correctly (no node_modules, easy but detailed enough description for the lecturer how to start the project and test it, list of which criteria have been implemented and which not, credentials for your database so that I can login are included, credentials for two users - one with and one without Admin rights are included, project works if I run an npm install & node app.js - I will NOT fix your projects, and so on) (0p this is mandatory and has to be inside a README.md file)

Users can be: displayed, added, updated & deleted (10p)✔
Nice overall design that is consistent throughout all views and appealing to a user (refer to the examples of Lecture #1 and follow design best-practices) (5p)✔
New users can register themselves and the password is saved encrypted in the database (5p)✔
Users can log in and log out (using JWT) (5p)✔
Only users with the role "Administrator" can change data. Only "Administrators" can delete profiles of all users. Normal users can only edit their own profile. (5p)✔
There are at least 4 other tables (entities) in correspondence with the users that also have their own model, controller and views implemented. Connections between the entities follow an ER-diagram relationship. (10p)✔
(e.g. if you have users and a Pokémon design you could add the same thing we did with the users for Pokémon and then add one more view that shows which users have which Pokémon in their team)
Have at least a model, view, and controller for two of those other tables -> even if those are just getting the data from the table and display it in the view. For the other tables it's okay if you just want to join them using SQL. That depends on your project and what you want to do.
There is a chat with different rooms and users can switch between rooms. (5p)✔
Everything works as expected and there are no unhandled errors (server cannot crash, no "Internal Server Error" or EJS error messages, etc.) or blank pages (5p)✔
Project is hosted online via Campus Cloud, works, and is shared with the lecturer with the correct rights to start and stop it (UAS Node.js Hosting Service) (10p)✔
Optional Criteria: (50p)
User experience: The project should have a user-friendly interface that is easy to navigate and understand (self-explaining!). Design should be visually appealing, creative, and functional. (5p)✔
Documentation: functions have comments that explain what the function does so that you still know what your code does if you read it in one year (5p)✔
All errors are handled with proper error handling capabilities and users get at least a nice/funny "404 not found" page (5p) ✔
Code follows naming conventions, is tidied up, clean and self-explanatory even when someone else reads it (5p)✔
Picture upload works and uses UUID (5p)✔
##### we are using the userid for that, we are using cloudinary for image upload
Users can upload/update their profile pictures, old pictures are deleted, and the new relation between user and picture is saved in the database. (5p)✔
The chat uses the full name of the user when logged in and else „guest”.  (5p)✔ 
##### we are using just the username is better in our case
JWT passed in the HTTP header and not in cookies (5p)❌
##### not good reason for that tried that
Only administrators can view all user data. Users can only see which other users exist as well as their "public" profiles (5p)✔
##### in our case users can only see their profile pic
Users can delete their own profile via soft-delete (e.g.: deleted = true) (5p) ❌


## How to start!!

### npm install 
### node app.js
### http://localhost:3000

## Login credentials:

### Admin


### User
#### Username: bomb
#### Password: bomb

### Project Info

#### This Project is a Casino Website you can play Blackjack, Slots and you have a Spinning Wheel.
#### You start with 100 euros on the creation of a new Account. You cannot add more money from other sources and you can also spend your money in the shop.

## Github repository
#### https://git.nwt.fhstp.ac.at/ssc-s25/ss2025_ssc_group14 main branch 