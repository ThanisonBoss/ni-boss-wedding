import {onRequest as invitation} from '../functions/index.js';
import {onRequest} from '../functions/api/rsvp.js';

export default {
  fetch(request, env) {
    const {pathname} = new URL(request.url);
    if (pathname === '/api/rsvp') {
      return onRequest({request, env});
    }
    if (['/', '/index.html'].includes(pathname)) {
      return invitation({request, next: () => env.ASSETS.fetch(request)});
    }
    return env.ASSETS.fetch(request);
  }
};
