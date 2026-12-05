let express = require('express');
let router = express.Router();
let mongoose = require("mongoose")

let event = require("../models/event")

function requireAuth(req, res, next) {
    // Check if the user is logged in
    if(!req.isAuthenticated()) { 
        return res.status(401).json({ message: "Authentication required!" })
    }
    next()
}

// Read all listings from the DB
router.get('/events', async(req, res, next) => {
    try{
        const eventListings = await event.find(); // Await, we are waiting for the Database to query events

        if(req.accepts('application/json')) {
            res.status(200).json(eventListings) // Send the eventListings as a JSON response to the client
        } else {
            res.render("Events/event_list", {         // Then, render the event_list.ejs file 
                title: "Event List",                  // A title must be defined in EJS
                eventListings: eventListings          // Must also pass our required data into the view template, i.e., eventListings 
            })
        }

    } catch(err){
        console.log(err)

        if(req.accepts('application/json')) {
            res.status(500).json({ error: err });
        } else {
            res.render("Events/event_list", {
                title: "Error!",
                error: err
            })
        }
    }
});

// Create
router.get("/events/addevent", async(req, res, next) => {
    try{
        res.render("Events/add", {
            title: "Add an Event",
            eventCreator: req.user._id
        })

    } catch(err) {
        console.log(err)

        if(req.get('Accept').includes('application/json')) {
            return res.status(500).json({
                message: "Error creating event",
                error: err
            })
        }

        res.render("Events/addevent", {
            title: "Error!",
            error: err
        })
    }
})

router.post("/events/addevent", requireAuth, async(req, res, next) => {
    try{

        /*  eName, eType, etc., are the names of the form field elements.
            They get passed into the parameters from the database schema once submitted.
            'req.body' is the JSON data that gets passed from these elements.
        */
        let newEvent = event({
            "eventCreator":     req.user._id,
            "eventName":        req.body.eName          || req.body.eventName,          // The Angular interface for Event submits eventName
            "eventType":        req.body.eType          || req.body.eventType,          // The Angular interface for Event submits eventType
            "eventStart":       req.body.eStartDate     || req.body.eventStart,         // The Angular interface for Event submits eventStart
            "eventEnd":         req.body.eEndDate       || req.body.eventEnd,           // The Angular interface for Event submits eventEnd
            "eventDescription": req.body.eDescription   || req.body.eventDescription    // The Angular interface for Event submits eventDescription
        })
        await event.create(newEvent) // Dependent on the newEvent, await for its completion

        if(req.accepts('application/json')) {
            res.status(201).json({ message: "Event created successfully" }) // Send the eventListings as a JSON response to the client
        } else {
            res.redirect("/events") // Redirect to the events page after successful creation
        }

    } catch(err) {
        console.log(err)

        if(req.accepts('application/json')) {
            return res.status(500).json({
                message: "Error creating event",
                error: err
            })
        }

        res.render("Events/addevent", {
            title: "Error!",
            error: err
        })
    }
})
// Edit
router.get("/events/edit/:id", async(req, res, next) => {
    try{

        // req.params requires ":id", which gets obtained from events_list.ejs
        const eventID = req.params.id                       
        const eventToEdit = await event.findOne({
            eventID, 
            eventCreator: req.user._id
        }) 

        if(req.accepts('application/json')) {
            return res.status(200).json(eventToEdit)
        }  

        res.render("Events/edit", {
            title: "Edit an Event",
            event: eventToEdit
        })

    } catch(err) {
        console.log(err)

        if(req.accepts('application/json')) {
            return res.status(500).json({
                message: "Error editing event",
                error: err
            })
        }

        res.render("Events/edit", {
            title: "Error!",
            error: err
        })
    }
})

router.post("/events/edit/:id", requireAuth, async(req, res, next) => {
    try {
        let eventID = req.params.id;

        let updatedEvent = {
            "eventName":        req.body.eName          || req.body.eventName,
            "eventType":        req.body.eType          || req.body.eventType,
            "eventStart":       req.body.eStartDate     || req.body.eventStart,
            "eventEnd":         req.body.eEndDate       || req.body.eventEnd,
            "eventDescription": req.body.eDescription   || req.body.eventDescription
        };
        await event.findByIdAndUpdate(
            {
                _id: eventID, 
                eventCreator: req.user._id
            }, 
            updatedEvent
        );
        
        if (req.accepts('application/json')) {
            res.status(200).json({ message: "Event updated successfully" }); // http ok 200
        } else {
            res.redirect("/events");
        }

    } catch(err) {
        console.log(err);
        next(err);
    }
});

// Delete
router.get("/events/delete/:id", requireAuth, async(req, res, next) => {
    try{
        let eventID = req.params.id
        await event.deleteOne({
            _id: eventID, 
            eventCreator: req.user._id
        })
        
        if (req.accepts('application/json')) {
            res.status(200).json({ message: "Event deleted successfully" }); // http ok 200
        } else {
            res.redirect("/events");
        }

    } catch(err) {
        console.log(err)

        if(req.accepts('application/json')) {
            return res.status(500).json({
                message: "Error deleting event",
                error: err
            })
        }        

        res.render("Events/delete", {
            title: "Error!",
            error: err
        })        
    }
})

module.exports = router;
