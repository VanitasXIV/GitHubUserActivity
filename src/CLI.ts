#!/usr/bin/env node
import { displayActivity } from "./Activity.js";

const username = process.argv[2];

if(!username){
    console.error("Please provide a GitHub username.");
    process.exit(1);
}

displayActivity(username)
