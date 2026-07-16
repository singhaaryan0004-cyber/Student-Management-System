const express = require("express");

const {
  createFile,
  readFile,
  updateFile,
  deleteFile,
  showFiles,
  renameFile,
  createFolder,
  deleteFolder,
  copyFile,
  moveFile,
  showFileSize,
  showFileInfo,
  appendFile,
  searchText,
  countWords,
  showFileExtension,
  countLines,
  countCharacters,
  searchFileByName,
  listOnlyFiles,
  listOnlyFolders,
} = require("./fileManager");

const app = express();

app.use(express.json());

// Home
app.get("/", (req, res) => {
  res.send("🚀 File Manager API is Running...");
});

// Show All Files
app.get("/files", (req, res) => {
  const files = showFiles();
  res.json(files);
});

// Create File
app.post("/create-file", (req, res) => {
  const { fileName, content } = req.body;

  createFile(fileName, content);

  res.json({
    message: "✅ File created successfully.",
  });
});

app.listen(3000, () => {
  console.log("✅ Server running at http://localhost:3000");
});
