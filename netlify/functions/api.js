const serverless = require('serverless-http');
const app = require('../../backend/app');

const serve = serverless(app);

exports.handler = (event, context) => {
  context.callbackWaitsForEmptyEventLoop = false;
  // Handle both the public rewrite and direct function requests.
  const path = event.path.replace(/^\/\.netlify\/functions\/api(?=\/|$)/, '/api');
  return serve({ ...event, path }, context);
};
