import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { PostsService } from '../posts/posts.service';
import { Injectable } from '@angular/core';
@Injectable({
  providedIn: 'root',
})
export class AuthInterceptorService implements HttpInterceptor {
  constructor(private postService: PostsService) {}
  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    console.log('Request Sending ...');
    if (this.postService.isLoggedIn) {
      const modifiedReq = req.clone({
        headers: req.headers.append('token', 'Akkkkkkkkkkkkkkk45667'),
        params: req.params.append('auth', '1'),
      });
      return next.handle(modifiedReq);
    } else {
      return next.handle(req);
    }
  }
}
