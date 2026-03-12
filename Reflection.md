1- What is the difference between res.send() and res.sendFile()? When would you use one over the other?

In Express.js, res.send() is used to send data such as text, HTML, JSON, or objects directly in the HTTP response, while res.sendFile() is used to send a file from the server’s filesystem to the client. You would use res.send() for API responses or dynamic content, and res.sendFile() when serving static files like HTML pages, images, or PDFs.

2- In Node.js, the Node.js Path Module is necessary when serving files because it creates absolute and cross-platform file paths.

If we use a relative path like 'public/index.html', the server may fail to locate the file depending on where the script is executed from, since the working directory can change. Using path.join(__dirname, 'public', 'index.html') ensures the server always resolves the correct file location and avoids errors caused by different operating systems or incorrect working directories.

3- How would you add a third page (e.g., a menu page) to this server? What steps would you take?

To add a third page in Express.js, first create a new HTML file such as menu.html inside the public folder. Then add a new route in the server that sends this file using res.sendFile() with the Node.js Path Module to build the correct path. For example, create app.get('/menu', (req, res) => { res.sendFile(path.join(__dirname, 'public', 'menu.html')); });. Finally, restart the server and visit /menu in the browser to verify the page loads.