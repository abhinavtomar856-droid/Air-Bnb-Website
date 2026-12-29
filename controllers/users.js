const User = require("../models/user")

module.exports.renderSignupForm = (req,res)=>{
    res.render("user/signup.ejs");
};

module.exports.signup = async(req,res) =>{
    try{
        let {username,email,password} = req.body;
        const newUser = new User({username,email});
        let regUser = await User.register(newUser,password);
        console.log(regUser);
        req.login(regUser,(err)=>{
            if(err){
                return next(err);
            }
            req.flash("success","Welcome back to wanderlust");
            res.redirect("/listings");
        })
    } catch(e){
        req.flash("error",e.message);
        res.redirect("/signup");
    }
};

module.exports.renderLoginForm = (req,res) =>{
    res.render("user/login.ejs");
}

module.exports.login = async(req,res) =>{
    req.flash("success","Welcome back to wanderlust");
    let redirectUrl = res.locals.redirectUrl || "/listings"
    res.redirect(redirectUrl);
}

module.exports.logout = (req,res,next)=>{
    req.logOut((err)=>{
        if(err){
            next(err);
        }
        req.flash("success","You successfully logged out")
        res.redirect("/listings")
    })
};