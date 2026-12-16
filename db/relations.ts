import { defineRelations } from "drizzle-orm";
import * as schema from "./schema.js";

export const relations = defineRelations(schema, (r) => ({
    urls: {
        clicks: r.many.clicks(),
    },
    clicks: {
        url: r.one.urls({
            from: r.clicks.url_id,
            to: r.urls.id
        })
    }
}));