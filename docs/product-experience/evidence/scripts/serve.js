'use strict';
const path=require('path');const repo=process.argv[2];
process.env.CODELY_DATA_DIR='/tmp/cdata'; delete process.env.ANTHROPIC_API_KEY;
const {server}=require(path.join(repo,'serve.js'));
const {createStore,createAccount}=require(path.join(repo,'server','auth.js'));
(async()=>{const s=createStore('/tmp/cdata/accounts.json');
for (const [e,r] of [['member-ux@example.com','user'],['admin-ux@example.com','admin']]) { try{await createAccount(s,e,'correct horse battery staple',r);}catch(x){console.log('acct',e,x.message);} }
server.listen(8080,'127.0.0.1',()=>console.log('up 8080'));})();
