////////////////////////////////////
//           APM GROUP            //
//             2025               //
////////////////////////////////////
const fs = require('fs');
const path = require('path');

module.exports = {
  name: 'update',
  description: 'Met à jour la version des clients',
  options: [
    {
      type: 3,
      name: "version",
      description: "La nouvelle version",
      required: true,
    },
  ],
  run: async (client, interaction) => {
    const isDeveloper = client.config.développeurs.includes(interaction.user.id);
    if (!isDeveloper) {
      return interaction.reply({ content: `\`❌\` 〃 Tu ne fais pas partie des développeurs !`, ephemeral: true });
    }

    const newVersion = interaction.options.getString('version');

    const configPath = path.join(__dirname, '../../config.js');
    const config = require(configPath);
    config.version = newVersion;
    fs.writeFileSync(configPath, `module.exports = ${JSON.stringify(config, null, 2)};`);

    const updateDir = path.join('/root', 'Update');
    if (!fs.existsSync(updateDir)) {
      fs.mkdirSync(updateDir, { recursive: true });
    }

    const versionFilePath = path.join(updateDir, 'version.js');
    const versionFileContent = `module.exports = { version: "${newVersion}" };`;
    fs.writeFileSync(versionFilePath, versionFileContent);

    interaction.reply({
      content: `La version des bots perso est désormais : \`${newVersion}\``,
      ephemeral: true,
    });
  }
};
