"use strict";
// CPSY 300 Team Project, Phase 3 — GIVEN CODE. Copy this file into your repository exactly where the starter
// zip puts it. You may change it, but explain any change in your report.
Object.defineProperty(exports, "__esModule", { value: true });
exports.toReview = toReview;
exports.storeReview = storeReview;
// Takes each review off the Service Bus queue "reviews", asks Azure AI Language what the comment
// means (Phase 3), and stores the review with that answer in Cosmos DB.
// The web app only drops the review on the queue and answers the visitor straight away;
// this function does the slow part.
const functions_1 = require("@azure/functions");
const store_1 = require("../lib/store");
const language_1 = require("../lib/language");
// The message body arrives as bytes, a string or an object, depending on how it was sent.
function readBody(message) {
    try {
        if (Buffer.isBuffer(message))
            return JSON.parse(message.toString("utf8"));
        if (typeof message === "string")
            return JSON.parse(message);
        if (message && typeof message === "object")
            return message;
    }
    catch { /* not JSON */ }
    return null;
}
function toReview(body, messageId) {
    if (!body)
        return null;
    const rating = Number(body.rating);
    const recipeId = String(body.recipeId ?? "").trim();
    if (!recipeId || !Number.isInteger(rating) || rating < 1 || rating > 5)
        return null;
    return {
        id: messageId,
        recipeId,
        recipeName: String(body.recipeName ?? "").trim().slice(0, 200),
        diet: String(body.diet ?? "").trim().toLowerCase().slice(0, 40),
        rating,
        comment: String(body.comment ?? "").trim().slice(0, 500),
        reviewer: String(body.reviewer ?? "").trim().slice(0, 100) || "anonymous", // Phase 3: the GitHub name
        createdAt: typeof body.createdAt === "string" ? body.createdAt : new Date().toISOString(),
    };
}
async function storeReview(message, context) {
    const messageId = String(context.triggerMetadata?.messageId ?? context.invocationId);
    const review = toReview(readBody(message), messageId);
    if (!review) {
        // Bad input will never get better by retrying: log it and let the message complete.
        context.warn(`rejected review messageId=${messageId}`);
        return;
    }
    // Phase 3 · the AI step. A review with no comment has nothing to analyse.
    // If AI Language fails, the review is still stored (without a sentiment) and the reason is logged:
    // a visitor's review is never lost because the AI service said no.
    if (review.comment) {
        try {
            const a = await (0, language_1.getAnalyser)()(review.comment);
            review.sentiment = a.sentiment;
            review.scores = a.scores;
            review.keyPhrases = a.keyPhrases;
        }
        catch (e) {
            review.sentiment = null;
            const why = e instanceof language_1.LanguageError ? `${e.status} ${e.message}` : String(e);
            context.warn(`AI Language failed messageId=${messageId}: ${why}`);
        }
    }
    await (0, store_1.getStore)().saveReview(review); // id = message id, so a redelivered message overwrites itself
    context.log(`stored review messageId=${messageId} recipeId=${review.recipeId} rating=${review.rating} reviewer=${review.reviewer} sentiment=${review.sentiment ?? "none"} phrases=${review.keyPhrases?.length ?? 0} deliveryCount=${context.triggerMetadata?.deliveryCount}`);
}
functions_1.app.serviceBusQueue("storeReview", { connection: "ServiceBusConnection", queueName: "reviews", handler: storeReview });
//# sourceMappingURL=storeReview.js.map