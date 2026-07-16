const readline = require("readline");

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

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function showMenu() {
  console.log("\n===== FILE MANAGER =====");
  console.log("1. Create File");
  console.log("2. Read File");
  console.log("3. Update File");
  console.log("4. Delete File");
  console.log("5. Show All Files");
  console.log("6. Rename File");
  console.log("7. Create Folder");
  console.log("8. Delete Folder");
  console.log("9. Copy File");
  console.log("10. Move File");
  console.log("11. Show File Size");
  console.log("12. Append Content");
  console.log("13. Show File Information");
  console.log("14. Search Text");
  console.log("15. Count Words");
  console.log("16. Show File Extension");
  console.log("17. Count Lines");
  console.log("18. Count Characters");
  console.log("19. Search File By Name");
  console.log("20. List Only Files");
  console.log("21. List Only Folders");
  console.log("22. Exit");

  rl.question("\nEnter your choice: ", handleChoice);
}

function handleChoice(choice) {
  switch (choice) {
    case "1":
      rl.question("Enter file name: ", (fileName) => {
        rl.question("Enter file content: ", (content) => {
          console.log(createFile(fileName, content));
          showMenu();
        });
      });
      break;

    case "2":
      rl.question("Enter file name: ", (fileName) => {
        console.log(readFile(fileName));
        showMenu();
      });
      break;

    case "3":
      rl.question("Enter file name: ", (fileName) => {
        rl.question("Enter new content: ", (content) => {
          console.log(updateFile(fileName, content));
          showMenu();
        });
      });
      break;

    case "4":
      rl.question("Enter file name: ", (fileName) => {
        console.log(deleteFile(fileName));
        showMenu();
      });
      break;

    case "5":
      console.log(showFiles());
      showMenu();
      break;

    case "6":
      rl.question("Enter old file name: ", (oldFileName) => {
        rl.question("Enter new file name: ", (newFileName) => {
          console.log(renameFile(oldFileName, newFileName));
          showMenu();
        });
      });
      break;

    case "7":
      rl.question("Enter folder name: ", (folderName) => {
        console.log(createFolder(folderName));
        showMenu();
      });
      break;

    case "8":
      rl.question("Enter folder name: ", (folderName) => {
        console.log(deleteFolder(folderName));
        showMenu();
      });
      break;

    case "9":
      rl.question("Enter source file name: ", (sourceFile) => {
        rl.question("Enter destination file name: ", (destinationFile) => {
          console.log(copyFile(sourceFile, destinationFile));
          showMenu();
        });
      });
      break;

    case "10":
      rl.question("Enter source file name: ", (sourceFile) => {
        rl.question("Enter destination file name: ", (destinationFile) => {
          console.log(moveFile(sourceFile, destinationFile));
          showMenu();
        });
      });
      break;

    case "11":
      rl.question("Enter file name: ", (fileName) => {
        console.log("File Size:", showFileSize(fileName));
        showMenu();
      });
      break;

    case "12":
      rl.question("Enter file name: ", (fileName) => {
        rl.question("Enter content to append: ", (content) => {
          console.log(appendFile(fileName, content));
          showMenu();
        });
      });
      break;

    case "13":
      rl.question("Enter file name: ", (fileName) => {
        console.log(showFileInfo(fileName));
        showMenu();
      });
      break;

    case "14":
      rl.question("Enter file name: ", (fileName) => {
        rl.question("Enter text to search: ", (searchWord) => {
          console.log(searchText(fileName, searchWord));
          showMenu();
        });
      });
      break;

    case "15":
      rl.question("Enter file name: ", (fileName) => {
        console.log("Total Words:", countWords(fileName));
        showMenu();
      });
      break;

    case "16":
      rl.question("Enter file name: ", (fileName) => {
        console.log("Extension:", showFileExtension(fileName));
        showMenu();
      });
      break;

    case "17":
      rl.question("Enter file name: ", (fileName) => {
        console.log("Total Lines:", countLines(fileName));
        showMenu();
      });
      break;

    case "18":
      rl.question("Enter file name: ", (fileName) => {
        console.log("Total Characters:", countCharacters(fileName));
        showMenu();
      });
      break;

    case "19":
      rl.question("Enter file name to search: ", (fileName) => {
        console.log(searchFileByName(fileName));
        showMenu();
      });
      break;

    case "20":
      console.log(listOnlyFiles());

      rl.question("\nPress Enter to continue...", () => {
        showMenu();
      });
      break;

    case "21":
      console.log(listOnlyFolders());

      rl.question("\nPress Enter to continue...", () => {
        showMenu();
      });
      break;

    case "22":
      console.log("Goodbye!");
      rl.close();
      break;

    default:
      console.log("❌ Invalid Choice!");
      showMenu();
  }
}

showMenu();
