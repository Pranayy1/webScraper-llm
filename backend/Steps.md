Step 1 - it have to get the query from the user
Step 2 - it should check if the user has enough credits/token to hit the endpoint
Step 3 - do some context processing, ehancing or redesigning the query for the better results
Step 4 - check if we have any vector db indexed for the similar query
Step 5 - if the answer is not in the vector db, then the app should do the web search (using the third party service here)
Step 6 - after getting the data from the web search, it should do the post processing on it using a llm 
step 7 - get a best result using the query being asked and web search and then show the result to the user
Step 8 - ask the follow up questions from the user (llm task)
step 8.1 - shows the sources from where the data is fetched (a button - which opens a overlay type of win, showing all the sources)

(task done)