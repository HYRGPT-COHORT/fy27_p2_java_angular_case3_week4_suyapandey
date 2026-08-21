import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Issue } from '../models/issue';

@Injectable({
  providedIn: 'root'
})
export class IssueService {

  
  private apiUrl = 'http://localhost:8083/api/issues';

  constructor(
    private http: HttpClient
  ) {}

  createIssue(issue: Issue): Observable<Issue> {
    return this.http.post<Issue>(
      this.apiUrl,
      issue
    );
  }


  getIssuesByProject(
    projectId: number
  ): Observable<any[]> {

    return this.http.get<any[]>(
      `${this.apiUrl}/project/${projectId}`
    );

  }


  getIssueById(
    issueId: number
  ): Observable<any> {

    return this.http.get<any>(
      `${this.apiUrl}/${issueId}`
    );

  }


  updateIssue(
    issueId: number,
    issue: any
  ): Observable<any> {

    return this.http.put<any>(
      `${this.apiUrl}/${issueId}`,
      issue
    );

  }


  deleteIssue(
    issueId: number
  ): Observable<any> {

    return this.http.delete<any>(
      `${this.apiUrl}/${issueId}`
    );

  }

  updateIssueStatus(issueId: number, status: string): Observable<any> {
  return this.http.put(
    `${this.apiUrl}/${issueId}/status`,
    { status: status }
  );
}

  updateIssuePriority(
  issueId: number,
  priority: string
): Observable<any> {

  return this.http.put(
    `${this.apiUrl}/${issueId}/priority`,
    { priority: priority }
  );
} 

  updateIssueAssignee(
  issueId: number,
  assigneeId: number
): Observable<any> {

  return this.http.put<any>(
    `${this.apiUrl}/${issueId}/assignee/${assigneeId}`,
    {}
  );
}

getIssuesByAssignee(
  assigneeId: number
): Observable<Issue[]> {

  return this.http.get<Issue[]>(
    `${this.apiUrl}/assignee/${assigneeId}`
  );
}

}