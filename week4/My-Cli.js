const { Command } = require("commander");
const fs = require("node:fs");
const program = new Command();

// program
//   .command("Split")
//   .argument("<string>")
//   .option("-s, --separator <char>")
//   .action((name, options) => {
//     const msg = `Hello ${name}`;
//     console.log(options.upper ? msg.toUpperCase : msg);
//   });
// program.parse();

// program.option("--first").option("-s, --separator <char>").argument("<string>");
// program.parse();
// const options = program.opts();
// const limit = options.first ? 1 : undefined;
// console.log(program.args[0].split(options.separator, limit));

// count the number of lines from a file
program
  .name("Counter")
  .description("CLI to do the file based tasks!")
  .version("0.0.1");

program
  .command("count")
  .description("Count the number of lines /or words in a file!")
  .argument("<file>, file to count")
  .action((file) => {
    fs.readFile(file, "utf8", (err, data) => {
      if (err) {
        console.log(err);
      } else {
        // const lines = data.split("\n").length;
        // console.log(`There are ${lines} lines in ${file}`);
        const words = data.split(" ").length;
        console.log(`There are ${words} words in ${file}`);
      }
    });
  });
program.parse();
