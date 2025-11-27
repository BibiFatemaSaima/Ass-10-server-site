const express = require("express");
const cors = require("cors");

const app = express();
const port = 3000;

app.use(cors())
app.use(express.json())

// const users = [
//     {id: 1, name:'saima',email:'sa@gmail.com' }
// ]
const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = "mongodb+srv://simpleDBUser:HPDXmyoXclUDV9gm@cluster0.za28cg0.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
serverApi: {
version: ServerApiVersion.v1,
strict: true,
deprecationErrors: true,
}
});

async function run() {
try {
// Connect the client to the server (optional starting in v4.7)
await client.connect();
app.get("/", (req, res) => {
res.send("Hello World!");
});

app.listen(port, () => {
console.log(`server is listening on port ${port}`);
});
await client.db("admin").command({ ping: 1 });
console.log("Pinged your deployment. You successfully connected to MongoDB!");
} finally {

}
}
run().catch(console.dir);