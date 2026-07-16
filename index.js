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

// Test Route
app.get("/", (req, res) => {
  res.send("File Manager API is running");
});

// 1. Create File
app.post("/create-file", (req, res) => {
  const { fileName, content } = req.body;

  createFile(fileName, content);

  res.json({
    message: "File created successfully",
  });
});

// 2. Read File
app.get("/read-file/:fileName", (req, res) => {
  const data = readFile(req.params.fileName);

  res.json({
    content: data,
  });
});

// 3. Update File
app.put("/update-file", (req, res) => {
  const { fileName, content } = req.body;

  updateFile(fileName, content);

  res.json({
    message: "File updated successfully",
  });
});

// 4. Delete File
app.delete("/delete-file/:fileName", (req, res) => {
  deleteFile(req.params.fileName);

  res.json({
    message: "File deleted successfully",
  });
});

// 5. Show All Files
app.get("/files", (req, res) => {
  const files = showFiles();

  res.json(files);
});

// 6. Rename File
app.put("/rename-file", (req, res) => {
  const { oldFileName, newFileName } = req.body;

  renameFile(oldFileName, newFileName);

  res.json({
    message: "File renamed successfully",
  });
});

// 7. Create Folder
app.post("/create-folder", (req, res) => {
  createFolder(req.body.folderName);

  res.json({
    message: "Folder created successfully",
  });
});

// 8. Delete Folder
app.delete("/delete-folder/:folderName", (req, res) => {
  deleteFolder(req.params.folderName);

  res.json({
    message: "Folder deleted successfully",
  });
});

// 9. Copy File
app.post("/copy-file", (req, res) => {
  const { sourceFile, destinationFile } = req.body;

  copyFile(sourceFile, destinationFile);

  res.json({
    message: "File copied successfully",
  });
});

// 10. Move File
app.post("/move-file", (req, res) => {
  const { sourceFile, destinationFile } = req.body;

  moveFile(sourceFile, destinationFile);

  res.json({
    message: "File moved successfully",
  });
});

// 11. File Size
app.get("/file-size/:fileName", (req, res) => {
  const size = showFileSize(req.params.fileName);

  res.json({
    size,
  });
});

// 12. Append Content
app.put("/append-file", (req, res) => {
  const { fileName, content } = req.body;

  appendFile(fileName, content);

  res.json({
    message: "Content added successfully",
  });
});

// 13. File Information
app.get("/file-info/:fileName", (req, res) => {
  const info = showFileInfo(req.params.fileName);

  res.json(info);
});

// 14. Search Text
app.post("/search-text", (req, res) => {
  const { fileName, searchWord } = req.body;

  const result = searchText(fileName, searchWord);

  res.json({
    result,
  });
});

// 15. Count Words
app.get("/count-words/:fileName", (req, res) => {
  const result = countWords(req.params.fileName);

  res.json({
    words: result,
  });
});

// 16. Extension
app.get("/extension/:fileName", (req, res) => {
  const result = showFileExtension(req.params.fileName);

  res.json({
    extension: result,
  });
});

// 17. Count Lines
app.get("/count-lines/:fileName", (req, res) => {
  const result = countLines(req.params.fileName);

  res.json({
    lines: result,
  });
});

// 18. Count Characters
app.get("/count-characters/:fileName", (req, res) => {
  const result = countCharacters(req.params.fileName);

  res.json({
    characters: result,
  });
});

// 19. Search File
app.get("/search-file/:fileName", (req, res) => {
  const result = searchFileByName(req.params.fileName);

  res.json(result);
});

// 20. List Only Files
app.get("/only-files", (req, res) => {
  const result = listOnlyFiles();

  res.json(result);
});

// 21. List Only Folders
app.get("/only-folders", (req, res) => {
  const result = listOnlyFolders();

  res.json(result);
});

// Server Start
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
