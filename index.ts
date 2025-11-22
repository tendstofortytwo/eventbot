import { Client, GatewayIntentBits, Events } from 'discord.js'

const client = new Client({
    intents: [ GatewayIntentBits.GuildScheduledEvents ],
})

client.on(Events.ClientReady, readyClient => {
    console.log(`logged in as ${readyClient.user.tag}`)
})

client.on(Events.GuildScheduledEventCreate, ln => {
    const start = ln.scheduledStartTimestamp
    if (!start) return

    const thing = ln.id
})