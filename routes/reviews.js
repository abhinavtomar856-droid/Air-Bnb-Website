const express = require("express");
const router = express.Router({mergeParams : true});
const Review = require("../models/review.js");
const wrapAsync = require("../utils/wrapAsync.js")
const ExpressError = require("../utils/ExpressError.js")
const listing = require("../models/listing.js");
const {validateReview,isLoggedIn,isReviewAuthor} = require("../middleware.js")

//Review Route
router.post("/",isLoggedIn,isReviewAuthor,validateReview, wrapAsync(async(req,res) =>{
    let ListingDoc = await listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
    newReview.author = req.user._id;
    ListingDoc.reviews.push(newReview);
    await newReview.save();
    await ListingDoc.save();
    req.flash("success","Review Added Successfully")
    res.redirect(`/listings/${ListingDoc._id}`);
}));

//Delete review route
router.delete("/:reviewId",isLoggedIn,isReviewAuthor,wrapAsync(async(req,res) =>{
    let {id,reviewId} = req.params
    await listing.findByIdAndUpdate(id,{$pull : {reviews: reviewId}})
    await listing.findByIdAndDelete(reviewId);
    req.flash("success","Review Deleted")
    res.redirect(`/listings/${id}`)
}));

module.exports = router;