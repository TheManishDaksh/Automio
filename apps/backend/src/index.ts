import 'dotenv/config';
import {app} from "./app.ts";
import { connectDatabase } from "@repo/db";

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is missing. Check your .env location and name.");
  process.exit(1);
}

const PORT = Number(process.env.PORT) || 3001;
try {
await connectDatabase().then(()=>{    
    app.listen(process.env.PORT || 3001 , ()=>{
        console.log(`your app is listening on PORT : ${process.env.PORT}`);
    })
}).catch((error)=>{
    throw new Error(`your server is not running and error is ${error}`);
})
}catch (error) {
	console.error("Failed to connect to the database:", error);
	process.exit(1);
}	