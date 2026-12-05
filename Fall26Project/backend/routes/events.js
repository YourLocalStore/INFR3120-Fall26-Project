let express = require('express');
let router = express.Router();
let mongoose = require("mongoose")

let event = require("../models/event")

// Read all listings from the DB
router.get('/events', async(req, res, next) => {
    try{
        const eventListings = await event.find(); // Await, we are waiting for the Database to query events

        // We want to get the request header to check if the requesting client wants JSON.
        if(req.get('Accept').includes('application/json')) {
            return res.status(200).json(eventListings) // Return event listings upon OK (200 status code) in JSON format
        }        

        res.render("Events/event_list", {         // Then, render the event_list.ejs file 
            title: "Event List",                  // A title must be defined in EJS
            eventListings: eventListings          // Must also pass our required data into the view template, i.e., eventListings 
        })

    } catch(err){
        console.log(err)

        if(req.get('Accept').includes('application/json')) {
            return res.status(500).json({
                message: "Error creating event",
                error: err
            })
        }

        res.render("Events/event_list"), {
            title: "Error!",
            error: err
        }
    }
});

// Create
// router.get("/events/addevent", async(req, res, next) => {
//     try{
//         res.render("Events/add", {
//             title: "Add an Event"
//         })

//     } catch(err) {
//         console.log(err)
//         res.render("Events/addevent", {
//             title: "Error!",
//             error: err
//         })
//     }
// })

router.post("/events/addevent", async(req, res, next) => {
    try{

        /*  eName, eType, etc., are the names of the form field elements.
            They get passed into the parameters from the database schema once submitted.
            'req.body' is the JSON data that gets passed from these elements.
        */
        let newEvent = event({
            "eventName":        req.body.eName          || req.body.eventName,          // The Angular interface for Event submits eventName
            "eventType":        req.body.eType          || req.body.eventType,          // The Angular interface for Event submits eventType
            "eventStart":       req.body.eStartDate     || req.body.eventStart,         // The Angular interface for Event submits eventStart
            "eventEnd":         req.body.eEndDate       || req.body.eventEnd,           // The Angular interface for Event submits eventEnd
            "eventDescription": req.body.eDescription   || req.body.eventDescription    // The Angular interface for Event submits eventDescription
        })
        await event.create(newEvent) // Dependent on the newEvent, await for its completion

        if(req.get('Accept').includes('application/json')) {

            // Return the new event in JSON format upon successful creation (201 status code)
            // https://v17.angular.io/api/common/http/HttpStatusCode
            return res.status(201).json(newEvent)
        }


        res.redirect("/events")      // Send user back to the events page after adding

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
// Edit
router.get("/events/edit/:id", async(req, res, next) => {
    try{

        // req.params requires ":id", which gets obtained from events_list.ejs
        const eventID = req.params.id                       
        const eventToEdit = await event.findById(eventID) 

        if(req.get('Accept').includes('application/json')) {
            return res.status(200).json(eventToEdit)
        }  

        res.render("Events/edit", {
            title: "Edit an Event",
            event: eventToEdit
        })

    } catch(err) {
        console.log(err)

        if(req.get('Accept').includes('application/json')) {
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

router.post("/events/edit/:id", async(req, res, next) => {
    try {
        let eventID = req.params.id;

        let updatedEvent = {
            "eventName":        req.body.eName          || req.body.eventName,
            "eventType":        req.body.eType          || req.body.eventType,
            "eventStart":       req.body.eStartDate     || req.body.eventStart,
            "eventEnd":         req.body.eEndDate       || req.body.eventEnd,
            "eventDescription": req.body.eDescription   || req.body.eventDescription
        };
        await event.findByIdAndUpdate(eventID, updatedEvent);

        if(req.get('Accept').includes('application/json')) {
            return res.status(201).json(updatedEvent)
        }

        res.redirect("/events");

    } catch(err) {
        console.log(err);
        next(err);
    }
});

// Delete
router.get("/events/delete/:id", async(req, res, next) => {
    try{
        let eventID = req.params.id
        await event.deleteOne({_id:eventID})
        // res.redirect("/events")
        res.status(200).json({ message: "Event deleted successfully" }); // http ok 200

    } catch(err) {
        console.log(err)

        if(req.get('Accept').includes('application/json')) {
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
