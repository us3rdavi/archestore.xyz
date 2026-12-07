const fs = require('fs')

module.exports = {

    run: (client) => {

        client.setMaxListeners(60);

        fs.readdirSync('./events/').forEach(local => {
            const eventFiles = fs.readdirSync(`./events/${local}`).filter(arquivo => arquivo.endsWith('.js'))
        for (const file of eventFiles) {
            const event = require(`../events/${local}/${file}`);

            if (event.once) {
                client.once(event.name, (...args) => event.run(...args, client));
            } else {
                client.on(event.name, (...args) => event.run(...args, client));
            }
        }
    })
}
}