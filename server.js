const express = require("express");
const axios = require("axios");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Vehicle Maintenance MicroService Running");
});

app.get("/depot", async (req, res) => {
    try {
        console.log("TOKEN:", req.headers.authorization);

        const response = await axios.get("http://20.207.122.201/evaluation-service/depots",
            {
                headers: {
                    Authorization: req.headers.authorization
                }
            }
        );

        res.json(response.data);
    } catch (error) {
        console.log(error.response?.data || error.message);
        res.status(401).send(error.response?.data || "Auth Error");
    }
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
    

});