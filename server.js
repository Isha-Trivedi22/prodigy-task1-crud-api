const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());
let users = [];

app.get("/", (req, res) => {
    res.send("Task 1 CRUD API is running");
});

app.get("/users", (req, res) => {
    res.json(users);
});

app.post("/users", (req, res) => {

    const { name, email, age } = req.body;

    if (!name || !email || !age) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }
if (!email.includes("@")) {
    return res.status(400).json({
        message: "Invalid email format"
    });
}




    const newUser = {
        id: users.length + 1,
        name,
        email,
        age
    };

    users.push(newUser);

    res.status(201).json({
        message: "User created successfully",
        user: newUser
    });
});

app.get("/users/:id", (req, res) => {

    const user = users.find(
        u => u.id == req.params.id
    );

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.json(user);
});

app.put("/users/:id", (req, res) => {

    const user = users.find(
        u => u.id == req.params.id
    );

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    user.name = req.body.name;
    user.email = req.body.email;
    user.age = req.body.age;

    res.json({
        message: "User updated successfully",
        user
    });
});

app.delete("/users/:id", (req, res) => {
    const userIndex = users.findIndex(
        u => u.id == req.params.id
    );

    if (userIndex === -1) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    users.splice(userIndex, 1);

    res.json({
        message: "User deleted successfully"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});