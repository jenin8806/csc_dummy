const path = require('node:path');
const dotenv = require('dotenv');

dotenv.config({ path: path.join(__dirname, '.env') });
dotenv.config();
process.env.MONGODB_URI ||= 'mongodb://127.0.0.1:27017/csc_itnu';

const app = require('./app');
const port = process.env.PORT || 5000;
app.listen(port, () => console.log('CSC API listening on port ' + port));
