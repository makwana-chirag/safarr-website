"use strict";

const cspell = require("cspell-lib");
const fs = require("fs");
const path = require("path");

const settingsFile = "cspell.json";

async function getSettings() {
  try {
    const fileContent = fs.readFileSync(settingsFile, "utf-8");
    const fileSettings = JSON.parse(fileContent);

    return cspell.mergeSettings(cspell.getDefaultSettings(), fileSettings);
  } catch {
    return cspell.getDefaultSettings();
  }
}

async function checkFile(file, settings) {
  const diff = await danger.git.diffForFile(file);
  if (!diff) {
    return { file, typos: [] };
  }

  const sourceLines = diff.after.split("\n");
  const addedLines = diff.added.split("\n").map((line) => line.substring(1));
  const ext = path.extname(file);
  const languageIds = cspell.getLanguagesForExt(ext);
  const mergedSettings = cspell.mergeSettings(settings, {
    source: { name: file, filename: file },
  });

  const lineTypos = await Promise.all(
    addedLines.map(async (line) => {
      const lineSettings = cspell.constructSettingsForText(
        mergedSettings,
        line,
        languageIds
      );
      const info = await cspell.checkText(line, lineSettings);
      const items = info.items.filter((item) => item.isError);

      return items.map((item) => ({
        line: sourceLines.indexOf(line) + 1,
        col: item.startPos,
        text: item.text,
      }));
    })
  );

  const typos = lineTypos.flat();
  return { file, typos };
}

function describeInfo(info) {
  return (
    `Typos in ${info.file}\n\n| Position (Line:Col) | Word |\n| --- | --- |\n` +
    info.typos
      .map((typo) => `| ${typo.line}:${typo.col} | ${typo.text} |`)
      .join("\n")
  );
}

/**
 * This plugin checks the spelling in code and reports any error as markdown PR comment.
 */
async function gitSpellcheck() {
  const settings = await getSettings();
  let files = [...danger.git.modified_files, ...danger.git.created_files];

  const fileContent = fs.readFileSync(settingsFile, "utf-8");
  const fileSettings = JSON.parse(fileContent);
  const { ignorePaths } = fileSettings;

  ignorePaths.forEach((fileToRemove) => {
    files = files.filter((file) => !file.includes(fileToRemove));
  });

  const fileInfos = await Promise.all(
    files.map((file) => checkFile(file, settings))
  );

  const fileInfosWithTypo = fileInfos.filter((info) => info.typos.length > 0);

  if (fileInfosWithTypo.length > 0) {
    const typoDescription = fileInfosWithTypo.map(describeInfo).join("\n\n");
    warn("😡 There seems to be some typos");
    markdown(typoDescription);
  }
}

exports.gitSpellcheck = gitSpellcheck;
