const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main().then(() => {
  console.log("connection successful");
}).catch((err) => {
  console.log(err);
});

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
};

let allChats = [
  {
   from: "Vinita", 
   to: "Mummy", 
   msg: "dinner is ready or not",
   created_at: new Date()
  },
  {
   from: "Mummy", 
   to: "Bhai", 
   msg: "Kab aayega",
   created_at: new Date()
  },
  {
   from: "Anisha", 
   to: "Avisha", 
   msg: "Get rdy for school",
   created_at: new Date()
  },
  {
   from: "Vinay", 
   to: "Amar", 
   msg: "let's go somewhere",
   created_at: new Date()
  },  
  {
   from: "Vinita", 
   to: "Vivek", 
   msg: "Are u rdy for the interview",
   created_at: new Date()
  }
];

Chat.insertMany(allChats).then((res) => {
  console.log(res);
}).catch((err) => {
  console.log(err);
});

// then((res) => {
//   console.log(res);
// }).catch((err) => {
//   console.log(err);
// });