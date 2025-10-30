const {User} = require("../models/User");
const chatService={
    async getContacts(userId){
        const users = await User.find({ _id: { $ne: userId } }).select("name username email");
        return users;
    }
}

module.exports=chatService;