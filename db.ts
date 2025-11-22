import { Snowflake } from "discord.js"

type EventDetails = {
    name: string,
    timestamp: number,
}

class DB {
    private storage: Map<Snowflake, EventDetails>

    private constructor() {
        this.storage = new Map()
    }

    public getInstance(): DB {
        return DB.instance
    }

    public insert(id: Snowflake, name: string, timestamp: number): void {
        this.storage.set(id, { name, timestamp })
    }

    public query(id: Snowflake): EventDetails | undefined {
        return this.storage.get(id)
    }
}

export default ;