let mongoose = require('mongoose')

let eventsModel = mongoose.Schema({
    eventCreator: {
        type:   mongoose.Schema.Types.ObjectId,
        ref:    "User",
        required: true
    },
    eventName:          String,
    eventType:          String,
    eventStart:         String,
    eventEnd:           String,
    eventDescription:   String,
},
{
    Collection: "events"
});

module.exports = mongoose.model("Event", eventsModel)