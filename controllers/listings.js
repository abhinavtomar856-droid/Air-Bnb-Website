const listing = require("../models/listing")

module.exports.index = async(req,res)=>{
    const allListings = await listing.find({});
    res.render("listings/index.ejs",{allListings});
};

module.exports.renderNewForm = (req,res) => {
    res.render("listings/new.ejs");
};

module.exports.showListing = async(req,res)=>{
    let {id} = req.params;
    let searchData = await listing.findById(id)
        .populate({
            path: "reviews",
            populate: { path: "author" }
        })
        .populate("owner");
    if(!searchData){
        req.flash("error","Listing you are requested for does not exist!!");
        res.redirect("/listings");
    }
    res.render("listings/show.ejs",{listing : searchData});
};

module.exports.createListing = (async(req,res,next) =>{
    const newListing = new listing(req.body.listing)
    newListing.owner = req.user._id;
    await newListing.save();
    req.flash("success","New Listing Created")
    console.log(newListing);
    res.redirect("/listings");
});

module.exports.renderEditForm = async(req,res)=>{
    let {id} = req.params;
    let editlisting = await listing.findById(id);
    if(!editlisting){
        req.flash("error","Listing you are requested for does not exist!!");
        res.redirect("/listings")
    }
    res.render("listings/edit.ejs",{editlisting});
};

module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
    let { title, description, image, price, location, country } = req.body.listing;
    let updateListing = await listing.findByIdAndUpdate(
        id,
        {
            title: title,
            description: description,
            image: {
                filename: "listingimage",
                url: image
            },
            price: price,
            location: location,
            country: country
        },
        { new: true }
    );
    console.log("Listing updated successfully");
    console.log(updateListing);
    req.flash("success","Listing Updated")
    res.redirect("/listings");
};

module.exports.destroyListing = async(req,res)=>{
    let {id} = req.params;
    let deleteListing = await listing.findByIdAndDelete(id);
    console.log("Delete Listing is:")
    console.log(deleteListing);
    req.flash("success","Listing Deleted")
    res.redirect("/listings");
};