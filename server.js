import express from "express"; // import express library
import  path from "path"; // built-in module > help you create correct file paths

const app = express(); // create instance of express app
const port = 3000; // create variable for the port
const __dirname = import.meta.dirname; // absolute path to the current file

// route handler for GET requests to the root URL
app.get("/", (req, res) => {
	const indexPath = path.join(__dirname, "public", "index.html");
	res.sendFile(indexPath);
});

// route handler for GET requests to /contact
app.get("/contacts", (req, res) => {
	const contactPath = path.join(__dirname, "public", "contact.html");
	res.sendFile(contactPath);
});

app.listen(port, () => {
	console.log(`Server is running at http://localhost:${port}`);
});