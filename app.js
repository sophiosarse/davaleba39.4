const express = require('express');
const app = express();
let isMaintenance = true;
app.use((req, res, next) => {
    if (isMaintenance){
        return res.send("სერვერზე მიმდინარეობს განახლება, სცადეთ მოგვიანებით");
    }
    next();
});
app.get('/hello', (req, res) => {
    res.send("Hello World");
});
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});