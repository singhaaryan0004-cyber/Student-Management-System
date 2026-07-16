const fs = require("fs");
const path = require("path");

// Create File
function createFile(fileName, content) {
  fs.writeFileSync(fileName, content);

  return "File created successfully.";
}

// Read File
function readFile(fileName) {
  if (fs.existsSync(fileName)) {
    const data = fs.readFileSync(fileName, "utf8");

    return data;
  } else {
    return "File does not exist.";
  }
}

// Update File
function updateFile(fileName, content) {
  if (fs.existsSync(fileName)) {
    fs.writeFileSync(fileName, content);

    return "File updated successfully.";
  } else {
    return "File does not exist.";
  }
}

// Delete File
function deleteFile(fileName) {
  if (fs.existsSync(fileName)) {
    fs.unlinkSync(fileName);

    return "File deleted successfully.";
  } else {
    return "File does not exist.";
  }
}

// Show All Files
function showFiles() {
  return fs.readdirSync(".");
}

// Rename File
function renameFile(oldFileName, newFileName) {
  if (fs.existsSync(oldFileName)) {
    fs.renameSync(oldFileName, newFileName);

    return "File renamed successfully.";
  } else {
    return "File does not exist.";
  }
}

// Create Folder
function createFolder(folderName) {
  if (!fs.existsSync(folderName)) {
    fs.mkdirSync(folderName);

    return "Folder created successfully.";
  } else {
    return "Folder already exists.";
  }
}

// Delete Folder
function deleteFolder(folderName) {
  if (fs.existsSync(folderName)) {
    fs.rmdirSync(folderName);

    return "Folder deleted successfully.";
  } else {
    return "Folder does not exist.";
  }
}

// Copy File
function copyFile(sourceFile, destinationFile) {
  if (fs.existsSync(sourceFile)) {
    fs.copyFileSync(sourceFile, destinationFile);

    return "File copied successfully.";
  } else {
    return "Source file does not exist.";
  }
}

// Move File
function moveFile(sourceFile, destinationFile) {
  if (fs.existsSync(sourceFile)) {
    fs.renameSync(sourceFile, destinationFile);

    return "File moved successfully.";
  } else {
    return "Source file does not exist.";
  }
}

// File Size
function showFileSize(fileName) {
  if (fs.existsSync(fileName)) {
    const stats = fs.statSync(fileName);

    return stats.size;
  } else {
    return "File does not exist.";
  }
}

// Append Content
function appendFile(fileName, content) {
  if (fs.existsSync(fileName)) {
    fs.appendFileSync(fileName, "\n" + content);

    return "Content appended successfully.";
  } else {
    return "File does not exist.";
  }
}

// File Information
function showFileInfo(fileName) {
  if (fs.existsSync(fileName)) {
    const stats = fs.statSync(fileName);

    return {
      fileName: fileName,
      size: stats.size,
      created: stats.birthtime,
      modified: stats.mtime,
      isFile: stats.isFile(),
      isDirectory: stats.isDirectory(),
    };
  } else {
    return "File does not exist.";
  }
}

// Search Text
function searchText(fileName, searchWord) {
  if (fs.existsSync(fileName)) {
    const data = fs.readFileSync(fileName, "utf8");

    if (data.includes(searchWord)) {
      return "Text Found.";
    } else {
      return "Text Not Found.";
    }
  } else {
    return "File does not exist.";
  }
}

// Count Words
function countWords(fileName) {
  if (fs.existsSync(fileName)) {
    const data = fs.readFileSync(fileName, "utf8");

    const words = data.trim().split(/\s+/);

    return words.length;
  } else {
    return "File does not exist.";
  }
}

// File Extension
function showFileExtension(fileName) {
  if (fs.existsSync(fileName)) {
    if (fs.lstatSync(fileName).isDirectory()) {
      return "This is a folder.";
    }

    return path.extname(fileName);
  } else {
    return "File does not exist.";
  }
}

// Count Lines
function countLines(fileName) {
  if (fs.existsSync(fileName)) {
    const data = fs.readFileSync(fileName, "utf8");

    if (data.trim() === "") {
      return 0;
    }

    return data.split("\n").length;
  } else {
    return "File does not exist.";
  }
}

// Count Characters
function countCharacters(fileName) {
  if (fs.existsSync(fileName)) {
    const data = fs.readFileSync(fileName, "utf8");

    return data.length;
  } else {
    return "File does not exist.";
  }
}

// Search File By Name
function searchFileByName(fileName) {
  const files = fs.readdirSync(".");

  return files.filter((file) =>
    file.toLowerCase().includes(fileName.toLowerCase()),
  );
}

// List Only Files
function listOnlyFiles() {
  const items = fs.readdirSync(".");

  return items.filter((item) => fs.lstatSync(item).isFile());
}

// List Only Folders
function listOnlyFolders() {
  const items = fs.readdirSync(".");

  return items.filter((item) => fs.lstatSync(item).isDirectory());
}

module.exports = {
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
};
