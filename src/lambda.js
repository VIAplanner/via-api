const serverlessExpress = require('@codegenie/serverless-express');
const app = require('./index');
const connectDB = require('./db/mongoose');

let serverlessExpressInstance;

async function setup(event, context) {
  await connectDB();
  if (!serverlessExpressInstance) serverlessExpressInstance = serverlessExpress({ app });
  return serverlessExpressInstance(event, context);
}

function handler(event, context) {
  if (serverlessExpressInstance && require('mongoose').connection.readyState === 1)
    return serverlessExpressInstance(event, context);
  return setup(event, context);
}

module.exports = { handler };