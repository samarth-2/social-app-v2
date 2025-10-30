const chatService=require("../services/chatService");
const chatController={
    async getContacts(req,res){
        try{
            const userId=req.user.id;
            const contacts=await chatService.getContacts(userId);
            res.status(200).json({data:contacts});
        }catch(err){
            res.status(500).json({message:err.message});
        }
    }
}

module.exports=chatController;