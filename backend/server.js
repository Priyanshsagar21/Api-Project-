// run server
 
const app = require("./src/app");
const connectDB = require("./src/db/db");
require("dotenv").config();

connectDB()
app.listen(1207,() => {
    console.log(
        "             server run on port 1207"
    );
    console.log("click===>>>","http://localhost:1207/");
    
}); 
 