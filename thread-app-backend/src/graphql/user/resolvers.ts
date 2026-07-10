import UserService , { type createUserPayload }  from "../../services/user.js";
const queries = {
    getUserToken:async (_:any , payload:{email:string, password:string})=>{
        const token = await UserService.getUserToken({
            email:payload.email,
            password:payload.password
        });
        return token;
    },

    getCurrentLoggedInUser:async(_:any,paramter:any,context:any)=>{
        return context.user;
    }
}

const mutations = { 
    createUser:async(_:any , payload:createUserPayload)=>{
        const res = await  UserService.createUser(payload);
        return res.id;
    },

    
};

export const resolvers = { queries, mutations};


