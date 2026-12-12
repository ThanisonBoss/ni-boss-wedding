import {onRequest} from '../functions/api/rsvp.js';

export default {
  fetch(request, env) {
    if (new URL(request.url).pathname === '/api/rsvp') {
      return onRequest({request, env});
    }
    return env.ASSETS.fetch(request);
  }
};
