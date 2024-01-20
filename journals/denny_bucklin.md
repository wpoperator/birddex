
***

#### Day X - Date: 01/17/2024

##### Tasks/Issues:



##### Progress:

Something

##### Next Steps:

Something else

##### Blockers:

anything

***

#### Day 6 - Date: 01/22/2024

##### Tasks/Issues:

On Friday I stayed up late researching front end auth and I discovered the solution. I'm ready to correct Landing.jsx.

##### Progress:

Something

##### Next Steps:

Something else

##### Blockers:

anything

***

#### Day 5 - Date: 01/19/2024

##### Tasks/Issues:

I completed the JWT implementation docs and submitted the MR last night. My app is running again after a reclone from main.

I didn't get any coding in yesterday, but we should be able to start pairing today.

##### Progress:

I added login and signup logic to the landing page today. We still need to handle errors and perform redirects.

We divvied up some of the outstanding issues. I created an issue to complete error handling.

_I was able to use simple if/else logic to provide a single function to sign in or sign up. I discovered that the POST /token api doesn't take a json, its a `x-www-form-urlencoded`, so we'll need to update the README._

_During after-hours reasearch, I learned that I should use `credentials: 'include'` in the fetchConfig so that the login token can be accessed. I skipped the heading "Getting tokens from HTTP-only cookies" on the JWTdown guide, planning to return later. That ended up creating lots of wasted time._

##### Next Steps:

Complete redirects and move on.

##### Blockers:

Need to create issues and divide the work. Need CI/CD training and testing training.

***

#### Day 4 - Date: 01/18/2024

##### Tasks/Issues:

We're using "user" to mean "user login account" and "bird" to mean "a specific species of bird". Should we create a universal language section in the Readme?

I have merge requests in the pipeline today and we start Landing page frontend work.

##### Progress:

We started off planning to complete the landing page including login/logout logic today. I suggested we use mob programming on this step to get everyone's feet wet in frontend. We were able to create the frontend landing page, but still need to implement api calls and complete the css.

I suggested we cancel the sprint and complete the current issue, then begin pair programming tomorrow.

As the end of the night came around, my birddex project failed. npm repeatedly failed at updating when starting the frontend app, apparently due to already existing files. I tried deleting the node_modules folder and restarting Docker, but eventually I had to delete my local repository and reclone.

_You need a space between variable and data in YAML!_

##### Next Steps:

Finish Login page and separate into pairs.

##### Blockers:

Need CI/CD training and testing training.
***

#### Day 3 - Date: 01/17/2024

##### Tasks/Issues:

Start the JWTdown backend work. Mob programming to complete the process.

##### Progress:

I added the birddex-db to our project. There was a stumbling block trying to get the DATABASE_URL working. Once we identified the proper format, it initialized perfectly.



##### Next Steps:
Finish Auth

##### Blockers:
None at the moment
***

#### Day 2 - Date: 01/16/2024

##### Tasks/Issues:

Create and lay the groundwork for Project Gamma.

##### Progress:

Completed JWTdown tutorial. Started Backend issues and made a roadmap for backend build.

_I noticed that I can pass back an AccountOutWithPassword to the get(username) function, and the caller can turn it into an AccountOut if needed._

##### Next Steps:

Start the JWTdown backend.

##### Blockers:

None at the moment.
***
