import { integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const urls = pgTable("urls", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    long_url: text().notNull(),
    short_code: text().notNull().unique(),
    expires_at: timestamp(),
    created_at: timestamp().defaultNow().notNull(),
})

export const clicks = pgTable("clicks", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    url_id: integer().notNull().references(() => urls.id),
    metadata: text().notNull(),
    clicked_at: timestamp().defaultNow().notNull(),
})  

export type Urls = typeof urls.$inferSelect;
export type Clicks = typeof clicks.$inferSelect;