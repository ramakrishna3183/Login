
import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials";
import UserModel from "./utils/models/User";

export const{auth, signIn, signOut, handler:{GET, POST}} = NextAuth({
    providers:[
        CredentialsProvider({
            name: 'credentials',


            async authorize(credentials){
                const user = await UserModel.findOne({email: credentials?.email})
                if(!user){
                    return null;
                }
                if(credentials?.password !== user.password){
                    return null
                }
                return {name: user.username, email: user.email, role: user.role}
            }

        })
    ]
})