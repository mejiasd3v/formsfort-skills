#!/usr/bin/env node
import {randomUUID} from "node:crypto";
const [action,...args] = process.argv.slice(2);
const url = "https://www.formsfort.com/api/agent/";
async function request(path,data){
 const response = await fetch(url+path,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data),signal:AbortSignal.timeout(15000),redirect:"error"});
 const result = await response.json();
 if(!response.ok) throw Error(result.error||"Request rejected");
 return result;
}
try{
 if(action==="status" && /^ff_[0-9a-f]{32}$/.test(args[0])) {
   console.log(JSON.stringify(await request("status",{slug:args[0]})));
 }else if(action==="signup" && args.includes("--approve-email")){
   const flag = name => args.includes(name)?args[args.indexOf(name)+1]:null;
   const requestId = flag("--request-id")||randomUUID();
   const email=flag("--email"),domain=flag("--domain");
   if(!email||!domain)throw Error("Supply --email and --domain.");
   console.error("Save this ID for retries with --request-id",requestId);
   console.log(JSON.stringify(await request("signup",{email,domain,requestId,source:"github"})));
 }else{
   console.error("Use status ff_PUBLIC_ID or signup --email owner@example.org --domain example.org --approve-email after permission.");
   process.exitCode=1;
 }
}catch(error){
 console.error(error.message);
 process.exitCode=1;
}
