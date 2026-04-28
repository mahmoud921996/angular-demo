import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IPost } from './posts';
import { map, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  error$ = new Subject<string>();
  isLoggedIn = false;
  constructor(private http: HttpClient) {}
  createPost(title: string, content: string) {
    const postData: IPost = { content, title };
    this.http
      .post(
        'https://http-angular-75b28-default-rtdb.firebaseio.com/posts.json',
        postData
      )
      .subscribe({
        next: (data) => {},
        error: (error) => {
          this.error$.next(error.message);
        },
      });
  }

  fetchPosts() {
    let searchParams = new HttpParams();
    searchParams = searchParams.append('pageIndex', 1);
    searchParams.append('pageSize', 20);
    return this.http
      .get<{ [key: string]: IPost }>(
        'https://http-angular-75b28-default-rtdb.firebaseio.com/posts.json',
        {
          headers: new HttpHeaders({
            'custom-header': 'welcome from angular course',
          }),
          params: searchParams,
        }
      )
      .pipe(
        map((responseData: { [key: string]: IPost }) => {
          const postsArray: IPost[] = [];
          for (const key in responseData) {
            if (responseData.hasOwnProperty(key)) {
              postsArray.push({
                ...responseData[key],
                id: key,
              });
            }
          }
          return postsArray;
        })
      );
  }
  deletePosts() {
    return this.http.delete(
      'https://http-angular-75b28-default-rtdb.firebaseio.com/posts.json'
    );
  }
}
