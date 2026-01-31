import http from 'node:http';
import UserController from './controllers/UserController.js';

http.createServer(({ url, method }, response) => {

  if (url === '/users' && method === 'GET') {
    UserController.getUsers(response);
  }

  response.writeHead(
    404,
    { 'content-type': 'text/html; charset=utf-8' }
  );
  response.end(`Cannot ${method} ${url}`);

}).listen(3000);
