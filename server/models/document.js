const mongoose = require('mongoose');
const documentSchema = new mongoose.Schema({
    document_name: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },  
    description: {
        type: String,
        required: true 
    },  
    content: {
        type: String,
        required: true
    }
},
{
    timestamps: true
}
);
const Document = mongoose.model('Document', documentSchema);
module.exports = Document;