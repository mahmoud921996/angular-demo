import { HttpClient } from '@angular/common/http';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { map, Subscription } from 'rxjs';
import { IPost } from './posts';
import { PostsService } from './posts.service';

@Component({
  selector: 'app-posts',
  templateUrl: './posts.component.html',
  styleUrl: './posts.component.scss',
})
export class PostsComponent implements OnInit, OnDestroy {
  loadedPosts: IPost[] = [];
  isLoading: boolean = false;
  error = '';
  subscription: Subscription;
  constructor(private http: HttpClient, private postsService: PostsService) {}

  ngOnInit(): void {
    this.subscription = this.postsService.error$.subscribe((errorMessage) => {
      this.error = errorMessage;
    });
  }
  onCreatePost(postData: { title: string; content: string }) {
    this.postsService.createPost(postData.title, postData.content);
  }
  onFetchPosts() {
    this.postsService.fetchPosts().subscribe({
      next: (posts) => {
        this.isLoading = false;
        this.loadedPosts = posts;
      },
      error: (error) => {
        console.log(error);
        this.error = error.message;
        this.isLoading = false;
      },
    });
  }
  onClearPosts() {
    this.postsService.deletePosts().subscribe(() => {
      this.loadedPosts = [];
    });
  }
  onErrorHandler() {
    this.error = '';
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
