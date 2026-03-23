import express from 'express';

const app = express();

// app.get('/', (req, res) => { 
//     res.send('Server is running');
// });

//  Get  a list of five jocks

app.get('/jocks', (req, res) => {
    const jocks = [
        {
            id: 1,
            title: "Why don't scientists trust atoms?",
            content: "Because they make up everything!"
        }, {
            id: 2,
            title: "Why did the bicycle fall over?",
        content: "Because it was two-tired!"
    }, {
        id: 3,
        title: "Why did the scarecrow win an award?",
        content: "Because he was outstanding in his field!"
    }, {
        id: 4,
        title: "Why don't skeletons fight each other?",
        content: "They don't have the guts!"
    }, {
        id: 5,
        title: "What do you call a fake noodle?",
        content: "An impasta!"
    }];
    res.send(jocks);
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server at http://localhost:${port}`);
}); 