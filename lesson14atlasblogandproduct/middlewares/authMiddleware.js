const isAuth = (req,res,next)=>{
    if(!req.session.user){
        req.flash('error', "Please login first");
        return res.redirect('/login');
    }
    next();
}

const isAdmin = (req,res,next)=>{
    if(!req.session.user){
        return res.redirect('/login');
    }

    if(req.session.user.role !== 'admin'){
        req.flash('error', "Admin only");
        return res.redirect('/students');
    }

    next();
}

module.exports = {
    isAuth,
    isAdmin
}
