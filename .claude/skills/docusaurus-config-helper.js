module.exports = async ({ default_api, context, command, logger }) => {
  const configFilePath = "ai_driven_book/docusaurus.config.ts";

  logger.log(`Attempting to read Docusaurus config from: ${configFilePath}`);

  try {
    const fileContent = await default_api.Read({ file_path: configFilePath });
    logger.log("Docusaurus config file content:");
    logger.log(fileContent);
    logger.log("Skill 'docusaurus-config-helper' executed: Docusaurus config read successfully.");
  } catch (error) {
    logger.error(`Error reading Docusaurus config: ${error.message}`);
    logger.log("Skill 'docusaurus-config-helper' failed to read Docusaurus config.");
  }
};
