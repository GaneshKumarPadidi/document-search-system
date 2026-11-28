require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const Document = require("./models/Document");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

connectDB();

// default route
app.get("/", (req, res) => {
    res.send("Document Search API is running");
});

// Add a new document
app.post("/api/documents", async (req, res) => {
    try {
        const { document_name, category, description, content } = req.body;

        if (!document_name || !category || !description || !content) {
            return res.status(400).json({ message: "All fields are required: document_name, category, description, content" });
        }

        const newDocument = new Document({
            document_name,
            category,
            description,
            content
        });

        const savedDocument = await newDocument.save();

        res.status(201).json({
            message: "Document added successfully",
            document: savedDocument
        });

    } catch (error) {
        res.status(500).json({
            message: "Error adding document",
            error: error.message
        });
    }
});

// Get all documents
app.get("/api/documents", async (req, res) => {
    try {
        const documents = await Document.find();

        res.status(200).json({
            message: "Documents retrieved successfully",
            count: documents.length,
            documents: documents
        });

    } catch (error) {
        res.status(500).json({
            message: "Error retrieving documents",
            error: error.message
        });
    }
});

// Searching
app.get("/api/documents/search", async (req, res) => {
    try {
        const keyword = req.query.q;

        if (!keyword || !keyword.trim()) {
            return res.status(400).json({ message: "Please enter a search keyword" });
        }

        const trimmedKeyword = keyword.trim().toLowerCase();

        const documents = await Document.find({
            $or: [
                { document_name: { $regex: trimmedKeyword, $options: "i" } },
                { category: { $regex: trimmedKeyword, $options: "i" } },
                { description: { $regex: trimmedKeyword, $options: "i" } },
                { content: { $regex: trimmedKeyword, $options: "i" } }
            ]
        });

        const results = documents.map(document => {
            const fields = [
                document.document_name,
                document.category,
                document.description,
                document.content
            ];

            // Count total keyword occurrences across all fields
            const score = fields.reduce((count, field) => {
                const matches = (field.toLowerCase().match(new RegExp(trimmedKeyword, "g")) || []).length;
                return count + matches;
            }, 0);

            return {
                document_name: document.document_name,
                category: document.category,
                description: document.description,
                relevance_score: score
            };
        });

        results.sort((a, b) => b.relevance_score - a.relevance_score);

        res.status(200).json({
            message: "Search completed successfully",
            count: results.length,
            results: results
        });

    } catch (error) {
        res.status(500).json({
            message: "Error searching documents",
            error: error.message
        });
    }
});

// Query
app.post("/api/documents/query", async (req, res) => {
    try {
        const question = req.body.query;

        if (!question || !question.trim()) {
            return res.status(400).json({ message: "Please provide a question" });
        }

        const stopWords = [
            "find", "show", "search", "me", "the",
            "a", "an", "about", "for", "of", "in",
            "on", "to", "with", "documents", "document", "that", "which", "is", "are",
            "and", "or", "but", "if", "then", "else", "when", "where", "how", "what", "who", "whom", "whose",
            "i", "you", "he", "she", "it", "we", "they", "my", "your", "his", "her", "its", "our", "their",
            "this", "that", "these", "those", "am", "is", "are", "was", "were", "be", "been", "being",
            "have", "has", "had", "do", "does", "did", "will", "would", "shall", "should",
            "can", "could", "may", "might", "must", "information", "please", "provide", "give", "tell",
            "explain", "describe", "list", "name", "define", "identify", "compare", "contrast",
            "analyze", "evaluate", "summarize", "know","different","types"
        ];

        const keywords = question.toLowerCase()
            .replace(/[^\w\s]/g, "")
            .split(/\s+/)
            .filter(word => word.length > 0 && !stopWords.includes(word));

        if (keywords.length === 0) {
            return res.status(400).json({ message: "Could not extract meaningful keywords from the query. Please try rephrasing." });
        }

        const conditions = keywords.flatMap(keyword => [
            { document_name: { $regex: keyword, $options: "i" } },
            { category: { $regex: keyword, $options: "i" } },
            { description: { $regex: keyword, $options: "i" } },
            { content: { $regex: keyword, $options: "i" } }
        ]);

        const documents = await Document.find({ $or: conditions });

        const rankedDocuments = documents.map(document => {
            const text = [
                document.document_name,
                document.category,
                document.description,
                document.content
            ].join(" ").toLowerCase();

            const score = keywords.filter(keyword => text.includes(keyword)).length;

            return {
                ...document.toObject(),
                relevanceScore: score
            };
        });

        rankedDocuments.sort((a, b) => b.relevanceScore - a.relevanceScore);

        res.status(200).json({
            message: "Query search success",
            question: question,
            keywords: keywords,
            count: rankedDocuments.length,
            documents: rankedDocuments
        });

    } catch (error) {
        res.status(500).json({
            message: "Error processing query",
            error: error.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
