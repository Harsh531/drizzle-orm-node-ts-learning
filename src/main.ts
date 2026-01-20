import "dotenv/config"
import { db } from "./drizzle/db";
import { UserTable } from "./drizzle/schema";
import { sql } from "drizzle-orm";

async function main() {
    // await db.insert(UserTable).values({
    //     name : "user2"
    // });

    // const user = await db.query.UserTable.findMany();
    // console.log(user)

    // await db.delete(UserTable)
    // const user = await db
    // .insert(UserTable)
    // .values({
    //     name : "user1",
    //     age : 20,
    //     email : "user1@gmail.com",
    //     role : "ADMIN",
    // })
    // .returning({
    //     id : UserTable.id
    // })
    // console.log(user)



    // await db.delete(UserTable)
    // const user = await db
    //     .insert(UserTable)
    //     .values([{
    //         name: "user1",
    //         age: 20,
    //         email: "user1@gmail.com",
    //         role: "ADMIN",
    //     }, {
    //         name: "user2",
    //         age: 20,
    //         email: "user2@gmail.com",
    //         role: "BASIC",
    //     }])
    //     .returning({
    //         id: UserTable.id
    //     })
    // console.log(user)


    const users = await db.query.UserTable.findMany({
        columns : {email : true},
        // extras : {
        //     lowerCaseName : sql<string>`lower(${UserTable.name}).as("lowerCaseName")`
        // }
    });
    console.log(users)
}

main();