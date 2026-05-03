import express from "express";
import { tavily } from '@tavily/core';
import { GoogleGenAI, Type } from "@google/genai";
import { prompttemplate, Systemprompt } from "./prompt";
// import z from "zod"

const app = express()
app.use(express.json());

const client = tavily({ apiKey: process.env.tavily });



app.post("/signup", async(req, res)=>{



});

app.post("/signin", async(req, res)=>{


});


//past coversation get

app.get("/conversation", async(req, res)=>{


});



//single conversation history
app.get("/conversations/:id", async(req, res)=>{


});




app.post("/ask", async (req, res) => {

    const query = req.body?.query;

    if (!query) {
        res.status(400).json({ error: "Query is required" });
        return;
    }

    //check if the user has enough credits/token to hit the endpoint (step 2 - require db and credit system)


    //step 3 (pre-processing the user query and ehancing it according to the app - will do later)

    //step 4 (after db is created and frequestly asked thing is indexed there)


    // step 5 (Web searching - third party app)
    const webResponse = await client.search(query, {
        searchDepth: "advanced"
    });

    const response = webResponse.results;



    //step 6

    const prompt = prompttemplate.replace("{{WEB_SEARCH_RESULTS}}", JSON.stringify(response, null, 2)).replace("{{USER_QUERY}}", query);

    const genAI = new GoogleGenAI({ apiKey: process.env.ai });
    const model = 'gemini-3-flash-preview'; // Or 'gemini-1.5-pro'

    const results = await genAI.models.generateContentStream({
        model,
        contents: [
            {
                role: 'user',
                parts: [
                    {
                        text: Systemprompt + `Use the following search results to answer the question.\n\n### Search Results\n${JSON.stringify(response, null, 2)}\n\n### Question\n${query}`,
                    },
                ],
            },
        ],
        // config: {
        //     responseMimeType: "application/json",
        //     responseSchema: {
        //         type: Type.OBJECT,
        //         properties: {
        //             followUps: {
        //                 type: Type.ARRAY,
        //                 items: {
        //                     type: Type.STRING,
        //                 },
        //             },
        //             answer: {
        //                 type: Type.STRING,
        //             }
        //         },
        //         required: ["followUps", "answer"]
        //     }
        // }
    });

    // const answer = results.text;
    res.header('Cache-Control', 'no-cache');
    res.header('Content-Type', 'text/event-stream');

    for await (const textpart of results) {
        res.write(textpart.text);
    }

    res.write("\n<SOURCES>\n")


// step 7 (stream the sources)

    for (const chunk of response) {
        res.write(JSON.stringify({ url: chunk.url, title: chunk.title }) + "\n");
    }

    res.write("</SOURCES>")

    res.end();



});


app.post("/ask/follow_up", async (req, res)=>{

    //step 1  get the existing chat from the  db,
    //step 2 forward the full history to the llm
    //step 3 stream the response to the user.
    
    const userQuery = req.body.query;
    if(!userQuery){
        res.status(400).json({error: "Query is required"});
        return;
    }


    const response = await fetch("http://localhost:3000/conversation", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ query: userQuery }),
    });
    const data = await response.json();
    res.json(data);
})






app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});
